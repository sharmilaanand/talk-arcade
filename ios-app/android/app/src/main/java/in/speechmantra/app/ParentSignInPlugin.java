package in.speechmantra.app;

import android.os.CancellationSignal;
import androidx.core.content.ContextCompat;
import androidx.credentials.Credential;
import androidx.credentials.CredentialManager;
import androidx.credentials.CredentialManagerCallback;
import androidx.credentials.CustomCredential;
import androidx.credentials.GetCredentialRequest;
import androidx.credentials.GetCredentialResponse;
import androidx.credentials.exceptions.GetCredentialCancellationException;
import androidx.credentials.exceptions.GetCredentialException;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption;
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential;
import java.util.Locale;

/**
 * Grown-up sign-in with Google, through Android's own account sheet (Google refuses sign-in inside an app's web view).
 * Hands an ID token back to js/native.js, which signs in to Firebase with it. The iPhone app has the same plugin in Swift.
 */
@CapacitorPlugin(name = "ParentSignIn")
public class ParentSignInPlugin extends Plugin {

    /** clientId is the Firebase project's web client ID, not the Android one. */
    @PluginMethod
    public void google(PluginCall call) {
        String clientId = call.getString("clientId", "");
        if (clientId == null || !clientId.endsWith(".apps.googleusercontent.com")) {
            call.reject("Google sign-in isn’t set up in this app yet.", "not-configured");
            return;
        }
        GetCredentialRequest request = new GetCredentialRequest.Builder()
            .addCredentialOption(new GetSignInWithGoogleOption.Builder(clientId).build())
            .build();
        CredentialManager.create(getContext()).getCredentialAsync(
            getActivity(),
            request,
            new CancellationSignal(),
            ContextCompat.getMainExecutor(getContext()),
            new CredentialManagerCallback<GetCredentialResponse, GetCredentialException>() {
                @Override
                public void onResult(GetCredentialResponse response) {
                    Credential credential = response.getCredential();
                    if (
                        credential instanceof CustomCredential &&
                        GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL.equals(credential.getType())
                    ) {
                        try {
                            String token = GoogleIdTokenCredential.createFrom(credential.getData()).getIdToken();
                            call.resolve(new JSObject().put("idToken", token));
                            return;
                        } catch (RuntimeException e) {
                            // falls through to the message below
                        }
                    }
                    call.reject("Google didn’t send a sign-in token.", "failed");
                }

                @Override
                public void onError(GetCredentialException e) {
                    // Google also reports set-up problems as "cancelled", such as "[16] Account reauth failed." when the
                    // app's SHA-1 isn't in Firebase. js/native.js shows the message, so it isn't mistaken for a change of mind.
                    String message = e.getMessage() == null ? "Couldn’t open Google sign-in." : e.getMessage();
                    boolean setup = message.matches("(?s).*(\\[\\d+]|reauth).*") && !message.toLowerCase(Locale.ROOT).contains("by user");
                    boolean cancelled = e instanceof GetCredentialCancellationException && !setup;
                    call.reject(message, cancelled ? "cancelled" : "failed");
                }
            }
        );
    }
}
