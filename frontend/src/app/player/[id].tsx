// Another player's profile. The [id] part of the route arrives as a parameter.
import { useLocalSearchParams } from 'expo-router';
import ComingSoon from '@/components/ComingSoon';

export default function PlayerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); // e.g. "leo" for /player/leo
  return <ComingSoon title={`Player: ${id}`} links={[{ label: 'Back to leaderboard', href: '/' }]} />;
}