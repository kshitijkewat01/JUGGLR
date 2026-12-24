// Every call to the backend goes through here.
// USE_MOCK = true  → return fake data (works with no backend)
// USE_MOCK = false → call the real server at API_URL
import type { Player, Profile, Scan, Scope } from '@/types';
import { mockLeaderboard, mockMe, mockProfileFor } from '@/data/mock';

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

// ---------- Leaderboard ----------

export async function getLeaderboard(scope: Scope): Promise<Player[]> {
    if (USE_MOCK) {
        await wait(400);
        return mockLeaderboard[scope];
    }

    return get<Player[]>(`/leaderboard?scope=${scope}`);
}

// ---------- Profiles ----------

export async function getMe(): Promise<Profile> {
    if (USE_MOCK) {
        await wait(300);
        return mockMe;
    }
    return get<Profile>('/me');
}

export async function getPlayer(id: string): Promise<Profile> {
    if (USE_MOCK) {
        await wait(300);
        const profile = mockProfileFor(id);
        if (!profile) throw new Error('Player not found');
        return profile;
    }
    return get<Profile>(`/players/${id}`);
}

// Is this username free? (used during onboarding)
export async function isUsernameFree(username: string): Promise<boolean> {
    if (USE_MOCK) {
        await wait(250);
        return !['leo', 'leomartins', 'admin', 'jugglr'].includes(username.toLowerCase());
    }
    return get<{ free: boolean}>(`/usernames/${username}`).then((r) => r.free);
}

// ---------- Scan (video → touch count ) ----------

// In mock mode we remember when each scan started and fake its progress over 6 seconds
const mockScans = new Map<string, { startedAt: number; videoUri: string }>();
const MOCK_SCAN_MS = 6000;

// Send a video to the server. Returns the new scan's id.
export async function startScan(videoUri: string): Promise<string> {
  if (USE_MOCK) {
    const id = `scan-${Date.now()}`;
    mockScans.set(id, { startedAt: Date.now(), videoUri });
    return id;
  }
  // Real upload: send the file as multipart form data
  const form = new FormData();
  // React Native accepts this { uri, name, type } object as a file
  form.append('video', { uri: videoUri, name: 'juggle.mp4', type: 'video/mp4' } as unknown as Blob);
  const res = await fetch(`${API_URL}/scans`, { method: 'POST', body: form });
  if (!res.ok) throw new Error(`Upload failed: ${res.status}`);
  const json = (await res.json()) as { scanId: string };
  return json.scanId;
}

// Ask how a scan is going. The Scanning screen calls this every second.
export async function getScan(id: string): Promise<Scan> {
  if (USE_MOCK) {
    const scan = mockScans.get(id);
    if (!scan) throw new Error('Scan not found');
    const progress = Math.min(100, Math.round(((Date.now() - scan.startedAt) / MOCK_SCAN_MS) * 100));
    const status = progress < 30 ? 'uploading' : progress < 75 ? 'tracking' : progress < 100 ? 'counting' : 'done';
    if (status !== 'done') return { id, status, progress };
    // Finished: the mock "replay" is just the user's own video
    return { id, status, progress, touches: 37, replayUrl: scan.videoUri, newBest: false, globalRank: 412, nationalRank: 27 };
  }
  return get<Scan>(`/scans/${id}`);
}