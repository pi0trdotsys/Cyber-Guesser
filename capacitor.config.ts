import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.pi0trdotsys.bytebuster",
  appName: "Byte Buster",
  webDir: "dist/mobile",
  // The colour of the page: without it the web view is white until the first paint.
  backgroundColor: "#040613",
  plugins: {
    // The app is always dark. Without this Capacitor follows the phone's theme and overrides the style below.
    SystemBars: { style: "DARK" },
    StatusBar: {
      style: "DARK",
      backgroundColor: "#000000",
      overlaysWebView: true,
    },
  },
};

export default config;
