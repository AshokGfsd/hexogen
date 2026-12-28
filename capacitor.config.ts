export interface CapacitorConfigLike {
  appId: string;
  appName: string;
  webDir: string;
  backgroundColor: string;
  android: {
    allowMixedContent: boolean;
    backgroundColor: string;
    overScrollMode: 'never' | 'always' | 'ifContentScrolls';
  };
  server: {
    androidScheme: 'https' | 'http';
  };
}

const config: CapacitorConfigLike = {
  appId: 'com.vela.launcher.aura',
  appName: 'Vela Launcher',
  webDir: 'dist',
  backgroundColor: '#050608',
  android: {
    allowMixedContent: false,
    backgroundColor: '#050608',
    overScrollMode: 'never',
  },
  server: {
    androidScheme: 'https',
  },
};

export default config;
