// Fake data matching the design, used until the backend is live.
import type { Badge, Player, Profile, Scope } from '@/types';

const global: Player[] = [
  { id: 'leo', name: 'Leo Martins', username: 'leomartins', country: 'BR', bestScore: 4812, rank: 1 },
  { id: 'aiko', name: 'Aiko Tanaka', username: 'aiko', country: 'JP', bestScore: 4390, rank: 2 },
  { id: 'kwame', name: 'Kwame Mensah', username: 'kwame', country: 'GH', bestScore: 3977, rank: 3 },
  { id: 'raj', name: 'Raj Roy', username: 'rajroy', country: 'IN', bestScore: 3654, rank: 4 },
  { id: 'sofia', name: 'Sofia Rossi', username: 'sofia', country: 'IT', bestScore: 3120, rank: 5 },
  { id: 'diego', name: 'Diego Alvarez', username: 'diego', country: 'AR', bestScore: 2988, rank: 6 },
  { id: 'noah', name: 'Noah Becker', username: 'noah', country: 'DE', bestScore: 2741, rank: 7 },
  { id: 'priya', name: 'Priya Nair', username: 'priya', country: 'IN', bestScore: 2503, rank: 8 },
  { id: 'arjun', name: 'Arjun Bora', username: 'arjun', country: 'IN', bestScore: 2140, rank: 9 },
  { id: 'tenzing', name: 'Tenzing Dorjee', username: 'tenzing', country: 'IN', bestScore: 1802, rank: 10 },
];

// Re-number ranks after filtering a list
const rerank = (list: Player[]) => list.map((p, i) => ({ ...p, rank: i + 1 }));

// Leaderboard data for each tab
export const mockLeaderboard: Record<Scope, Player[]> = {
  global,
  national: rerank(global.filter((p) => p.country === 'IN')),
  friends: rerank(global.filter((p) => ['raj', 'arjun', 'tenzing'].includes(p.id))),
};

export const mockBadges: Badge[] = [
  { id: 'first50', name: 'First 50', description: '50 consecutive touches', earned: true },
  { id: 'century', name: 'Century', description: '100 consecutive touches', earned: true },
  { id: 'legend', name: 'Legend', description: '1,000 consecutive touches', earned: true },
  { id: 'onfire', name: 'On Fire', description: '7-day practice streak', earned: true },
  { id: 'worldclass', name: 'World Class', description: 'Top 100 globally', earned: false },
  { id: 'unstoppable', name: 'Unstoppable', description: '10,000 consecutive touches', earned: false },
];

// The logged-in user ("me")
export const mockMe: Profile = {
  ...global[3],
  globalRank: 4,
  nationalRank: 1,
  badges: mockBadges,
  isFriend: false,
};

// Build a profile for any player in the list (used by the player screen)
export function mockProfileFor(id: string): Profile | undefined {
  const player = global.find((p) => p.id === id);
  if (!player) return undefined;
  const national = global.filter((p) => p.country === player.country);
  return {
    ...player,
    globalRank: player.rank,
    nationalRank: national.findIndex((p) => p.id === id) + 1,
    // Higher scores unlock more badges
    badges: mockBadges.map((b, i) => ({ ...b, earned: player.bestScore > 4000 || i < 4 })),
    isFriend: mockLeaderboard.friends.some((p) => p.id === id),
  };
}

// Countries offered during onboarding
export const countries = [
  { code: 'IN', name: 'India' },
  { code: 'BR', name: 'Brazil' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'US', name: 'United States' },
  { code: 'NG', name: 'Nigeria' },
  { code: 'JP', name: 'Japan' },
  { code: 'DE', name: 'Germany' },
  { code: 'AR', name: 'Argentina' },
  { code: 'GH', name: 'Ghana' },
  { code: 'IT', name: 'Italy' },
];