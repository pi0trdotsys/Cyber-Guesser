package com.pi0trdotsys.bytebuster;

import android.os.Bundle;

import com.getcapacitor.BridgeActivity;
import com.pi0trdotsys.bytebuster.update.AppUpdatePlugin;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        // Plugins of this app have to be registered before super.onCreate().
        registerPlugin(AppUpdatePlugin.class);
        AppSplash.show(this);
        super.onCreate(savedInstanceState);
    }
}
