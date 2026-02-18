import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import { useUserStore } from './src/store/useUserStore';
import { useReadingStore } from './src/store/useReadingStore';
import { Colors } from './src/theme/colors';

export default function App() {
  const loadUser = useUserStore((s) => s.loadFromStorage);
  const loadReading = useReadingStore((s) => s.loadFromStorage);
  const [ready, setReady] = React.useState(false);

  useEffect(() => {
    Promise.all([loadUser(), loadReading()]).finally(() => setReady(true));
  }, []);

  if (!ready) {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.bgDeep, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color={Colors.primaryLight} />
      </View>
    );
  }

  return <AppNavigator />;
}
