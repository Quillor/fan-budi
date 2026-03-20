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
  "brandon-hayes":    { name: "Brandon Hayes",     avatar: "/figmaAssets/fan-brandon-hayes.png" },
  "sofia-rodriguez": { name: "Sofia Rodriguez",   avatar: "/figmaAssets/fan-sofia-rodriguez.png" },
  "marcus-thompson":   { name: "Marcus Thompson",   avatar: "/figmaAssets/fan-marcus-thompson.png" },
  "darnell-williams":    { name: "Darnell Williams",  avatar: "/figmaAssets/fan-darnell-williams.png" },
  "jaccob-slavin":  { name: "Jaccob Slavin",     avatar: "/figmaAssets/image-4.png" },
  "kevin-obrien":  { name: "Kevin O'Brien",     avatar: "/figmaAssets/fan-kevin-obrien.png" },
  "mike-patterson":   { name: "Mike Patterson",    avatar: "/figmaAssets/fan-mike-patterson.png" },
  "carlos-mendez":   { name: "Carlos Mendez",     avatar: "/figmaAssets/fan-carlos-mendez.png" },
  "deandre-brooks":     { name: "DeAndre Brooks",    avatar: "/figmaAssets/fan-deandre-brooks.png" },
  "travis-sullivan":  { name: "Travis Sullivan",   avatar: "/figmaAssets/fan-travis-sullivan.png" },
  "nicole-chen":  { name: "Nicole Chen",       avatar: "/figmaAssets/fan-nicole-chen.png" },
  "jason-whitfield":    { name: "Jason Whitfield",   avatar: "/figmaAssets/fan-jason-whitfield.png" },
  "raj-patel":    { name: "Raj Patel",         avatar: "/figmaAssets/fan-raj-patel.png" },
  "andre-washington":     { name: "Andre Washington",  avatar: "/figmaAssets/fan-andre-washington.png" },
  "maria-santos":  { name: "Maria Santos",      avatar: "/figmaAssets/fan-maria-santos.png" },
  "diego-ramirez":    { name: "Diego Ramirez",     avatar: "/figmaAssets/fan-diego-ramirez.png" },
  "sarah-edwards":  { name: "Sarah Edwards",     avatar: "/figmaAssets/fan-sarah-edwards.png" },
  "ryan-kowalski":     { name: "Ryan Kowalski",     avatar: "/figmaAssets/fan-ryan-kowalski.png" },
  "miguel-vargas":    { name: "Miguel Vargas",     avatar: "/figmaAssets/fan-miguel-vargas.png" },
  "brooke-larson":    { name: "Brooke Larson",      avatar: "/figmaAssets/fan-brooke-larson.png" },
};

function u(userId: string, points: number, badges: LeaderboardBadge[]): LeaderboardEntry {
  return { userId, ...USERS[userId], points, badges };
}

export const leaderboards: NationLeaderboard[] = [
  {
    nationId: "caniac-nation",
    entries: [
      u("brandon-hayes",    3200, [{ icon: "trophy", label: "MVP" },       { icon: "fire",    label: "Hot Streak" }]),
      u("sofia-rodriguez", 2950, [{ icon: "comment", label: "Top Voice" }, { icon: "star",    label: "Fan of the Month" }]),
      u("jaccob-slavin",  2810, [{ icon: "bolt",    label: "Game Expert"},{ icon: "trophy",  label: "Top Predictor" }]),
      u("marcus-thompson",   2490, [{ icon: "star",    label: "Loyal Fan" }]),
      u("darnell-williams",    2210, [{ icon: "comment", label: "Top Commenter" }]),
      u("kevin-obrien",  1980, [{ icon: "fire",    label: "Hot Streak" }]),
      u("mike-patterson",   1740, [{ icon: "star",    label: "Fan of the Month" }]),
      u("carlos-mendez",   1510, [{ icon: "comment", label: "Top Voice" }]),
      u("deandre-brooks",     1290, []),
      u("raj-patel",    1050, []),
    ],
  },
  {
    nationId: "wolfpack-football-nation",
    entries: [
      u("travis-sullivan",  4100, [{ icon: "trophy", label: "MVP" },        { icon: "star",    label: "Fan of the Month" }]),
      u("brandon-hayes",    3650, [{ icon: "fire",   label: "Hot Streak" }, { icon: "bolt",    label: "Game Expert" }]),
      u("raj-patel",    3280, [{ icon: "comment", label: "Top Voice" }]),
      u("darnell-williams",    2940, [{ icon: "trophy", label: "Top Predictor" }]),
      u("kevin-obrien",  2610, [{ icon: "star",   label: "Loyal Fan" }]),
      u("mike-patterson",   2380, [{ icon: "fire",   label: "Hot Streak" }]),
      u("carlos-mendez",   2070, [{ icon: "comment", label: "Top Commenter" }]),
      u("andre-washington",     1820, [{ icon: "star",   label: "Fan of the Month" }]),
      u("maria-santos",  1540, []),
      u("diego-ramirez",    1230, []),
    ],
  },
  {
    nationId: "duke-basketball-nation",
    entries: [
      u("nicole-chen",  5200, [{ icon: "trophy", label: "MVP" },       { icon: "star",   label: "Fan of the Month" }]),
      u("jason-whitfield",    4780, [{ icon: "comment", label: "Top Voice"}, { icon: "bolt",   label: "Game Expert" }]),
      u("sofia-rodriguez", 4310, [{ icon: "fire",   label: "Hot Streak"}, { icon: "trophy", label: "Top Predictor" }]),
      u("mike-patterson",   3890, [{ icon: "star",   label: "Loyal Fan" }]),
      u("carlos-mendez",   3540, [{ icon: "comment", label: "Top Commenter" }]),
      u("kevin-obrien",  3210, [{ icon: "fire",   label: "Hot Streak" }]),
      u("raj-patel",    2870, [{ icon: "star",   label: "Fan of the Month" }]),
      u("marcus-thompson",   2530, []),
      u("darnell-williams",    2190, []),
      u("travis-sullivan",  1840, []),
    ],
  },
  {
    nationId: "clemson-nation",
    entries: [
      u("andre-washington",     3800, [{ icon: "trophy", label: "MVP" },       { icon: "fire",   label: "Hot Streak" }]),
      u("maria-santos",  3420, [{ icon: "star",   label: "Fan of the Month" }, { icon: "comment", label: "Top Voice" }]),
      u("carlos-mendez",   3060, [{ icon: "bolt",   label: "Game Expert" }]),
      u("travis-sullivan",  2730, [{ icon: "comment", label: "Top Commenter" }]),
      u("mike-patterson",   2440, [{ icon: "star",   label: "Loyal Fan" }]),
      u("raj-patel",    2180, [{ icon: "fire",   label: "Hot Streak" }]),
      u("kevin-obrien",  1920, []),
      u("darnell-williams",    1670, []),
      u("jason-whitfield",    1380, []),
      u("brandon-hayes",    1090, []),
    ],
  },
  {
    nationId: "hokie-nation",
    entries: [
      u("diego-ramirez",    2900, [{ icon: "trophy", label: "MVP" },       { icon: "star",   label: "Fan of the Month" }]),
      u("kevin-obrien",  2610, [{ icon: "comment", label: "Top Voice"}, { icon: "bolt",   label: "Game Expert" }]),
      u("andre-washington",     2340, [{ icon: "fire",   label: "Hot Streak" }]),
      u("carlos-mendez",   2080, [{ icon: "star",   label: "Loyal Fan" }]),
      u("mike-patterson",   1830, [{ icon: "comment", label: "Top Commenter" }]),
      u("maria-santos",  1590, [{ icon: "fire",   label: "Hot Streak" }]),
      u("travis-sullivan",  1380, []),
      u("jason-whitfield",    1170, []),
      u("raj-patel",    980,  []),
      u("darnell-williams",    790,  []),
    ],
  },
  {
    nationId: "tarheel-nation",
    entries: [
      u("sarah-edwards",  4600, [{ icon: "trophy", label: "MVP" },        { icon: "star",   label: "Fan of the Month" }]),
      u("marcus-thompson",   4250, [{ icon: "fire",   label: "Hot Streak" }, { icon: "comment", label: "Top Voice" }]),
      u("nicole-chen",  3890, [{ icon: "bolt",   label: "Game Expert" }]),
      u("sofia-rodriguez", 3510, [{ icon: "star",   label: "Loyal Fan" }]),
      u("jason-whitfield",    3160, [{ icon: "comment", label: "Top Commenter" }]),
      u("kevin-obrien",  2820, [{ icon: "fire",   label: "Hot Streak" }]),
      u("carlos-mendez",   2470, [{ icon: "star",   label: "Fan of the Month" }]),
      u("raj-patel",    2130, []),
      u("mike-patterson",   1790, []),
      u("travis-sullivan",  1420, []),
    ],
  },
  {
    nationId: "warrior-nation",
    entries: [
      u("deandre-brooks",     6100, [{ icon: "trophy", label: "MVP" },        { icon: "fire",   label: "Hot Streak" }]),
      u("ryan-kowalski",     5640, [{ icon: "star",   label: "Fan of the Month" }, { icon: "bolt",   label: "Game Expert" }]),
      u("darnell-williams",    5090, [{ icon: "comment", label: "Top Voice" }, { icon: "trophy", label: "Top Predictor" }]),
      u("carlos-mendez",   4550, [{ icon: "star",   label: "Loyal Fan" }]),
      u("mike-patterson",   3980, [{ icon: "comment", label: "Top Commenter" }]),
      u("kevin-obrien",  3410, [{ icon: "fire",   label: "Hot Streak" }]),
      u("travis-sullivan",  2860, [{ icon: "star",   label: "Fan of the Month" }]),
      u("jason-whitfield",    2320, []),
      u("raj-patel",    1790, []),
      u("andre-washington",     1230, []),
    ],
  },
  {
    nationId: "laker-nation",
    entries: [
      u("miguel-vargas",    7200, [{ icon: "trophy", label: "MVP" },        { icon: "star",   label: "Fan of the Month" }]),
      u("deandre-brooks",     6780, [{ icon: "fire",   label: "Hot Streak" }, { icon: "comment", label: "Top Voice" }]),
      u("ryan-kowalski",     6110, [{ icon: "bolt",   label: "Game Expert" }]),
      u("carlos-mendez",   5430, [{ icon: "star",   label: "Loyal Fan" }]),
      u("mike-patterson",   4750, [{ icon: "comment", label: "Top Commenter" }]),
      u("kevin-obrien",  4020, [{ icon: "fire",   label: "Hot Streak" }]),
      u("jason-whitfield",    3340, [{ icon: "star",   label: "Fan of the Month" }]),
      u("raj-patel",    2680, []),
      u("darnell-williams",    1990, []),
      u("travis-sullivan",  1320, []),
    ],
  },
  {
    nationId: "calgary-flames",
    entries: [
      u("brooke-larson",    2800, [{ icon: "trophy", label: "MVP" },        { icon: "fire",   label: "Hot Streak" }]),
      u("jaccob-slavin",  2490, [{ icon: "star",   label: "Loyal Fan" },  { icon: "bolt",   label: "Game Expert" }]),
      u("kevin-obrien",  2200, [{ icon: "comment", label: "Top Voice" }]),
      u("mike-patterson",   1940, [{ icon: "star",   label: "Fan of the Month" }]),
      u("carlos-mendez",   1680, [{ icon: "fire",   label: "Hot Streak" }]),
      u("raj-patel",    1430, [{ icon: "comment", label: "Top Commenter" }]),
      u("darnell-williams",    1200, []),
      u("andre-washington",     990,  []),
      u("travis-sullivan",  780,  []),
      u("jason-whitfield",    570,  []),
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
    "wolfpack-football-nation":{ name: "Wolfpack Football Nation", logo: "/figmaAssets/logo-wolfpack-football.png", primaryColor: "#CC0000" },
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
