import React from 'react';
import { View, StyleSheet, ScrollView, StatusBar, ScrollViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../theme/colors';

type Props = {
  children: React.ReactNode;
  scroll?: boolean;
  padded?: boolean;
  contentContainerStyle?: ScrollViewProps['contentContainerStyle'];
};

export default function Screen({ children, scroll = true, padded = true, contentContainerStyle }: Props) {
  const Container = scroll ? ScrollView : View;
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bgScreen} />
      <Container
        style={styles.container}
        contentContainerStyle={[padded ? styles.padded : null, contentContainerStyle]}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </Container>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bgScreen },
  container: { flex: 1 },
  padded: { padding: 16, paddingBottom: 100 },
});
