package in.speechmantra.app;

import android.content.ClipData;
import android.content.Intent;
import android.net.Uri;
import androidx.core.content.FileProvider;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;

/** Opens Android's share sheet for a text file (the web view can't share or download files by itself). */
@CapacitorPlugin(name = "ParentTools")
public class ParentToolsPlugin extends Plugin {

    @PluginMethod
    public void shareText(PluginCall call) {
        String name = call.getString("name", "speech-mantra.txt").replaceAll("[^A-Za-z0-9._-]", "-");
        String type = call.getString("type", "text/plain");
        try {
            File folder = new File(getContext().getCacheDir(), "shared");
            folder.mkdirs();
            File file = new File(folder, name);
            Files.write(file.toPath(), call.getString("text", "").getBytes(StandardCharsets.UTF_8));
            Uri uri = FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", file);
            Intent send = new Intent(Intent.ACTION_SEND).setType(type).putExtra(Intent.EXTRA_STREAM, uri);
            send.setClipData(ClipData.newRawUri(name, uri));
            send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            getActivity().startActivity(Intent.createChooser(send, null));
            call.resolve();
        } catch (IOException | RuntimeException e) {
            call.reject("Couldn’t share the file.", "failed", e);
        }
    }
}
