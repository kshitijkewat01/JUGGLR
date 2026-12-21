// Every call to the backend goes through here.
// USE_MOCK = true  → return fake data (works with no backend)
// USE_MOCK = false → call the real server at API_URL
import type { Player, Scope } from '@/types';
import { mockLeaderboard } from '@/data/mock';

const USE_MOCK = true;              // flip to false when the backend is ready

// Read from .env file (see below). EXPO_PUBLIC_ variables are available in the app.
const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8000';

// Pretend network delay, so loading states show up while testing with fake data
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Small helper: Get a path from the server and return the JSON, or throw on errors
async function get<T>(path: string): Promise<T> {
    const res =  await fetch(`${API_URL}${path}`);
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    return res.json() as Promise<T>;
}

export async function getLeaderboard(scope: Scope): Promise<Player[]> {
    if (USE_MOCK) {
        await wait(400);
        return mockLeaderboard[scope];
    }

    return get<Player[]>(`/leaderboard?scope=${scope}`);
}