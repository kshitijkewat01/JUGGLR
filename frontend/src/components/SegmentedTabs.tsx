// A row of pill buttons where one is selected (Global / National / Friends, Log in / Sign up).
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius } from '@/theme/theme';

// <T extends string> lets each screen use its own set of values with full type checking
type Props<T extends string> = {
  options: { value: T; label: string }[];
  value: T;                     // the selected option
  onChange: (value: T) => void; // called when the user taps another option
};

export default function SegmentedTabs<T extends string>({ options, value, onChange }: Props<T>) {
  return (
    <View style={styles.bar} accessibilityRole="tablist">
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            style={[styles.tab, selected && styles.selected]}
          >
            <Text style={[styles.label, { color: selected ? colors.onAccent : '#B8C2B3' }]}>{opt.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    gap: 4,
    padding: 4,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tab: { flex: 1, height: 38, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center' },
  selected: { backgroundColor: colors.accent },
  label: { fontFamily: fonts.semibold, fontSize: 14 },
});