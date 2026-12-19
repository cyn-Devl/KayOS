//! Small reusable KayOS native utilities. Not yet linked into the Android APK.

/// Clamp a brightness percentage to the supported UI range.
pub fn clamp_brightness(percent: i32) -> u8 {
    percent.clamp(10, 100) as u8
}

/// Return a concise label for the native utility layer.
pub fn build_label() -> &'static str {
    "KayOS Rust Native Utilities"
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn brightness_is_clamped() {
        assert_eq!(clamp_brightness(-1), 10);
        assert_eq!(clamp_brightness(55), 55);
        assert_eq!(clamp_brightness(500), 100);
    }
}
