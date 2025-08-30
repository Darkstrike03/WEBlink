import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.weblink.app',
  appName: 'WebLink - Mesh Network Messenger',
  webDir: 'build',
  server: {
    androidScheme: 'https',
    url: 'http://192.168.137.1:3000', // Replace with your local IP and port
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 3000,
      backgroundColor: "#3b82f6",
      showSpinner: true,
      spinnerColor: "#ffffff"
    },
    StatusBar: {
      style: 'dark',
      backgroundColor: '#3b82f6'
    }
  }
};

export default config;
