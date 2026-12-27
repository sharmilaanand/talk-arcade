import AuthenticationServices
import Capacitor
import CryptoKit
import UIKit

/// Grown-up sign-in for the iPhone app: "Sign in with Apple", and Google through Apple's own sign-in browser sheet.
/// (Google refuses sign-in inside an app's web view.) Uses only Apple frameworks, so no Google or Facebook SDK is
/// inside a children's app. Each call hands an ID token back to js/native.js, which signs in to Firebase with it.
@objc(ParentSignInPlugin)
final class ParentSignInPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "ParentSignInPlugin"
    let jsName = "ParentSignIn"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "apple", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "google", returnType: CAPPluginReturnPromise)
    ]

    private var appleCall: CAPPluginCall?
    private var appleNonce = ""
    private var googleSession: ASWebAuthenticationSession?

    // MARK: - Apple

    @objc func apple(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard self.appleCall == nil else {
                call.reject("Sign-in is already open.", "busy")
                return
            }
            self.appleCall = call
            self.appleNonce = Self.randomString()
            let request = ASAuthorizationAppleIDProvider().createRequest()
            request.requestedScopes = [.fullName, .email]
            request.nonce = Self.sha256(self.appleNonce).map { String(format: "%02x", $0) }.joined()
            let controller = ASAuthorizationController(authorizationRequests: [request])
            controller.delegate = self
            controller.presentationContextProvider = self
            controller.performRequests()
        }
    }

    // MARK: - Google (OAuth code flow with PKCE, as Google asks of iPhone apps)

    @objc func google(_ call: CAPPluginCall) {
        let suffix = ".apps.googleusercontent.com"
        guard let clientId = call.getString("clientId"), clientId.hasSuffix(suffix) else {
            call.reject("Google sign-in isn’t set up in this app yet.", "not-configured")
            return
        }
        let scheme = "com.googleusercontent.apps." + clientId.dropLast(suffix.count)
        let redirect = scheme + ":/oauth2redirect"
        let verifier = Self.randomString()
        let state = Self.randomString()
        var url = URLComponents(string: "https://accounts.google.com/o/oauth2/v2/auth")!
        url.queryItems = [
            URLQueryItem(name: "client_id", value: clientId),
            URLQueryItem(name: "redirect_uri", value: redirect),
            URLQueryItem(name: "response_type", value: "code"),
            URLQueryItem(name: "scope", value: "openid email profile"),
            URLQueryItem(name: "state", value: state),
            URLQueryItem(name: "prompt", value: "select_account"),
            URLQueryItem(name: "code_challenge", value: Self.base64URL(Self.sha256(verifier))),
            URLQueryItem(name: "code_challenge_method", value: "S256")
        ]
        DispatchQueue.main.async {
            let session = ASWebAuthenticationSession(url: url.url!, callbackURLScheme: scheme) { [weak self] back, error in
                self?.googleSession = nil
                if let error {
                    let cancelled = (error as? ASWebAuthenticationSessionError)?.code == .canceledLogin
                    call.reject(error.localizedDescription, cancelled ? "cancelled" : "failed")
                    return
                }
                let items = back.flatMap { URLComponents(url: $0, resolvingAgainstBaseURL: false)?.queryItems } ?? []
                guard items.first(where: { $0.name == "state" })?.value == state,
                      let code = items.first(where: { $0.name == "code" })?.value else {
                    let denied = items.first(where: { $0.name == "error" })?.value == "access_denied"
                    call.reject("Google didn’t finish the sign-in.", denied ? "cancelled" : "failed")
                    return
                }
                Self.exchange(code: code, verifier: verifier, clientId: clientId, redirect: redirect, call: call)
            }
            session.presentationContextProvider = self
            self.googleSession = session
            if !session.start() {
                self.googleSession = nil
                call.reject("Couldn’t open Google sign-in.", "failed")
            }
        }
    }

    private static func exchange(code: String, verifier: String, clientId: String, redirect: String, call: CAPPluginCall) {
        var form = URLComponents()
        form.queryItems = [
            URLQueryItem(name: "client_id", value: clientId),
            URLQueryItem(name: "code", value: code),
            URLQueryItem(name: "code_verifier", value: verifier),
            URLQueryItem(name: "grant_type", value: "authorization_code"),
            URLQueryItem(name: "redirect_uri", value: redirect)
        ]
        var request = URLRequest(url: URL(string: "https://oauth2.googleapis.com/token")!)
        request.httpMethod = "POST"
        request.setValue("application/x-www-form-urlencoded", forHTTPHeaderField: "Content-Type")
        // "+" is allowed in a query but means a space in a form
        request.httpBody = form.percentEncodedQuery?.replacingOccurrences(of: "+", with: "%2B").data(using: .utf8)
        URLSession.shared.dataTask(with: request) { data, _, error in
            let json = data.flatMap { try? JSONSerialization.jsonObject(with: $0) as? [String: Any] }
            if let token = json?["id_token"] as? String {
                call.resolve(["idToken": token])
            } else {
                call.reject(error?.localizedDescription ?? "Google didn’t send a sign-in token.", "failed")
            }
        }.resume()
    }

    // MARK: - Helpers

    private static func randomString() -> String {
        var generator = SystemRandomNumberGenerator()
        return base64URL((0..<32).map { _ in UInt8.random(in: .min ... .max, using: &generator) })
    }

    private static func sha256(_ text: String) -> [UInt8] {
        Array(SHA256.hash(data: Data(text.utf8)))
    }

    private static func base64URL(_ bytes: [UInt8]) -> String {
        Data(bytes).base64EncodedString()
            .replacingOccurrences(of: "+", with: "-")
            .replacingOccurrences(of: "/", with: "_")
            .replacingOccurrences(of: "=", with: "")
    }

    private func anchor() -> ASPresentationAnchor {
        bridge?.viewController?.view.window ?? ASPresentationAnchor()
    }
}

extension ParentSignInPlugin: ASAuthorizationControllerDelegate, ASAuthorizationControllerPresentationContextProviding {
    func presentationAnchor(for controller: ASAuthorizationController) -> ASPresentationAnchor { anchor() }

    func authorizationController(controller: ASAuthorizationController, didCompleteWithAuthorization authorization: ASAuthorization) {
        let call = appleCall
        appleCall = nil
        guard let credential = authorization.credential as? ASAuthorizationAppleIDCredential,
              let data = credential.identityToken, let token = String(data: data, encoding: .utf8) else {
            call?.reject("Apple didn’t send a sign-in token.", "failed")
            return
        }
        // the one-time code lets js/firebase.js end the Sign in with Apple link when an account is deleted
        let code = credential.authorizationCode.flatMap { String(data: $0, encoding: .utf8) } ?? ""
        call?.resolve(["idToken": token, "nonce": appleNonce, "code": code])
    }

    func authorizationController(controller: ASAuthorizationController, didCompleteWithError error: Error) {
        let call = appleCall
        appleCall = nil
        let cancelled = (error as? ASAuthorizationError)?.code == .canceled
        call?.reject(error.localizedDescription, cancelled ? "cancelled" : "failed")
    }
}

extension ParentSignInPlugin: ASWebAuthenticationPresentationContextProviding {
    func presentationAnchor(for session: ASWebAuthenticationSession) -> ASPresentationAnchor { anchor() }
}
