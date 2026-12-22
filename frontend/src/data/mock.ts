// src/data/mock.ts
// Fake data matching the design, used until the backend is live.
import type { Badge, Player, Scope } from '@/types';

const global: Player[] = [
  { id: 'leo', name: 'Leo Martins', username: 'leomartins', country: 'BR', bestScore: 4812, rank: 1 },
  { id: 'aiko', name: 'Aiko Tanaka', username: 'aiko', country: 'JP', bestScore: 4390, rank: 2 },
  { id: 'kwame', name: 'Kwame Mensah', username: 'kwame', country: 'GH', bestScore: 3977, rank: 3 },
  { id: 'raj', name: 'Raj Roy', username: 'rajroy', country: 'IN', bestScore: 3654, rank: 4 },
  { id: 'sofia', name: 'Sofia Rossi', username: 'sofia', country: 'IT', bestScore: 3120, rank: 5 },
];

// Leaderboard data for each tab
export const mockLeaderboard: Record<Scope, Player[]> = {
  global,
  national: global.filter((p) => p.country === 'IN').map((p, i) => ({ ...p, rank: i + 1 })),
  friends: [global[3]].map((p, i) => ({ ...p, rank: i + 1 })),
};

export const mockBadges: Badge[] = [
  { id: 'first50', name: 'First 50', description: '50 consecutive touches', earned: true },
  { id: 'century', name: 'Century', description: '100 consecutive touches', earned: true },
  { id: 'legend', name: 'Legend', description: '1,000 consecutive touches', earned: true },
  { id: 'onfire', name: 'On Fire', description: '7-day practice streak', earned: true },
  { id: 'worldclass', name: 'World Class', description: 'Top 100 globally', earned: false },
  { id: 'unstoppable', name: 'Unstoppable', description: '10,000 consecutive touches', earned: false },
];