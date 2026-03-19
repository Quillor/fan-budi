export interface Conversation {
  id: string;
  name: string;
  username: string;
  avatar: string;
  coverGradient: string;
  bio: string;
  nation?: string;
  nationLabel?: string;
  nationLogo?: string;
  followers: number;
  posts: number;
  lastMessage: string;
  time: string;
  unread: boolean;
  online: boolean;
  isVerified: boolean;
}

export interface Message {
  id: string;
  conversationId: string;
  text: string;
  fromMe: boolean;
  time: string;
}

// ── CDN helpers (same as roster.ts) ──
const NBA = (id: string) =>
  `https://cdn.nba.com/headshots/nba/latest/1040x760/${id}.png`;
const NHL = (team: string, id: string) =>
  `https://assets.nhle.com/mugs/nhl/20242025/${team}/${id}.png`;

export const conversations: Conversation[] = [
  /* ─ Pro Athletes (verified) ─ */
  {
    id: "lebron",
    name: "LeBron James",
    username: "@kingjames",
    avatar: NBA("2544"),
    coverGradient: "from-[#552583] to-[#FDB927]",
    bio: "🏀 Lakers | 4× NBA Champion | 4× MVP | Greatest of all time? The numbers don't lie.",
    nation: "laker-nation",
    nationLabel: "Laker Nation",
    nationLogo: "/figmaAssets/laker-logo.png",
    followers: 4200000,
    posts: 312,
    lastMessage: "You coming to the game tonight? It's going to be electric 👑",
    time: "5m",
    unread: true,
    online: true,
    isVerified: true,
  },
  {
    id: "curry",
    name: "Stephen Curry",
    username: "@stephcurry30",
    avatar: NBA("201939"),
    coverGradient: "from-[#1D428A] to-[#FFC72C]",
    bio: "🏀 Warriors | 4× NBA Champion | Greatest shooter of all time. God > Basketball.",
    nation: "warrior-nation",
    nationLabel: "Warrior Nation",
    nationLogo: "/figmaAssets/warriors-logo.png",
    followers: 3800000,
    posts: 278,
    lastMessage: "Splash brothers back in business 🌊🌊",
    time: "22m",
    unread: true,
    online: false,
    isVerified: true,
  },
  {
    id: "aho",
    name: "Sebastian Aho",
    username: "@saho20",
    avatar: NHL("CAR", "8478427"),
    coverGradient: "from-[#CC0000] to-[#111111]",
    bio: "🏒 Hurricanes | Center | Finland 🇫🇮 | #20 | Let's Go Canes!",
    nation: "caniac-nation",
    nationLabel: "Caniac Nation",
    nationLogo: "/figmaAssets/hurricanes-logo.png",
    followers: 890000,
    posts: 194,
    lastMessage: "Great game last night, the fans were unreal in Raleigh 🔥",
    time: "1h",
    unread: false,
    online: true,
    isVerified: true,
  },
  {
    id: "svech",
    name: "Andrei Svechnikov",
    username: "@svech37",
    avatar: NHL("CAR", "8480830"),
    coverGradient: "from-[#CC0000] to-[#111111]",
    bio: "🏒 Hurricanes | RW | Russia 🇷🇺 | #37 | PNC Arena is home.",
    nation: "caniac-nation",
    nationLabel: "Caniac Nation",
    nationLogo: "/figmaAssets/hurricanes-logo.png",
    followers: 620000,
    posts: 143,
    lastMessage: "Nothing better than a hat trick at home 🎩🎩🎩",
    time: "3h",
    unread: false,
    online: false,
    isVerified: true,
  },

  /* ─ Regular fans ─ */
  {
    id: "1",
    name: "Jordan Matthews",
    username: "@jmatthews_fan",
    avatar: "https://i.pravatar.cc/150?img=11",
    coverGradient: "from-neutral-400 to-neutral-600",
    bio: "Canes fan since birth. PNC Arena every home game. 🏒",
    nation: "caniac-nation",
    nationLabel: "Caniac Nation",
    followers: 412,
    posts: 87,
    lastMessage: "Did you catch that last-minute goal? Absolute scenes 🔥",
    time: "2m",
    unread: true,
    online: true,
    isVerified: false,
  },
  {
    id: "2",
    name: "Caniac Nation Group",
    username: "@caniacnation",
    avatar: "https://i.pravatar.cc/150?img=33",
    coverGradient: "from-[#CC0000] to-[#111111]",
    bio: "Official fan group — Carolina Hurricanes 🌀",
    nation: "caniac-nation",
    nationLabel: "Caniac Nation",
    followers: 14800,
    posts: 1230,
    lastMessage: "Aho is on another level this season",
    time: "14m",
    unread: true,
    online: false,
    isVerified: false,
  },
  {
    id: "3",
    name: "Taylor Simms",
    username: "@tsimms_canes",
    avatar: "https://i.pravatar.cc/150?img=47",
    coverGradient: "from-neutral-500 to-neutral-700",
    bio: "Die-hard Canes fan. Follow for game-day reactions.",
    followers: 238,
    posts: 55,
    lastMessage: "You going to the game Friday?",
    time: "1h",
    unread: false,
    online: true,
    isVerified: false,
  },
  {
    id: "4",
    name: "Marcus Reid",
    username: "@marcusreid",
    avatar: "https://i.pravatar.cc/150?img=52",
    coverGradient: "from-neutral-400 to-neutral-700",
    bio: "Multi-sport fan 🏒🏀🏈",
    followers: 119,
    posts: 32,
    lastMessage: "Bro the refs were absolutely terrible",
    time: "3h",
    unread: false,
    online: false,
    isVerified: false,
  },
  {
    id: "5",
    name: "Duke BBall Fan Club",
    username: "@dukefans",
    avatar: "https://i.pravatar.cc/150?img=15",
    coverGradient: "from-[#003087] to-[#001a4d]",
    bio: "Duke Basketball fan community 🏀 Cameron Crazies",
    nation: "duke-basketball-nation",
    nationLabel: "Duke Basketball Nation",
    followers: 9200,
    posts: 445,
    lastMessage: "Boozer twins doing work out here 💪",
    time: "5h",
    unread: false,
    online: false,
    isVerified: false,
  },
];

export const messagesByConversation: Record<string, Message[]> = {
  lebron: [
    { id: "m1", conversationId: "lebron", text: "King, you settling into LA alright?", fromMe: true, time: "Yesterday, 6:30 PM" },
    { id: "m2", conversationId: "lebron", text: "LA is home man. Purple and gold is where I belong. The fans here are different 🙏", fromMe: false, time: "Yesterday, 6:45 PM" },
    { id: "m3", conversationId: "lebron", text: "The team looks great this year with Luka. You two linking up off court?", fromMe: true, time: "Yesterday, 7:00 PM" },
    { id: "m4", conversationId: "lebron", text: "Luka is special. Different type of player. Already feels like we've been playing together for years", fromMe: false, time: "Yesterday, 7:05 PM" },
    { id: "m5", conversationId: "lebron", text: "You coming to the game tonight? It's going to be electric 👑", fromMe: false, time: "9:42 AM" },
  ],
  curry: [
    { id: "m1", conversationId: "curry", text: "Steph! What's it like having Jimmy Butler on the squad?", fromMe: true, time: "Monday, 4:00 PM" },
    { id: "m2", conversationId: "curry", text: "Jimmy is elite man. His energy in practice raises everyone's level. Warriors culture + Jimmy's mentality = dangerous", fromMe: false, time: "Monday, 4:15 PM" },
    { id: "m3", conversationId: "curry", text: "Finals run incoming?", fromMe: true, time: "Monday, 4:20 PM" },
    { id: "m4", conversationId: "curry", text: "Every year starts with that mindset. Splash brothers back in business 🌊🌊", fromMe: false, time: "3h" },
  ],
  aho: [
    { id: "m1", conversationId: "aho", text: "Seb! That hat trick last night was insane 🎩", fromMe: true, time: "Yesterday, 11:00 PM" },
    { id: "m2", conversationId: "aho", text: "Thank you! The crowd was incredible tonight. Energy was through the roof", fromMe: false, time: "Yesterday, 11:05 PM" },
    { id: "m3", conversationId: "aho", text: "Ehlers has been a great addition. How's the chemistry with him?", fromMe: true, time: "Yesterday, 11:10 PM" },
    { id: "m4", conversationId: "aho", text: "Great game last night, the fans were unreal in Raleigh 🔥", fromMe: false, time: "1h" },
  ],
  svech: [
    { id: "m1", conversationId: "svech", text: "Svech, that snipe in OT was filthy 🏒", fromMe: true, time: "Tuesday, 10:00 PM" },
    { id: "m2", conversationId: "svech", text: "Had to go bar down 😄 That's the only spot", fromMe: false, time: "Tuesday, 10:05 PM" },
    { id: "m3", conversationId: "svech", text: "You think the Canes go deep in the playoffs this year?", fromMe: true, time: "Tuesday, 10:10 PM" },
    { id: "m4", conversationId: "svech", text: "Nothing better than a hat trick at home 🎩🎩🎩", fromMe: false, time: "3h" },
  ],
  "1": [
    { id: "m1", conversationId: "1", text: "Yo did you watch the Canes game last night?", fromMe: false, time: "7:42 PM" },
    { id: "m2", conversationId: "1", text: "Obviously lol. Svechnikov was insane", fromMe: true, time: "7:44 PM" },
    { id: "m3", conversationId: "1", text: "That third period comeback though 😭", fromMe: false, time: "7:45 PM" },
    { id: "m4", conversationId: "1", text: "When Aho tied it up I literally stood up off my couch", fromMe: true, time: "7:46 PM" },
    { id: "m5", conversationId: "1", text: "Did you catch that last-minute goal? Absolute scenes 🔥", fromMe: false, time: "7:50 PM" },
  ],
  "2": [
    { id: "m1", conversationId: "2", text: "What a start to the season", fromMe: false, time: "6:10 PM" },
    { id: "m2", conversationId: "2", text: "Kochetkov has been a wall", fromMe: true, time: "6:11 PM" },
    { id: "m3", conversationId: "2", text: "Ehlers was a great pickup tbh", fromMe: false, time: "6:13 PM" },
    { id: "m4", conversationId: "2", text: "Aho is on another level this season", fromMe: false, time: "6:15 PM" },
  ],
  "3": [
    { id: "m1", conversationId: "3", text: "PNC Arena this Friday, you down?", fromMe: false, time: "3:00 PM" },
    { id: "m2", conversationId: "3", text: "I wish, I have a thing that night", fromMe: true, time: "3:05 PM" },
    { id: "m3", conversationId: "3", text: "Nooo it's going to be so hype", fromMe: false, time: "3:06 PM" },
    { id: "m4", conversationId: "3", text: "You going to the game Friday?", fromMe: false, time: "3:07 PM" },
  ],
  "4": [
    { id: "m1", conversationId: "4", text: "That call in OT was criminal", fromMe: false, time: "10:55 PM" },
    { id: "m2", conversationId: "4", text: "Seriously, how do you miss that?", fromMe: true, time: "10:57 PM" },
    { id: "m3", conversationId: "4", text: "Bro the refs were absolutely terrible", fromMe: false, time: "11:00 PM" },
  ],
  "5": [
    { id: "m1", conversationId: "5", text: "Cameron Boozer went OFF tonight", fromMe: false, time: "9:30 PM" },
    { id: "m2", conversationId: "5", text: "26 and 11? As a freshman??", fromMe: true, time: "9:32 PM" },
    { id: "m3", conversationId: "5", text: "Boozer twins doing work out here 💪", fromMe: false, time: "9:34 PM" },
  ],
};

export function formatFollowers(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}
