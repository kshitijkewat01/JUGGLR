// Small card with a big number and a label under it ("#4 / Global rank").
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius } from '@/theme/theme';

type Props = {
  value: string;
  label: string;
  highlight?: boolean; // lime version, for good news like "Personal best"
};

export default function StatCard({ value, label, highlight }: Props) {
  return (
    <View style={[styles.card, highlight && styles.highlight]}>
      <Text style={[styles.value, highlight && { color: colors.accent }]} numberOfLines={1} adjustsFontSizeToFit>
        {value}
      </Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  // flex: 1 makes three cards in a row share the width equally
  card: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  highlight: { backgroundColor: colors.accentDim, borderColor: '#3E5A1E' },
  value: { fontFamily: fonts.heading, fontSize: 22, color: colors.text },
  label: { fontFamily: fonts.body, fontSize: 12, color: colors.muted, marginTop: 2 },
});