package in.speechmantra.app;

import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

/**
 * The phone's own voice. Android's web view has no speechSynthesis, so js/native.js builds one on top of this.
 * Everything that touches the engine runs on the main thread; calls made before it is ready wait for it.
 */
@CapacitorPlugin(name = "KidVoice")
public class KidVoicePlugin extends Plugin {

    private TextToSpeech tts;
    private boolean ready = false;
    private boolean failed = false;
    private long next = 0;
    private final List<Runnable> waiting = new ArrayList<>();
    private final Map<String, PluginCall> speaking = new ConcurrentHashMap<>();

    @Override
    public void load() {
        tts = new TextToSpeech(getContext(), status ->
            getBridge().executeOnMainThread(() -> {
                ready = status == TextToSpeech.SUCCESS;
                failed = !ready;
                if (ready) {
                    tts.setOnUtteranceProgressListener(listener);
                }
                List<Runnable> todo = new ArrayList<>(waiting);
                waiting.clear();
                todo.forEach(Runnable::run);
            })
        );
    }

    private final UtteranceProgressListener listener = new UtteranceProgressListener() {
        @Override
        public void onStart(String id) {}

        @Override
        public void onDone(String id) {
            finish(id, true);
        }

        @Override
        public void onStop(String id, boolean interrupted) {
            finish(id, false);
        }

        @Override
        @Deprecated
        public void onError(String id) {
            finish(id, false);
        }

        @Override
        public void onError(String id, int errorCode) {
            finish(id, false);
        }
    };

    private void finish(String id, boolean done) {
        PluginCall call = speaking.remove(id);
        if (call != null) {
            call.resolve(new JSObject().put("done", done));
        }
    }

    private void whenReady(Runnable work) {
        getBridge().executeOnMainThread(() -> {
            if (ready || failed) {
                work.run();
            } else {
                waiting.add(work);
            }
        });
    }

    /** Resolves when the line has been said (done: true), or was stopped or couldn't be said (done: false). */
    @PluginMethod
    public void speak(PluginCall call) {
        String text = call.getString("text", "");
        String voiceName = call.getString("voice", "");
        String lang = call.getString("lang", "en-IN");
        float rate = call.getFloat("rate", 1f);
        float pitch = call.getFloat("pitch", 1f);
        whenReady(() -> {
            if (failed || text == null || text.isEmpty()) {
                call.resolve(new JSObject().put("done", false));
                return;
            }
            Voice voice = findVoice(voiceName);
            if (voice == null || tts.setVoice(voice) != TextToSpeech.SUCCESS) {
                int have = tts.setLanguage(Locale.forLanguageTag(lang));
                if (have < TextToSpeech.LANG_AVAILABLE) {
                    tts.setLanguage(Locale.US);
                }
            }
            tts.setSpeechRate(rate);
            tts.setPitch(pitch);
            String id = "line" + ++next;
            speaking.put(id, call);
            if (tts.speak(text, TextToSpeech.QUEUE_ADD, new Bundle(), id) != TextToSpeech.SUCCESS) {
                finish(id, false);
            }
        });
    }

    @PluginMethod
    public void stop(PluginCall call) {
        whenReady(() -> {
            stopAll();
            call.resolve();
        });
    }

    /** English voices that work on this phone right now. */
    @PluginMethod
    public void voices(PluginCall call) {
        whenReady(() -> {
            JSArray list = new JSArray();
            for (Voice voice : allVoices()) {
                boolean missing = voice.getFeatures() != null && voice.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED);
                if ("en".equals(voice.getLocale().getLanguage()) && !missing) {
                    list.put(
                        new JSObject()
                            .put("name", voice.getName())
                            .put("lang", voice.getLocale().toLanguageTag())
                            .put("local", !voice.isNetworkConnectionRequired())
                            .put("quality", voice.getQuality())
                    );
                }
            }
            call.resolve(new JSObject().put("ready", ready).put("voices", list));
        });
    }

    private Set<Voice> allVoices() {
        try {
            Set<Voice> all = ready ? tts.getVoices() : null;
            return all == null ? Set.of() : all;
        } catch (RuntimeException e) { // some phone makers' engines throw here
            return Set.of();
        }
    }

    private Voice findVoice(String name) {
        if (name == null || name.isEmpty()) {
            return null;
        }
        return allVoices().stream().filter(v -> name.equals(v.getName())).findFirst().orElse(null);
    }

    private void stopAll() {
        if (ready) {
            tts.stop();
        }
        // some engines don't report a stopped line, so none is left waiting
        new ArrayList<>(speaking.keySet()).forEach(id -> finish(id, false));
    }

    /** Quiet when the parent leaves the app. */
    @Override
    protected void handleOnPause() {
        stopAll();
    }

    @Override
    protected void handleOnDestroy() {
        stopAll();
        tts.shutdown();
    }
}
