package com.kaypon.kayos;

import android.os.Build;

/** Small Java utility for Android APIs shared with legacy/native modules. */
public final class KayOSAndroidInfo {
    private KayOSAndroidInfo() {}

    public static String getDeviceLabel() {
        return Build.MANUFACTURER + " " + Build.MODEL;
    }

    public static int getSdkLevel() {
        return Build.VERSION.SDK_INT;
    }
}
