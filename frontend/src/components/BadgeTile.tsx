// One achievement badge. Earned badges are coloured; locked ones are grey.
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { Badge } from '@/types';
import { colors, fonts, radius } from '@/theme/theme';

// Icon and colour for each badge id (from the design)
const look: Record<string, { icon: keyof typeof Ionicons.glyphMap; color: string }> = {
  first50: { icon: 'medal-outline', color: colors.bronze },
  century: { icon: 'medal-outline', color: colors.silver },
  legend: { icon: 'trophy-outline', color: colors.gold },
  onfire: { icon: 'flame-outline', color: '#FF7A3D' },
  worldclass: { icon: 'globe-outline', color: '#4DB8FF' },
  unstoppable: { icon: 'diamond-outline', color: '#7FD6FF' },
};

type Props = {
  badge: Badge;
  compact?: boolean; // name only, no description (used on other players' profiles)
};

export default function BadgeTile({ badge, compact }: Props) {
  const { icon, color } = look[badge.id] ?? { icon: 'ribbon-outline', color: colors.accent };
  return (
    <View style={[styles.tile, !badge.earned && styles.locked]}>
      <Ionicons name={icon} size={compact ? 26 : 32} color={badge.earned ? color : '#56604F'} />
      <Text style={styles.name}>{badge.name}</Text>
      {!compact && <Text style={styles.desc}>{badge.description}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  // width 31% fits three tiles per row with small gaps
  tile: {
    width: '31%',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 12,
    paddingHorizontal: 6,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  locked: { backgroundColor: '#0E120F', borderColor: '#1C231C', opacity: 0.7 },
  name: { fontFamily: fonts.bold, fontSize: 13, color: colors.text, textAlign: 'center' },
  desc: { fontFamily: fonts.body, fontSize: 11, color: colors.muted, textAlign: 'center', lineHeight: 14 },
});