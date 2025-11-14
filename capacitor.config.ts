import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.chocolate.app',
  appName: 'chocolateApp',
  webDir: 'www',
  plugins: {
    SplashScreen: {
      launchAutoHide: false,   // ❗ TURN THIS OFF
      backgroundColor: "#ffffff",
      androidScaleType: "CENTER_CROP",
      showSpinner: false,
    },
  },
};

export default config;
