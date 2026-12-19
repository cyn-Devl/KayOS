#import <Foundation/Foundation.h>
#import <UIKit/UIKit.h>

// iOS-only helper target for a future native KayOS companion.
// This is intentionally separate from the Android app target.
@interface KayOSNative : NSObject
+ (NSString *)platformName;
+ (void)shareText:(NSString *)text fromViewController:(UIViewController *)controller;
@end

@implementation KayOSNative
+ (NSString *)platformName {
    return @"iOS";
}

+ (void)shareText:(NSString *)text fromViewController:(UIViewController *)controller {
    if (text == nil || controller == nil) return;
    UIActivityViewController *activity =
        [[UIActivityViewController alloc] initWithActivityItems:@[text] applicationActivities:nil];
    [controller presentViewController:activity animated:YES completion:nil];
}
@end
