import React, { useEffect, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import SplashScreen from './src/screens/common/SplashScreen';
import { useUserStore } from './src/store/useUserStore';
import { useReportsStore } from './src/store/useReportsStore';

export default function App() {
  const loadUser = useUserStore((s) => s.loadFromStorage);
  const loadReports = useReportsStore((s) => s.loadFromStorage);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    Promise.all([loadUser(), loadReports()]).finally(() => {
      setTimeout(() => setReady(true), 400);
    });
  }, []);

  return (
    <SafeAreaProvider>
      {ready ? <AppNavigator /> : <SplashScreen />}
    </SafeAreaProvider>
  );
}
