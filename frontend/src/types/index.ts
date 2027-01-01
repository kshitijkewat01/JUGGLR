// The shape of each piece of data the app uses.
// TypeScript warns you if a screen uses a field that doesn't exist.

export type Scope = 'global' | 'national' | 'friends';      // leaderboard tabs

export type Player = {
    id: string;             // e.g. "king"
    name: string;           // "dev KiNG"
    username: string;       // "king" (shown as @king)
    country: string;        // two-letter code, e.g. "IN"
    bestScore: number;      // most consecutive touches ever
    rank: number;           // position on the current leaderboard
};

export type Badge = {
    id: string;             // "century"
    name: string;           // "Century"
    description: string;    // "100 consecutive touches"
    earned: boolean;        // false = shown greyed out   
};

// A full profile: the player plus ranks and badges
export type Profile = Player & {
    globalRank: number;
    nationalRank: number;
    badges: Badge[];
    isFriend: boolean;      // has the logged-in user added this player?
}

export type ScanStatus = 'uploading' | 'tracking' | 'counting' | 'done' ;

export type Scan = {
    id: string;
    status: ScanStatus;
    progress: number;       // 0 to 100
    touches?: number;       // only present when status is "done"
    replayUrl?: string;     // tracked video from OpenCV, when done
    newBest?: boolean;      // true if this beat the players's personal best
    globalRank?: number;    
    nationalRank?: number;
};