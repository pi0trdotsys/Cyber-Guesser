import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.pi0trdotsys.bytebuster",
  appName: "Byte Buster",
  webDir: "dist/mobile",
  // The colour of the page: without it the web view is white until the first paint.
  backgroundColor: "#040613",
  plugins: {
    StatusBar: {
      style: "DARK",
      backgroundColor: "#000000",
      overlaysWebView: true,
    },
  },
};

export default config;
