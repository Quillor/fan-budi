export interface LeaderboardBadge {
  icon: string; // FA icon name e.g. "trophy", "fire", "comment", "star"
  label: string;
}

export interface LeaderboardEntry {
  userId: string;
  name: string;
  avatar: string;
  points: number;
  badges: LeaderboardBadge[];
}

export interface NationLeaderboard {
  nationId: string;
  entries: LeaderboardEntry[];
}

/* ── shared user pool (avatars reconciled with profiles.ts) ── */
const USERS: Record<string, { name: string; avatar: string }> = {
  "alex-carter":    { name: "Alex Carter",    avatar: "/figmaAssets/image-24.png" },
  "isabella-davis": { name: "Isabella Davis",  avatar: "/figmaAssets/image-7.png" },
  "emma-roberts":   { name: "Emma Roberts",    avatar: "/figmaAssets/image-3.png" },
  "ryan-walker":    { name: "Ryan Walker",     avatar: "/figmaAssets/image-22.png" },
  "jaccob-slavin":  { name: "Jaccob Slavin",   avatar: "/figmaAssets/image-4.png" },
  "samuel-parker":  { name: "Samuel Parker",   avatar: "/figmaAssets/image-25.png" },
  "liam-johnson":   { name: "Liam Johnson",    avatar: "/figmaAssets/image-14.png" },
  "aiden-garcia":   { name: "Aiden Garcia",    avatar: "/figmaAssets/image-33.png" },
  "marcus-lee":     { name: "Marcus Lee",      avatar: "/figmaAssets/image-29.png" },
  "jake-morrison":  { name: "Jake Morrison",   avatar: "/figmaAssets/image-30.png" },
  "ashley-brooks":  { name: "Ashley Brooks",   avatar: "/figmaAssets/image-12.png" },
  "tyler-james":    { name: "Tyler James",     avatar: "/figmaAssets/image-9.png" },
  "megan-clark":    { name: "Megan Clark",     avatar: "/figmaAssets/image-31.png" },
  "derek-hill":     { name: "Derek Hill",      avatar: "/figmaAssets/image-15.png" },
  "brittany-ford":  { name: "Brittany Ford",   avatar: "/figmaAssets/image-16.png" },
  "chris-stone":    { name: "Chris Stone",     avatar: "/figmaAssets/image-17.png" },
  "laura-simmons":  { name: "Laura Simmons",   avatar: "/figmaAssets/image-32.png" },
  "jordan-kim":     { name: "Jordan Kim",      avatar: "/figmaAssets/image-19.png" },
  "dana-torres":    { name: "Dana Torres",     avatar: "/figmaAssets/image-20.png" },
  "tyler-bauer":    { name: "Tyler Bauer",     avatar: "/figmaAssets/image-21.png" },
};

function u(userId: string, points: number, badges: LeaderboardBadge[]): LeaderboardEntry {
  return { userId, ...USERS[userId], points, badges };
}

export const leaderboards: NationLeaderboard[] = [
  {
    nationId: "caniac-nation",
    entries: [
      u("alex-carter",    3200, [{ icon: "trophy", label: "MVP" },       { icon: "fire",    label: "Hot Streak" }]),
      u("isabella-davis", 2950, [{ icon: "comment", label: "Top Voice" }, { icon: "star",    label: "Fan of the Month" }]),
      u("jaccob-slavin",  2810, [{ icon: "bolt",    label: "Game Expert"},{ icon: "trophy",  label: "Top Predictor" }]),
      u("emma-roberts",   2490, [{ icon: "star",    label: "Loyal Fan" }]),
      u("ryan-walker",    2210, [{ icon: "comment", label: "Top Commenter" }]),
      u("samuel-parker",  1980, [{ icon: "fire",    label: "Hot Streak" }]),
      u("liam-johnson",   1740, [{ icon: "star",    label: "Fan of the Month" }]),
      u("aiden-garcia",   1510, [{ icon: "comment", label: "Top Voice" }]),
      u("marcus-lee",     1290, []),
      u("megan-clark",    1050, []),
    ],
  },
  {
    nationId: "wolfpack-football-nation",
    entries: [
      u("jake-morrison",  4100, [{ icon: "trophy", label: "MVP" },        { icon: "star",    label: "Fan of the Month" }]),
      u("alex-carter",    3650, [{ icon: "fire",   label: "Hot Streak" }, { icon: "bolt",    label: "Game Expert" }]),
      u("megan-clark",    3280, [{ icon: "comment", label: "Top Voice" }]),
      u("ryan-walker",    2940, [{ icon: "trophy", label: "Top Predictor" }]),
      u("samuel-parker",  2610, [{ icon: "star",   label: "Loyal Fan" }]),
      u("liam-johnson",   2380, [{ icon: "fire",   label: "Hot Streak" }]),
      u("aiden-garcia",   2070, [{ icon: "comment", label: "Top Commenter" }]),
      u("derek-hill",     1820, [{ icon: "star",   label: "Fan of the Month" }]),
      u("brittany-ford",  1540, []),
      u("chris-stone",    1230, []),
    ],
  },
  {
    nationId: "duke-basketball-nation",
    entries: [
      u("ashley-brooks",  5200, [{ icon: "trophy", label: "MVP" },       { icon: "star",   label: "Fan of the Month" }]),
      u("tyler-james",    4780, [{ icon: "comment", label: "Top Voice"}, { icon: "bolt",   label: "Game Expert" }]),
      u("isabella-davis", 4310, [{ icon: "fire",   label: "Hot Streak"}, { icon: "trophy", label: "Top Predictor" }]),
      u("liam-johnson",   3890, [{ icon: "star",   label: "Loyal Fan" }]),
      u("aiden-garcia",   3540, [{ icon: "comment", label: "Top Commenter" }]),
      u("samuel-parker",  3210, [{ icon: "fire",   label: "Hot Streak" }]),
      u("megan-clark",    2870, [{ icon: "star",   label: "Fan of the Month" }]),
      u("emma-roberts",   2530, []),
      u("ryan-walker",    2190, []),
      u("jake-morrison",  1840, []),
    ],
  },
  {
    nationId: "clemson-nation",
    entries: [
      u("derek-hill",     3800, [{ icon: "trophy", label: "MVP" },       { icon: "fire",   label: "Hot Streak" }]),
      u("brittany-ford",  3420, [{ icon: "star",   label: "Fan of the Month" }, { icon: "comment", label: "Top Voice" }]),
      u("aiden-garcia",   3060, [{ icon: "bolt",   label: "Game Expert" }]),
      u("jake-morrison",  2730, [{ icon: "comment", label: "Top Commenter" }]),
      u("liam-johnson",   2440, [{ icon: "star",   label: "Loyal Fan" }]),
      u("megan-clark",    2180, [{ icon: "fire",   label: "Hot Streak" }]),
      u("samuel-parker",  1920, []),
      u("ryan-walker",    1670, []),
      u("tyler-james",    1380, []),
      u("alex-carter",    1090, []),
    ],
  },
  {
    nationId: "hokie-nation",
    entries: [
      u("chris-stone",    2900, [{ icon: "trophy", label: "MVP" },       { icon: "star",   label: "Fan of the Month" }]),
      u("samuel-parker",  2610, [{ icon: "comment", label: "Top Voice"}, { icon: "bolt",   label: "Game Expert" }]),
      u("derek-hill",     2340, [{ icon: "fire",   label: "Hot Streak" }]),
      u("aiden-garcia",   2080, [{ icon: "star",   label: "Loyal Fan" }]),
      u("liam-johnson",   1830, [{ icon: "comment", label: "Top Commenter" }]),
      u("brittany-ford",  1590, [{ icon: "fire",   label: "Hot Streak" }]),
      u("jake-morrison",  1380, []),
      u("tyler-james",    1170, []),
      u("megan-clark",    980,  []),
      u("ryan-walker",    790,  []),
    ],
  },
  {
    nationId: "tarheel-nation",
    entries: [
      u("laura-simmons",  4600, [{ icon: "trophy", label: "MVP" },        { icon: "star",   label: "Fan of the Month" }]),
      u("emma-roberts",   4250, [{ icon: "fire",   label: "Hot Streak" }, { icon: "comment", label: "Top Voice" }]),
      u("ashley-brooks",  3890, [{ icon: "bolt",   label: "Game Expert" }]),
      u("isabella-davis", 3510, [{ icon: "star",   label: "Loyal Fan" }]),
      u("tyler-james",    3160, [{ icon: "comment", label: "Top Commenter" }]),
      u("samuel-parker",  2820, [{ icon: "fire",   label: "Hot Streak" }]),
      u("aiden-garcia",   2470, [{ icon: "star",   label: "Fan of the Month" }]),
      u("megan-clark",    2130, []),
      u("liam-johnson",   1790, []),
      u("jake-morrison",  1420, []),
    ],
  },
  {
    nationId: "warrior-nation",
    entries: [
      u("marcus-lee",     6100, [{ icon: "trophy", label: "MVP" },        { icon: "fire",   label: "Hot Streak" }]),
      u("jordan-kim",     5640, [{ icon: "star",   label: "Fan of the Month" }, { icon: "bolt",   label: "Game Expert" }]),
      u("ryan-walker",    5090, [{ icon: "comment", label: "Top Voice" }, { icon: "trophy", label: "Top Predictor" }]),
      u("aiden-garcia",   4550, [{ icon: "star",   label: "Loyal Fan" }]),
      u("liam-johnson",   3980, [{ icon: "comment", label: "Top Commenter" }]),
      u("samuel-parker",  3410, [{ icon: "fire",   label: "Hot Streak" }]),
      u("jake-morrison",  2860, [{ icon: "star",   label: "Fan of the Month" }]),
      u("tyler-james",    2320, []),
      u("megan-clark",    1790, []),
      u("derek-hill",     1230, []),
    ],
  },
  {
    nationId: "laker-nation",
    entries: [
      u("dana-torres",    7200, [{ icon: "trophy", label: "MVP" },        { icon: "star",   label: "Fan of the Month" }]),
      u("marcus-lee",     6780, [{ icon: "fire",   label: "Hot Streak" }, { icon: "comment", label: "Top Voice" }]),
      u("jordan-kim",     6110, [{ icon: "bolt",   label: "Game Expert" }]),
      u("aiden-garcia",   5430, [{ icon: "star",   label: "Loyal Fan" }]),
      u("liam-johnson",   4750, [{ icon: "comment", label: "Top Commenter" }]),
      u("samuel-parker",  4020, [{ icon: "fire",   label: "Hot Streak" }]),
      u("tyler-james",    3340, [{ icon: "star",   label: "Fan of the Month" }]),
      u("megan-clark",    2680, []),
      u("ryan-walker",    1990, []),
      u("jake-morrison",  1320, []),
    ],
  },
  {
    nationId: "calgary-flames",
    entries: [
      u("tyler-bauer",    2800, [{ icon: "trophy", label: "MVP" },        { icon: "fire",   label: "Hot Streak" }]),
      u("jaccob-slavin",  2490, [{ icon: "star",   label: "Loyal Fan" },  { icon: "bolt",   label: "Game Expert" }]),
      u("samuel-parker",  2200, [{ icon: "comment", label: "Top Voice" }]),
      u("liam-johnson",   1940, [{ icon: "star",   label: "Fan of the Month" }]),
      u("aiden-garcia",   1680, [{ icon: "fire",   label: "Hot Streak" }]),
      u("megan-clark",    1430, [{ icon: "comment", label: "Top Commenter" }]),
      u("ryan-walker",    1200, []),
      u("derek-hill",     990,  []),
      u("jake-morrison",  780,  []),
      u("tyler-james",    570,  []),
    ],
  },
];

/* ── Query helpers ── */
export function getLeaderboard(nationId: string): LeaderboardEntry[] {
  return leaderboards.find((l) => l.nationId === nationId)?.entries ?? [];
}

export interface UserRanking {
  nationId: string;
  nationName: string;
  nationLogo: string;
  primaryColor: string;
  rank: number;
  points: number;
}

export function getUserRankings(userId: string): UserRanking[] {
  const results: UserRanking[] = [];
  const nationMeta: Record<string, { name: string; logo: string; primaryColor: string }> = {
    "caniac-nation":           { name: "Caniac Nation",           logo: "/figmaAssets/logo-caniac-nation.png",    primaryColor: "#CE1126" },
    "wolfpack-football-nation":{ name: "Wolfpack Football Nation", logo: "/figmaAssets/logo-wolfpack.png",         primaryColor: "#CC0000" },
    "duke-basketball-nation":  { name: "Duke Basketball Nation",   logo: "/figmaAssets/logo-duke-basketball.png", primaryColor: "#003087" },
    "clemson-nation":          { name: "Clemson Nation",           logo: "/figmaAssets/logo-clemson.png",          primaryColor: "#F66733" },
    "hokie-nation":            { name: "Hokie Nation",             logo: "/figmaAssets/logo-hokie.png",            primaryColor: "#CF4420" },
    "tarheel-nation":          { name: "Tarheel Nation",           logo: "/figmaAssets/logo-tarheel.png",          primaryColor: "#4B9CD3" },
    "warrior-nation":          { name: "Warrior Nation",           logo: "/figmaAssets/logo-kentucky.png",         primaryColor: "#1D428A" },
    "laker-nation":            { name: "Laker Nation",             logo: "/figmaAssets/logo-wake-forest.png",      primaryColor: "#552583" },
    "calgary-flames":          { name: "Calgary Flames",           logo: "/figmaAssets/logo-georgia-tech.png",     primaryColor: "#C8102E" },
  };

  for (const lb of leaderboards) {
    const rank = lb.entries.findIndex((e) => e.userId === userId);
    if (rank === -1) continue;
    const entry = lb.entries[rank];
    const meta = nationMeta[lb.nationId];
    if (!meta) continue;
    results.push({
      nationId: lb.nationId,
      nationName: meta.name,
      nationLogo: meta.logo,
      primaryColor: meta.primaryColor,
      rank: rank + 1,
      points: entry.points,
    });
  }
  return results;
}

export function formatPoints(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k pts`;
  return `${n} pts`;
}
