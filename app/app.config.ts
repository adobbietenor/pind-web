import type { ExpoConfig } from "expo/config";

// One codebase, two variants. APP_VARIANT is set per EAS profile (eas.json);
// local runs default to staging. Staging and production install side by side.
const variant = process.env.APP_VARIANT === "production" ? "production" : "staging";
const isProduction = variant === "production";

// Bundle identifiers are permanent once registered with Apple.
const bundleIdentifier = isProduction ? "social.pind.app" : "social.pind.app.staging";

// One line of the privacy manifest. Linked to the person, for the app to work, unless said.
function collected(type: string, o: { linked?: boolean; purpose?: "AppFunctionality" | "Analytics" } = {}) {
  return {
    NSPrivacyCollectedDataType: `NSPrivacyCollectedDataType${type}`,
    NSPrivacyCollectedDataTypeLinked: o.linked ?? true,
    NSPrivacyCollectedDataTypeTracking: false,
    NSPrivacyCollectedDataTypePurposes: [`NSPrivacyCollectedDataTypePurpose${o.purpose ?? "AppFunctionality"}`],
  };
}

const config: ExpoConfig = {
  name: isProduction ? "Pin'd" : "Pin'd Staging",
  slug: "pind",
  owner: "alexdobbie",
  scheme: isProduction ? "pind" : "pind-staging",
  version: "1.0.0",
  orientation: "portrait",
  // brand/icon-1024.png — the safety pin, white on #582883, RGB with no alpha (Apple
  // refuses an icon with transparency). Replaced M2.0's flat purple placeholder in M3.3.
  icon: "./assets/icon.png",
  // Dark always, whatever the phone is set to (decisions Part 5, "Dark only").
  userInterfaceStyle: "dark",
  ios: {
    bundleIdentifier,
    appleTeamId: "93M6B4W5PR",
    supportsTablet: false,
    config: { usesNonExemptEncryption: false },
    // Universal links (M3.3b): pind.social links open the app when it is installed. The
    // Worker serves the other half, /.well-known/apple-app-site-association, listing both
    // bundle IDs. webcredentials lets the phone offer saved pind.social sign-ins.
    associatedDomains: ["applinks:pind.social", "webcredentials:pind.social"],
    // Our own privacy manifest (18 Dec 2026). What the app collects, as the App Store label
    // will say it; /privacy is the source, and a change there changes both. No tracking.
    privacyManifests: {
      NSPrivacyTracking: false,
      NSPrivacyTrackingDomains: [],
      NSPrivacyCollectedDataTypes: [
        collected("Name"),
        collected("EmailAddress"),
        collected("OtherUserContactInfo"), // the optional Instagram handle
        collected("PhotosorVideos"),
        collected("EmailsOrTextMessages"), // room, squad and 1-on-1 messages
        collected("OtherUserContent"), // squad details, reports, the comment after an event
        collected("UserID"),
        collected("DeviceID"), // the push token
        collected("OtherDataTypes"), // gender, birth year, neighbourhood, tags, pins
        // PostHog and Sentry get no name, email or account id (lib/analytics.ts, lib/sentry.ts).
        collected("ProductInteraction", { linked: false, purpose: "Analytics" }),
        collected("CrashData", { linked: false }),
        collected("OtherDiagnosticData", { linked: false }),
      ],
      // What React Native and the Expo modules we ship use, gathered here because Apple
      // does not always read the manifests of statically linked libraries.
      NSPrivacyAccessedAPITypes: [
        { NSPrivacyAccessedAPIType: "NSPrivacyAccessedAPICategoryUserDefaults", NSPrivacyAccessedAPITypeReasons: ["CA92.1"] },
        { NSPrivacyAccessedAPIType: "NSPrivacyAccessedAPICategoryFileTimestamp", NSPrivacyAccessedAPITypeReasons: ["C617.1", "0A2A.1", "3B52.1"] },
        { NSPrivacyAccessedAPIType: "NSPrivacyAccessedAPICategoryDiskSpace", NSPrivacyAccessedAPITypeReasons: ["E174.1", "85F4.1"] },
        { NSPrivacyAccessedAPIType: "NSPrivacyAccessedAPICategorySystemBootTime", NSPrivacyAccessedAPITypeReasons: ["35F9.1"] },
      ],
    },
  },
  web: {
    output: "single",
    bundler: "metro",
    favicon: "./assets/favicon.png",
  },
  plugins: [
    "expo-router",
    // Google sign-in in the native app (Alex, M3.1). Supabase's OAuth flow needs an
    // in-app browser session; this plugin is what closes it and hands the redirect
    // back to the app through the `scheme` above.
    "expo-web-browser",
    // Push (M3.3): the entitlement and the permission prompt. The prompt is never shown
    // at launch — only after the room's own "Turn on" card (app/src/lib/push.ts).
    "expo-notifications",
    // The photo picker (A2, A27, /photo). Apple refuses prompts that don't say why. No
    // microphone: the app records nothing, and `false` removes the key the plugin adds.
    [
      "expo-image-picker",
      {
        photosPermission: "pin'd uses your photos so you can add a profile photo of your face.",
        cameraPermission: "pin'd uses your camera so you can take a profile photo.",
        microphonePermission: false,
      },
    ],
    // Org and project slugs are not secret. The auth token for source-map upload is
    // SENTRY_AUTH_TOKEN, an EAS secret, never in the repo.
    ["@sentry/react-native/expo", { organization: "pind-9y", project: "pind-app" }],
    [
      "expo-splash-screen",
      {
        // Solid near-black (tokens.ts colors.dark.background), no animation, with the
        // white logo from brand/splash-logo.png (M3.3; the slot sat empty from M2.0).
        backgroundColor: "#0B0A0D",
        image: "./assets/splash-logo.png",
        imageWidth: 200,
        resizeMode: "contain",
      },
    ],
  ],
  experiments: { typedRoutes: true },
  extra: {
    variant,
    // The EAS project @alexdobbie/pind (from `eas init`); an id, not a secret.
    eas: { projectId: "5cf6b37d-3386-4bd1-b296-5bad7541bfed" },
  },
};

export default config;
