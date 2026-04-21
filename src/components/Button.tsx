import React from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator, ViewStyle } from 'react-native';
import { Colors } from '../theme/colors';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
};

export default function Button({ label, onPress, variant = 'primary', loading, disabled, style }: Props) {
  const vs = styles[variant];
  const ts = styles[`${variant}Text` as keyof typeof styles] as any;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        vs,
        (disabled || loading) && { opacity: 0.6 },
        pressed && { opacity: 0.85 },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? '#fff' : Colors.primary} />
      ) : (
        <Text style={[styles.baseText, ts]}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  baseText: { fontSize: 15, fontWeight: '800', letterSpacing: 0.3 },
  primary: { backgroundColor: Colors.primary },
  primaryText: { color: '#fff' },
  secondary: { backgroundColor: Colors.secondary },
  secondaryText: { color: '#fff' },
  ghost: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: Colors.primary },
  ghostText: { color: Colors.primary },
  danger: { backgroundColor: Colors.danger },
  dangerText: { color: '#fff' },
});
