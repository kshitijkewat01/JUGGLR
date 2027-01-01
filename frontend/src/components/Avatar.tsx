// Round avatar showing the player's initials (photos can come later).
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '@/theme/theme';
import { initials } from '@/utils/format';

type Props = {
  name: string;
  size?: number;          // width and height in pixels
  ringColor?: string;     // coloured border, e.g. lime for "you", gold for rank 1
};

export default function Avatar({ name, size = 38, ringColor }: Props) {
  return (
    <View
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2 },
        ringColor && { borderWidth: size > 60 ? 3 : 2, borderColor: ringColor },
      ]}
    >
      <Text style={[styles.text, { fontSize: size * 0.34, color: ringColor ?? colors.text }]}>{initials(name)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { backgroundColor: '#1C231C', alignItems: 'center', justifyContent: 'center' },
  text: { fontFamily: fonts.heading },
});