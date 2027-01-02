package com.sonicboom.music;

import android.Manifest;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import androidx.activity.OnBackPressedCallback;
import androidx.core.app.ActivityCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(MediaControlsPlugin.class);
        registerPlugin(TouchFeedbackPlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                OnBackPressedCallback callback = this;
                if (bridge == null || bridge.getWebView() == null) {
                    dispatchDefaultBack(callback);
                    return;
                }
                bridge.getWebView().evaluateJavascript(
                    "(function(){try{return window.__sonicBoomHandleHardwareBack ? window.__sonicBoomHandleHardwareBack() === true : false;}catch(e){return false;}})()",
                    result -> {
                        if (!"true".equals(result)) dispatchDefaultBack(callback);
                    }
                );
            }
        });

        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            ActivityCompat.requestPermissions(this, new String[]{Manifest.permission.POST_NOTIFICATIONS}, 4108);
        }
    }

    private void dispatchDefaultBack(OnBackPressedCallback callback) {
        callback.setEnabled(false);
        getOnBackPressedDispatcher().onBackPressed();
        callback.setEnabled(true);
    }
}