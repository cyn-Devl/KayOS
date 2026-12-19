package com.kaypon.kayos

import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager
import android.view.WindowManager
import android.widget.Toast
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

@CapacitorPlugin(name = "KayOS")
class KayOSPlugin : Plugin() {
    @PluginMethod
    fun getDeviceInfo(call: PluginCall) {
        val info = JSObject()
        info.put("manufacturer", Build.MANUFACTURER)
        info.put("model", Build.MODEL)
        info.put("androidVersion", Build.VERSION.RELEASE)
        info.put("sdk", Build.VERSION.SDK_INT)
        info.put("app", "KayOS")
        call.resolve(info)
    }

    @PluginMethod
    fun vibrate(call: PluginCall) {
        val duration = (call.getInt("duration", 35) ?: 35).coerceIn(1, 500)
        val vibrator = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            (context.getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as VibratorManager).defaultVibrator
        } else {
            @Suppress("DEPRECATION")
            context.getSystemService(Context.VIBRATOR_SERVICE) as Vibrator
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            vibrator.vibrate(VibrationEffect.createOneShot(duration.toLong(), VibrationEffect.DEFAULT_AMPLITUDE))
        } else {
            @Suppress("DEPRECATION")
            vibrator.vibrate(duration.toLong())
        }
        call.resolve()
    }

    @PluginMethod
    fun copyText(call: PluginCall) {
        val text = call.getString("text") ?: return call.reject("Text is required")
        val clipboard = context.getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
        clipboard.setPrimaryClip(ClipData.newPlainText("KayOS", text))
        call.resolve()
    }

    @PluginMethod
    fun showToast(call: PluginCall) {
        val message = call.getString("message") ?: "KayOS"
        activity.runOnUiThread { Toast.makeText(context, message, Toast.LENGTH_SHORT).show() }
        call.resolve()
    }

    @PluginMethod
    fun openUrl(call: PluginCall) {
        val url = call.getString("url") ?: return call.reject("URL is required")
        try {
            val intent = Intent(Intent.ACTION_VIEW, Uri.parse(url))
            activity.startActivity(intent)
            call.resolve()
        } catch (error: Exception) {
            call.reject("No app can open this link", error)
        }
    }

    @PluginMethod
    fun shareText(call: PluginCall) {
        val text = call.getString("text") ?: return call.reject("Text is required")
        val intent = Intent(Intent.ACTION_SEND).apply {
            type = "text/plain"
            putExtra(Intent.EXTRA_TEXT, text)
        }
        activity.startActivity(Intent.createChooser(intent, "Share with"))
        call.resolve()
    }

    @PluginMethod
    fun setBrightness(call: PluginCall) {
        val value = (call.getDouble("value") ?: 0.85).coerceIn(0.1, 1.0).toFloat()
        activity.runOnUiThread {
            val params = activity.window.attributes
            params.screenBrightness = value
            activity.window.attributes = params
        }
        call.resolve()
    }
}
