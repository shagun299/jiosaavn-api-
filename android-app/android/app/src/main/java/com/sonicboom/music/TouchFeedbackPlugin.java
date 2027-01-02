package com.sonicboom.music;

import android.os.Build;
import android.view.HapticFeedbackConstants;
import android.view.View;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "TouchFeedback")
public class TouchFeedbackPlugin extends Plugin {
    @PluginMethod
    public void impact(PluginCall call) {
        View target = getBridge().getWebView();
        if (target == null) {
            call.resolve();
            return;
        }

        String style = call.getString("style", "light");
        int feedback = Build.VERSION.SDK_INT >= 27
            ? HapticFeedbackConstants.KEYBOARD_TAP
            : HapticFeedbackConstants.VIRTUAL_KEY;

        if ("confirm".equals(style) && Build.VERSION.SDK_INT >= 30) {
            feedback = HapticFeedbackConstants.CONFIRM;
        } else if ("heavy".equals(style)) {
            feedback = HapticFeedbackConstants.LONG_PRESS;
        }

        // Uses Android's system haptic setting and never forces vibration.
        target.performHapticFeedback(feedback);
        call.resolve();
    }
}