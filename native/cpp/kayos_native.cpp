#include <jni.h>
#include <string>
#include <algorithm>

extern "C" JNIEXPORT jstring JNICALL
Java_com_kaypon_kayos_KayOSPlugin_nativeBuildLabel(JNIEnv* env, jobject) {
    const std::string label = "KayOS Native Core • C++17";
    return env->NewStringUTF(label.c_str());
}

extern "C" JNIEXPORT jint JNICALL
Java_com_kaypon_kayos_KayOSPlugin_clampBrightness(JNIEnv*, jobject, jint value) {
    return std::clamp(value, 10, 100);
}
