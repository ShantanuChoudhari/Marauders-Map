import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.maraudersmap.io",
  appName: "Marauders Map",
  webDir: "dist",
  server: {
    androidScheme: "https",
    allowNavigation: ["marauders-map-io.onrender.com", "*.arcgisonline.com", "server.arcgisonline.com"],
  },
  android: {
    allowMixedContent: false,
  },
};

export default config;
