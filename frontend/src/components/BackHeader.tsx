// Top bar with a back button, a title, and an optional button on the right.
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius } from '@/theme/theme';

type Props = {
  title: string;
  right?: ReactNode;   // e.g. a settings or share button
  centered?: boolean;  // title in the middle (Profile) or next to the back button (Upload)
};

export default function BackHeader({ title, right, centered }: Props) {
  return (
    <View style={styles.row}>
      <Pressable
        // Go back if there is a screen to go back to, otherwise go home
        onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        accessibilityLabel="Go back"
        style={styles.iconButton}
      >
        <Ionicons name="chevron-back" size={22} color={colors.text} />
      </Pressable>
      <Text style={[styles.title, centered && styles.centered]}>{title}</Text>
      {/* Keep the title centred even when there is no right button */}
      {right ?? (centered ? <View style={{ width: 44 }} /> : null)}
    </View>
  );
}

// Exported so other screens can make matching square icon buttons
export const iconButtonStyle = {
  width: 44,
  height: 44,
  borderRadius: radius.md,
  backgroundColor: colors.card,
  borderWidth: 1,
  borderColor: colors.border,
  alignItems: 'center',
  justifyContent: 'center',
} as const;

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconButton: iconButtonStyle,
  title: { fontFamily: fonts.heading, fontSize: 22, color: colors.text, flex: 1 },
  centered: { textAlign: 'center', fontFamily: fonts.semibold, fontSize: 16 },
});