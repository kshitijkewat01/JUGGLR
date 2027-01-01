// The big rounded button used across the app.
// variant "solid" = lime fill (main action), "outline" = bordered (second action),
// "danger" = red outline (log out).
import { ActivityIndicator, Pressable, StyleSheet, Text, type ViewStyle } from 'react-native';
import { colors, fonts, radius } from '@/theme/theme';

type Props = {
  label: string;
  onPress: () => void;
  variant?: 'solid' | 'outline' | 'danger';
  loading?: boolean;   // shows a spinner and blocks taps
  disabled?: boolean;
  style?: ViewStyle;   // extra layout from the parent (e.g. flex: 1)
};

export default function PrimaryButton({ label, onPress, variant = 'solid', loading, disabled, style }: Props) {
  const solid = variant === 'solid';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      // "pressed" is true while the finger is down: dim the button slightly
      style={({ pressed }) => [
        styles.base,
        solid ? styles.solid : variant === 'danger' ? styles.danger : styles.outline,
        (pressed || disabled) && { opacity: 0.7 },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={solid ? colors.onAccent : colors.text} />
      ) : (
        <Text style={[styles.label, { color: solid ? colors.onAccent : variant === 'danger' ? colors.danger : colors.text }]}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { height: 54, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  solid: { backgroundColor: colors.accent },
  outline: { borderWidth: 1, borderColor: colors.borderStrong },
  danger: { borderWidth: 1, borderColor: '#4A2420' },
  label: { fontFamily: fonts.bold, fontSize: 16 },
});