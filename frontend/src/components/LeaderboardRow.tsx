// One player row on the leaderboard. Slides in when it appears;
// the top 4 rows get a pulsing coloured glow.
import { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import type { Player } from '@/types';
import { colors, fonts, radius, rankGlow } from '@/theme/theme';
import { flag, formatNumber } from '@/utils/format';
import Avatar from './Avatar';

type Props = {
  player: Player;
  index: number; // position in the list, used to stagger the slide-in
};

export default function LeaderboardRow({ player, index }: Props) {
  const top = player.rank <= 4;
  const glowColor = top ? rankGlow[player.rank - 1] : undefined;

  // Animated.Value holds a number that animations change over time
  const enter = useRef(new Animated.Value(0)).current; // 0 = hidden, 1 = in place
  const glow = useRef(new Animated.Value(0.35)).current; // glow opacity

  useEffect(() => {
    // Slide + fade in, each row a little after the one above it
    Animated.timing(enter, { toValue: 1, duration: 450, delay: index * 60, useNativeDriver: true }).start();

    if (!top) return;
    // Pulse the glow forever: 0.35 → 1 → 0.35 ...
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(glow, { toValue: 1, duration: 1200, useNativeDriver: true }),
        Animated.timing(glow, { toValue: 0.35, duration: 1200, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop(); // stop the animation when the row leaves the screen
  }, [enter, glow, index, top]);

  return (
    <Animated.View
      style={{
        opacity: enter,
        // translateY goes from 14px below to 0 as "enter" goes from 0 to 1
        transform: [{ translateY: enter.interpolate({ inputRange: [0, 1], outputRange: [14, 0] }) }],
      }}
    >
      <Pressable
        onPress={() => router.push(`/player/${player.id}`)}
        accessibilityLabel={`${player.name}, rank ${player.rank}, ${player.bestScore} touches`}
        style={({ pressed }) => [styles.row, top ? styles.topRow : styles.normalRow, pressed && { opacity: 0.8 }]}
      >
        {/* The glow: a coloured border + shadow layered over the row, fading in and out */}
        {top && (
          <Animated.View
            pointerEvents="none"
            style={[styles.glow, { borderColor: glowColor, shadowColor: glowColor, opacity: glow }]}
          />
        )}
        <Text style={[styles.rank, { color: glowColor ?? colors.muted }]}>{player.rank}</Text>
        <Avatar name={player.name} />
        <View style={styles.nameBox}>
          <Text style={styles.name} numberOfLines={1}>{player.name}</Text>
          <Text style={styles.country}>{flag(player.country)} {player.country}</Text>
        </View>
        <Text style={styles.score}>{formatNumber(player.bestScore)} 🔥</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, height: 62, paddingHorizontal: 14, borderRadius: radius.md },
  topRow: { backgroundColor: '#161D16' },
  normalRow: { backgroundColor: colors.cardDim, borderWidth: 1, borderColor: '#1C231C' },
  glow: {
    ...StyleSheet.absoluteFill, // cover the whole row
    borderRadius: radius.md,
    borderWidth: 1.5,
    shadowOpacity: 0.9,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
    elevation: 6, // Android shadow
  },
  rank: { width: 26, fontFamily: fonts.heading, fontSize: 17 },
  nameBox: { flex: 1, minWidth: 0 },
  name: { fontFamily: fonts.semibold, fontSize: 15, color: colors.text },
  country: { fontFamily: fonts.body, fontSize: 12, color: colors.muted, marginTop: 2 },
  score: { fontFamily: fonts.heading, fontSize: 18, color: colors.text },
});