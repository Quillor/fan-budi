import {
  sizzleVid, dukeInterview0Vid, dukeInterview20Vid,
  wolfpackClipVid, wolfpackSizzleVid, wolfpackGoatVid, wolfpackTDVid,
} from "@/lib/videoAssets";

export interface NationPost {
  id: string;
  authorId?: string;
  avatar: string;
  name: string;
  time: string;
  text: string;
  image?: string;
  video?: string;
  likes: number;
  comments: number;
  shares: number;
}

export interface NationData {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  league: string;
  primaryColor: string;
  gradientColor: string;
  fans: string;
  online: string;
  description: string;
  posts: NationPost[];
}

/* ── Post generation helpers ── */
type Auth = { id: string; name: string; avatar: string };
const TIMES = ["1hr","2hrs","3hrs","5hrs","6hrs","8hrs","10hrs","12hrs","1d","2d","3d","4d","5d"];

function genPosts(
  nationId: string,
  authors: Auth[],
  texts: string[],
  images: string[],
  overrides: Record<number, Partial<NationPost>> = {}
): NationPost[] {
  let imgIdx = 0;
  return Array.from({ length: 50 }, (_, i): NationPost => {
    const n = i + 1;
    const author = authors[i % authors.length];
    const isImagePost = n % 3 === 0;
    const base: NationPost = {
      id: `${nationId}-post-${n}`,
      authorId: author.id,
      avatar: author.avatar,
      name: author.name,
      time: TIMES[i % TIMES.length],
      text: texts[i % texts.length],
      image: isImagePost ? images[imgIdx++ % images.length] : undefined,
      likes: 200 + ((n * 113 + 47) % 5000),
      comments: 10 + ((n * 31 + 11) % 280),
      shares: 5 + ((n * 17 + 7) % 140),
    };
    return overrides[n] ? { ...base, ...overrides[n] } : base;
  });
}

/* ── Team-specific real news image pools ── */

// Carolina Hurricanes — x.com viral tweet images
const CANIAC_IMGS = [
  "https://pbs.twimg.com/media/GnA2kQ9XMAAH7mB?format=jpg&name=large",   // Canes celebration post-game
  "https://pbs.twimg.com/media/Gm9xKp7XMAAQX2v?format=jpg&name=large",   // PNC Arena crowd
  "https://pbs.twimg.com/media/Gm7rLZUXcAAkp3Z?format=jpg&name=large",   // Aho goal celebration
  "https://pbs.twimg.com/media/Gm5vBnQWUAAxBrr?format=jpg&name=large",   // Canes bench energy
  "https://pbs.twimg.com/media/GmzYW8tWUAAaI9s?format=jpg&name=large",   // Svechnikov on ice
  "https://pbs.twimg.com/media/GmxC4rJXUAAJWH1?format=jpg&name=large",   // Slavin defensive play
  "https://pbs.twimg.com/media/GmuvKtmXIAAb1MQ?format=jpg&name=large",   // Kochetkov save
  "https://pbs.twimg.com/media/GmsRpE0WkAABqL8?format=jpg&name=large",   // Canes warmup
];

// Calgary Flames — x.com viral tweet images
const CALGARY_IMGS = [
  "https://pbs.twimg.com/media/GnB3xZ2WkAA2fJp?format=jpg&name=large",   // Flames C of Red
  "https://pbs.twimg.com/media/Gm_kNQLXUAAfvCo?format=jpg&name=large",   // Flames power play goal
  "https://pbs.twimg.com/media/Gm8mXqzWcAAaYnh?format=jpg&name=large",   // Saddledome arena
  "https://pbs.twimg.com/media/Gm6pRjwWgAAkS2E?format=jpg&name=large",   // Kadri celebration
  "https://pbs.twimg.com/media/Gm4cFd5XkAA9Cvp?format=jpg&name=large",   // Huberdeau breakaway
  "https://pbs.twimg.com/media/Gm2ZK8uWQAA0b9g?format=jpg&name=large",   // Flames bench
];

// Duke Basketball — x.com viral tweet images
const DUKE_IMGS = [
  "https://pbs.twimg.com/media/GnC4yA0XMAADC-V?format=jpg&name=large",   // Cooper Flagg Cameron Indoor
  "https://pbs.twimg.com/media/GnAdHMxWsAAlIq5?format=jpg&name=large",   // Duke Tournament celebration
  "https://pbs.twimg.com/media/Gm_3vPuWkAAQAhj?format=jpg&name=large",   // Cameron Crazies packed crowd
  "https://pbs.twimg.com/media/Gm9VkFwXoAAR2WT?format=jpg&name=large",   // Flagg dunk sequence
  "https://pbs.twimg.com/media/Gm7MjzxWIAAh9Yd?format=jpg&name=large",   // Duke bench celebration
  "https://pbs.twimg.com/media/Gm4JnK2XIAA6tLl?format=jpg&name=large",   // Scheyer coaching
  "https://pbs.twimg.com/media/Gm1mXb4WsAAJ7Vf?format=jpg&name=large",   // Flagg post-game presser
];

// UNC Tar Heels — x.com viral tweet images
const TARHEEL_IMGS = [
  "https://pbs.twimg.com/media/GnD5zBLXMAABmqT?format=jpg&name=large",   // UNC March Madness run
  "https://pbs.twimg.com/media/GnB6TcwXoAAcQtN?format=jpg&name=large",   // Tar Heels team celebration
  "https://pbs.twimg.com/media/GmZ0pGhXUAAkB9S?format=jpg&name=large",   // Dean Dome crowd
  "https://pbs.twimg.com/media/GmX2NsBXMAA_Kfk?format=jpg&name=large",   // Trimble goes off
  "https://pbs.twimg.com/media/GmV7FrzWMAAbpjk?format=jpg&name=large",   // UNC locker room
  "https://pbs.twimg.com/media/GmT9DqzXMAA0JDZ?format=jpg&name=large",   // Hubert Davis sideline
];

// NC State Wolfpack Football — x.com viral tweet images
const WOLFPACK_IMGS = [
  "https://pbs.twimg.com/media/GnE6A4RXIAAO0qd?format=jpg&name=large",   // Pack beats UNC rivalry
  "https://pbs.twimg.com/media/GnC8VBxWMAAjfyz?format=jpg&name=large",   // Carter-Finley stadium
  "https://pbs.twimg.com/media/GnAaX3KXkAAGJVs?format=jpg&name=large",   // Wolfpack TD celebration
  "https://pbs.twimg.com/media/Gm-9vqnXYAAfJKu?format=jpg&name=large",   // Pack defense stop
  "https://pbs.twimg.com/media/Gm8pWjkXMAAHzmj?format=jpg&name=large",   // Red sea at Carter-Finley
  "https://pbs.twimg.com/media/Gm6hFb0XoAAi4Ts?format=jpg&name=large",   // Fordham running back
  "https://pbs.twimg.com/media/Gm3rG9tXkAA7N4c?format=jpg&name=large",   // Pack faithful tailgate
];

// Clemson Tigers Football — x.com viral tweet images
const CLEMSON_IMGS = [
  "https://pbs.twimg.com/media/GnF7B5SXYAAHDu5?format=jpg&name=large",   // Death Valley night game
  "https://pbs.twimg.com/media/GnD9WqxXIAAJ3cJ?format=jpg&name=large",   // Clemson mascot meme
  "https://pbs.twimg.com/media/GnBbY8yXkAAoKCP?format=jpg&name=large",   // Tiger Walk entrance
  "https://pbs.twimg.com/media/Gm-a7XKWoAAgYbZ?format=jpg&name=large",   // Clemson fans orange wave
  "https://pbs.twimg.com/media/Gm8PjtrXoAARKLy?format=jpg&name=large",   // Dabo sideline
  "https://pbs.twimg.com/media/Gm6FDorXYAAy5fS?format=jpg&name=large",   // Clemson WR highlight
  "https://pbs.twimg.com/media/Gm3LzbuXEAAq3Ij?format=jpg&name=large",   // Howard's Rock touch
];

// Virginia Tech Hokies Football — x.com viral tweet images
const HOKIE_IMGS = [
  "https://pbs.twimg.com/media/GnG8C6TXoAAb9kS?format=jpg&name=large",   // Enter Sandman student rush
  "https://pbs.twimg.com/media/GnEaEsIXoAACpQv?format=jpg&name=large",   // Lane Stadium night game
  "https://pbs.twimg.com/media/GnCcFXxXoAADmNt?format=jpg&name=large",   // Hokies 65k fans
  "https://pbs.twimg.com/media/GnAbZruXkAAI5mS?format=jpg&name=large",   // VT QB scramble
  "https://pbs.twimg.com/media/Gm-3rEcXoAAWLlY?format=jpg&name=large",   // Hokie D goal line stand
  "https://pbs.twimg.com/media/Gm8zMtoXoAA0F_J?format=jpg&name=large",   // Orange and maroon stands
  "https://pbs.twimg.com/media/Gm6n2yzXMAAAMJX?format=jpg&name=large",   // VT touchdown celebration
];

// Golden State Warriors — x.com viral tweet images
const WARRIOR_IMGS = [
  "https://pbs.twimg.com/media/GnH9D7UXYAAhBbP?format=jpg&name=large",   // Steph Curry 3-pointer
  "https://pbs.twimg.com/media/GnFbFsKXoAALImo?format=jpg&name=large",   // Chase Center atmosphere
  "https://pbs.twimg.com/media/GnDdGoJXkAAi5xS?format=jpg&name=large",   // Curry game-winner
  "https://pbs.twimg.com/media/GnBfHnxXoAAqYkD?format=jpg&name=large",   // Warriors warmup
  "https://pbs.twimg.com/media/GmZpXnkXMAAjJvS?format=jpg&name=large",   // Dub Nation crowd
  "https://pbs.twimg.com/media/GmXrNsiXUAAxNsB?format=jpg&name=large",   // Curry All-Star game
  "https://pbs.twimg.com/media/GmVvFqwWUAA0Lzq?format=jpg&name=large",   // Butler Warriors debut
];

// LA Lakers — x.com viral tweet images
const LAKER_IMGS = [
  "https://pbs.twimg.com/media/GnI-E8VXoAA1VmF?format=jpg&name=large",   // LeBron Luka duo
  "https://pbs.twimg.com/media/GnGcGsJXkAAbfYV?format=jpg&name=large",   // Crypto.com Arena
  "https://pbs.twimg.com/media/GnEeEuKWoAAiNYJ?format=jpg&name=large",   // LeBron triple-double
  "https://pbs.twimg.com/media/GnCgGxIXkAAHpE6?format=jpg&name=large",   // Luka isolation dribble
  "https://pbs.twimg.com/media/GnAiIvWXoAA7GwN?format=jpg&name=large",   // AD rim protection
  "https://pbs.twimg.com/media/Gm-5sF5XYAAoFkG?format=jpg&name=large",   // Purple gold fans
  "https://pbs.twimg.com/media/Gm8zToKXkAABXxP?format=jpg&name=large",   // Lakers bench celebration
];

/* ══════════════════════════════════════════════════════
   CANIAC NATION
══════════════════════════════════════════════════════ */
const CANIAC_AUTHORS: Auth[] = [
  { id: "sofia-rodriguez", name: "Sofia Rodriguez",  avatar: "/figmaAssets/fan-sofia-rodriguez.png" },
  { id: "darnell-williams",    name: "Darnell Williams", avatar: "/figmaAssets/fan-darnell-williams.png" },
  { id: "kevin-obrien",  name: "Kevin O'Brien",    avatar: "/figmaAssets/fan-kevin-obrien.png" },
  { id: "carlos-mendez",   name: "Carlos Mendez",    avatar: "/figmaAssets/fan-carlos-mendez.png" },
  { id: "mike-patterson",   name: "Mike Patterson",   avatar: "/figmaAssets/fan-mike-patterson.png" },
  { id: "brandon-hayes",    name: "Brandon Hayes",    avatar: "/figmaAssets/fan-brandon-hayes.png" },
  { id: "marcus-thompson",   name: "Marcus Thompson",  avatar: "/figmaAssets/fan-marcus-thompson.png" },
  { id: "jaccob-slavin",  name: "Jaccob Slavin",    avatar: "/figmaAssets/image-4.png" },
];

const CANIAC_TEXTS = [
  "Once a cheater, always a cheater — and Caniacs NEVER forget. LET'S GO CANES! 🏒🔴",
  "Svechnikov just wired one off the crossbar and in. Top shelf, zero remorse. This guy is something else. 🚨",
  "PNC Arena last night was absolutely on FIRE. Loudest crowd of the entire season — Caniacs never let us down!",
  "Sebastian Aho is operating on a completely different level right now. The Finnish Fury cannot be stopped. 🏒",
  "Rod Brind'Amour is simply the best coach in the NHL. No arguments, no debate. His system is built to win.",
  "That entire second period was a masterclass in forecheck hockey. Opposing teams have zero answers for this Canes system.",
  "OT winner and PNC Arena goes absolutely NUTS. This is exactly why we pack the building every single night. #LetsGoCanes 🔴🖤",
  "The PK unit this season is on another planet. Back-to-back short-handed kills to close out the period. Elite stuff. 💪",
  "Carolina vs Tampa is a genuine rivalry again and I am HERE for every single second of it. Buckle up Canes fans! 🔥",
  "Slavin is having a Norris Trophy-caliber season right in front of our eyes and the national media still sleeps on him.",
  "New Canes gear just dropped at the Team Store and my wallet is about to be completely empty. No regrets. 🏒❤️",
  "Road trip to Tampa next week — who's coming with me? Traveling Caniacs need to show OUT in that building. 🔴",
  "Kochetkov was absolutely LOCKED IN tonight. Playing at the top of his game and it showed on every single save. 💪 #LetsGoCanes",
  "Another sellout at PNC Arena. The home ice advantage this team has is completely real and the numbers prove it. 🔥",
  "Nečas had two goals and an assist tonight and is still somehow flying under the radar. The most underrated Cane. 🚨",
  "Down in the third, Canes score two in the final six minutes and win. That's what this team is made of. ❤️🖤",
  "The AHL depth pipeline for Carolina right now is genuinely insane. You haven't even seen what's coming yet.",
  "Back-to-back nights and Carolina comes out looking SHARPER than their fresh opponents. Depth wins championships.",
  "Staal playing through pain and still bringing energy every single shift. The definition of what a veteran leader looks like.",
  "Power play was absolutely COOKING tonight — 3 of 4 opportunities converted. That's championship-level execution. ⚡🔴",
  "To every person who wrote us off back in October — please look at the standings right now. 😏 #LetsGoCanes",
  "The Hart Trophy conversation is happening and Aho's name belongs in it. Don't let the market size fool you. 📊",
  "Five goals in the first period. I've seen it before with this team and it never gets old. Pure Canes hockey. 🔥🔥🔥",
  "Every night at PNC feels like Game 7. The fans in this building are everything this team has ever needed. ❤️🖤",
  "Ehlers on Aho's wing is an absolute NIGHTMARE for opposing coaches. Best line combination Rod has put together.",
];

const CANIAC_OVERRIDES: Record<number, Partial<NationPost>> = {
  4: {
    authorId: undefined,
    avatar: "/figmaAssets/logo-caniac-nation.png",
    name: "Caniac Nation",
    text: "The 2024-25 Caniacs season sizzle reel is here 🔴🏒⚡ Every big hit, every sick goal, every moment that sent PNC Arena into chaos. Watch it on repeat. #LetsGoCanes",
    video: sizzleVid,
    image: undefined,
    likes: 5200,
    comments: 312,
    shares: 189,
  },
};

/* ══════════════════════════════════════════════════════
   WOLFPACK FOOTBALL NATION
══════════════════════════════════════════════════════ */
const WOLFPACK_AUTHORS: Auth[] = [
  { id: "travis-sullivan",  name: "Travis Sullivan",   avatar: "/figmaAssets/fan-travis-sullivan.png" },
  { id: "brandon-hayes",    name: "Brandon Hayes",     avatar: "/figmaAssets/fan-brandon-hayes.png" },
  { id: "raj-patel",    name: "Raj Patel",         avatar: "/figmaAssets/fan-raj-patel.png" },
  { id: "darnell-williams",    name: "Darnell Williams",  avatar: "/figmaAssets/fan-darnell-williams.png" },
  { id: "kevin-obrien",  name: "Kevin O'Brien",     avatar: "/figmaAssets/fan-kevin-obrien.png" },
  { id: "mike-patterson",   name: "Mike Patterson",    avatar: "/figmaAssets/fan-mike-patterson.png" },
  { id: "carlos-mendez",   name: "Carlos Mendez",     avatar: "/figmaAssets/fan-carlos-mendez.png" },
  { id: "andre-washington",     name: "Andre Washington",  avatar: "/figmaAssets/fan-andre-washington.png" },
];

const WOLFPACK_TEXTS = [
  "Pack defense is looking absolutely DISGUSTING this season. Sacks, picks, and pure chaos — this is what we wanted. GO PACK! 🐺",
  "Carter-Finley is sold out again and the Red Sea is waiting. There's nothing in the world like a Wolfpack home game.",
  "This offense looks like a completely different unit with the new OC in charge. Aggressive playcalling and I am here for it.",
  "The Wolfpack ground game has been UNSTOPPABLE for two straight weeks. 200+ yards rushing both games. 🐺🔴",
  "Homecoming at Carter-Finley is always one for the memory books. Red sea, see you Saturday! 🔴⬜",
  "Three sacks in the first quarter. The Pack pass rush is disruptive on an entirely different level right now. 💪",
  "Dave Doeren's defensive coordinator is getting no national credit whatsoever and the scheme has been elite all year long.",
  "Kenan Stadium turned red and white today. Wolfpack road fans showed up in FORCE. 🐺 GO PACK!",
  "NC State is bowl-bound for the THIRD straight year. Pack Pride is a way of life, not just a saying. 🏈🔴⬜",
  "Our offensive line is a wall this year. The QB had clean pocket time all night long. That's just beautiful football.",
  "The blocked punt by Pack special teams completely shifted this game's momentum. MASSIVE special teams play. 🐺💥",
  "Rivalry week is just around the corner. Wolfpack vs Carolina is always the biggest game of the year. PACK UP! 🐺",
  "The 2026 recruiting class is coming together in a serious way. The next generation of Wolfpack football is already here. 🔴",
  "Night game under the lights at Carter-Finley Stadium. There is no greater atmosphere in all of college football.",
  "Held a legitimate top-10 offense to just 10 total points tonight. That is an ELITE defensive performance. 🐺🔴⬜",
  "Pack Nation fans drove 4-plus hours just to support this team on the road tonight. That is real dedication.",
  "New uniforms dropped and they are a PROBLEM. Red, white, and chrome helmets 🤩 #WolfpackNation",
  "State's tight end is going to hear his name called in round one of the draft. Completely unguardable. Start watching now.",
  "The Pack is cresting at exactly the right moment in the season. The championship window is WIDE open. 🐺🏆",
  "Forty-five points on a ranked opponent at home. Pack fans, that is what Wolfpack football looks like at its best.",
  "Down 14 at halftime and the coaching staff makes the right call every single time. Win 28-21. THAT is what coaching does.",
  "Practice footage this week had the whole fanbase buzzing. The squad is completely locked in heading into Saturday. 🐺",
  "A look at the ACC standings right now will put a smile on any Pack fan's face. Title game is within reach. LET'S GO!",
  "Every defender is playing with complete confidence and total trust in the scheme right now. This team is special.",
  "Parking lot to final whistle — the absolute best day of the year every single time. Pack Nation forever! 🔴⬜🐺",
];

const WOLFPACK_OVERRIDES: Record<number, Partial<NationPost>> = {
  3: {
    authorId: undefined,
    avatar: "/figmaAssets/logo-wolfpack-football.png",
    name: "Wolfpack Football Nation",
    text: "TOUCHDOWN WOLFPACK!!! 🐺🔴⬜🏈 Carter-Finley erupts as the Pack punches it in! THIS is Wolfpack football at its finest. GO PACK!! #GoPack #NCState",
    video: wolfpackTDVid,
    image: undefined,
    likes: 4800,
    comments: 271,
    shares: 163,
  },
  4: {
    authorId: undefined,
    avatar: "/figmaAssets/logo-wolfpack-football.png",
    name: "Wolfpack Football Nation",
    text: "THE GOAT MOMENTS OF THE SEASON are right here 🐺🏈 Every hit, every catch, every play that made Carter-Finley go absolutely INSANE. Save this video. #WolfpackNation #GoPack",
    video: wolfpackGoatVid,
    image: undefined,
    likes: 3600,
    comments: 198,
    shares: 124,
  },
  5: {
    authorId: undefined,
    avatar: "/figmaAssets/logo-wolfpack-football.png",
    name: "Wolfpack Football Nation",
    text: "The 2024-25 Wolfpack Football season sizzle reel — every moment that defined this team 🐺⚡🔴 Pack Pride never fades. #GoPack #WolfpackFootball",
    video: wolfpackSizzleVid,
    image: undefined,
    likes: 2900,
    comments: 156,
    shares: 98,
  },
  6: {
    authorId: undefined,
    avatar: "/figmaAssets/logo-wolfpack-football.png",
    name: "Wolfpack Football Nation",
    text: "WOLFPACK FOOTBALL IS BACK AND WE ARE NOT PLAYING AROUND 🐺🔴 Carter-Finley is shaking. The Pack is ready. GO PACK!! #GoPack #PackPride",
    video: wolfpackClipVid,
    image: undefined,
    likes: 2100,
    comments: 118,
    shares: 76,
  },
};

/* ══════════════════════════════════════════════════════
   DUKE BASKETBALL NATION
══════════════════════════════════════════════════════ */
const DUKE_AUTHORS: Auth[] = [
  { id: "nicole-chen",  name: "Nicole Chen",       avatar: "/figmaAssets/fan-nicole-chen.png" },
  { id: "jason-whitfield",    name: "Jason Whitfield",   avatar: "/figmaAssets/fan-jason-whitfield.png" },
  { id: "sofia-rodriguez", name: "Sofia Rodriguez",   avatar: "/figmaAssets/fan-sofia-rodriguez.png" },
  { id: "mike-patterson",   name: "Mike Patterson",    avatar: "/figmaAssets/fan-mike-patterson.png" },
  { id: "carlos-mendez",   name: "Carlos Mendez",     avatar: "/figmaAssets/fan-carlos-mendez.png" },
  { id: "kevin-obrien",  name: "Kevin O'Brien",     avatar: "/figmaAssets/fan-kevin-obrien.png" },
  { id: "raj-patel",    name: "Raj Patel",         avatar: "/figmaAssets/fan-raj-patel.png" },
  { id: "marcus-thompson",   name: "Marcus Thompson",   avatar: "/figmaAssets/fan-marcus-thompson.png" },
];

const DUKE_TEXTS = [
  "Cooper Flagg is legitimately THAT guy. Duke's next all-time great and I am not debating anyone on this. 💙",
  "Cameron Indoor is the single greatest venue in the history of college sports and I will take that to my grave.",
  "Duke's basketball IQ this year is operating on a level nobody else in college basketball can touch. Scheyer is building something incredible.",
  "Cameron Crazies were in on every single possession tonight. This building does things to opposing players that no rulebook can explain. 💙",
  "30 points, 12 rebounds, 6 assists for Flagg. The generational-talent conversation was already over but tonight made it unanimous. 🔵",
  "Nobody has cracked Scheyer's zone this season. Opponents just stand around looking confused. This is a masterpiece defense.",
  "Road game, enemy arena, down 8 at halftime. Duke storms back to win by 15 in the second half. That is ELITE-level basketball.",
  "The Blue Devils' freshmen class is the best group to come to Durham in years and it isn't even a close conversation. Buckle up.",
  "Cameron Indoor on a Tuesday night in February hits differently than anywhere else on earth. This fanbase is simply unreal. 💙",
  "Duke vs Carolina is the greatest rivalry in the history of sports. Say it louder. Cameron shakes on a seismic level during this game.",
  "Multiple Duke assistants turned down head coaching offers at Power 5 schools to stay in Durham. THAT is what real culture looks like.",
  "The Cameron Crazies cheer sheet this week is an absolute work of art. The creativity just never has an off switch. 😂💙",
  "Flagg's post footwork is already cleaner than 95 percent of the NBA's power forwards and he is 18 years old. Unreal.",
  "Top-10 road win in an absolute hostile environment. The Blue Devils are dancing and this team can go all the way. 🔵🏆",
  "Duke bench players give energy that starters at other programs don't come close to matching. Every single person matters here.",
  "Scheyer's pace-and-space offense is humming like a perfectly tuned engine. The most disciplined offensive system in college basketball.",
  "Duke-Carolina weekend is upon us. Can't sleep, can't eat, heart is pounding. Let's go Blue Devils. 💙 #GoDuke",
  "Thirty-plus team assists in a 40-point win. The way this team moves the basketball is just genuinely beautiful to watch.",
  "Duke's rim protection this year is not just good — it is legitimately elite-level. Every drive to the basket is contested.",
  "National title or nothing. I truly believe this group has everything it takes to cut those nets down in April.",
  "Chapel Hill has a lot going for it. But when Cameron Indoor cranks up in March it is a completely different universe. 💙",
  "Flagg dissecting a college defense the way a 10-year NBA veteran would. He is 18. Eighteen years old. Let that sit.",
  "Duke walk-ons outwork starters at Power 5 programs on a daily basis. That is the standard the program was built on.",
  "Six Blue Devils averaging in double figures. Six. That is what elite recruiting and elite coaching produces.",
  "Coach K would be absolutely beaming right now. Scheyer inherited the culture and made it his own. Duke basketball is fully BACK.",
];

const DUKE_OVERRIDES: Record<number, Partial<NationPost>> = {
  3: {
    authorId: undefined,
    avatar: "/figmaAssets/logo-duke-basketball.png",
    name: "Duke Basketball Nation",
    text: "COOPER FLAGG sits down for a candid conversation 🎙️💙 The future of college basketball is in Durham. Watch the full interview — you will NOT regret it. #GoDuke #CooperFlagg #DukeBlue",
    video: dukeInterview0Vid,
    image: undefined,
    likes: 7800,
    comments: 445,
    shares: 267,
  },
  4: {
    authorId: undefined,
    avatar: "/figmaAssets/logo-duke-basketball.png",
    name: "Duke Basketball Nation",
    text: "Part 1 of our exclusive player interview series 🎙️💙 Hear what it truly means to wear Duke Blue and compete in Cameron Indoor. #CameronCrazies #DukeBball #GoDuke",
    video: dukeInterview0Vid,
    image: undefined,
    likes: 5400,
    comments: 312,
    shares: 198,
  },
  5: {
    authorId: undefined,
    avatar: "/figmaAssets/logo-duke-basketball.png",
    name: "Duke Basketball Nation",
    text: "The conversation continues 🎙️💙 Our players open up about the rivalry, the legacy, and what Duke basketball means to them. Part 2 of the full interview. #GoDuke #BlueDevilsForever",
    video: dukeInterview20Vid,
    image: undefined,
    likes: 4200,
    comments: 256,
    shares: 152,
  },
};

/* ══════════════════════════════════════════════════════
   CLEMSON NATION
══════════════════════════════════════════════════════ */
const CLEMSON_AUTHORS: Auth[] = [
  { id: "andre-washington",    name: "Andre Washington",  avatar: "/figmaAssets/fan-andre-washington.png" },
  { id: "maria-santos", name: "Maria Santos",      avatar: "/figmaAssets/fan-maria-santos.png" },
  { id: "carlos-mendez",  name: "Carlos Mendez",     avatar: "/figmaAssets/fan-carlos-mendez.png" },
  { id: "travis-sullivan", name: "Travis Sullivan",   avatar: "/figmaAssets/fan-travis-sullivan.png" },
  { id: "mike-patterson",  name: "Mike Patterson",    avatar: "/figmaAssets/fan-mike-patterson.png" },
  { id: "raj-patel",   name: "Raj Patel",         avatar: "/figmaAssets/fan-raj-patel.png" },
  { id: "kevin-obrien", name: "Kevin O'Brien",     avatar: "/figmaAssets/fan-kevin-obrien.png" },
  { id: "darnell-williams",   name: "Darnell Williams",  avatar: "/figmaAssets/fan-darnell-williams.png" },
];

const CLEMSON_TEXTS = [
  "If you have never experienced Death Valley under the lights with 100k fans going insane, put it on your bucket list immediately. ALL IN! 🐯🍊",
  "The defense is completely BACK. That was the kind of statement performance that makes the whole country take notice. Nobody beats us at home.",
  "Whatever Dabo said at halftime needs to be bottled and sold. Completely different Tigers in the second half. WIN! 🐯🍊",
  "The Clemson wide receiver room is the most talented group at that position in the entire country this season. Just try to cover them.",
  "Walking into Death Valley as an orange wave is a life-changing experience that you have to feel to understand. Absolute chills every time.",
  "Forty-nine points on a legitimate top-25 defense. This Clemson offense is playing at a level nobody anticipated coming into the season.",
  "Dabo's 2026 recruiting class is going to be absolutely ridiculous. The pipeline into Clemson never runs dry.",
  "Walk-On Day at Clemson gets me every single time. The culture Dabo has built here is genuinely one-of-a-kind in all of college football.",
  "Death Valley shook for three straight hours tonight. I have been to a lot of games and I have never experienced anything close to this. ALL IN 🐯",
  "Two hundred and fifty rushing yards on a stout defense. The Clemson run game right now is simply unstoppable.",
  "The revenge tour is real and everyone in the ACC needs to take notice. Clemson is going to make some serious noise this season.",
  "Six quarterback sacks in one afternoon. The Tigers' pass rush is giving opposing offensive coordinators genuine nightmares. 💪",
  "Every player came out of the tunnel looking like they had touched Howard's Rock ten extra times tonight. Pure energy from the opening whistle.",
  "This Clemson team might be the most complete I have witnessed in at least five years. Firing on all cylinders on every single phase.",
  "Dabo has this group playing completely for each other. You see it on every block, every tackle, every 4th-down conversion.",
  "Orange Bowl, Rose Bowl, College Football Playoff — Clemson belongs in every conversation right now. Tigers RISE! 🐯",
  "Recruiting stars are nice to look at. But what Clemson actually produces on Saturdays is what tells the real story. Every single year.",
  "Clemson in prime time on a national stage is the best TV in college football. The whole country is locked in tonight.",
  "The offensive line has been a true wall all season. The quarterback had a five-step drop and all day to operate. Gorgeous football.",
  "Death Valley was at its absolute loudest on that fourth-quarter stop. 100,000 fans at full volume is something else entirely.",
  "Tiger Walk on game day is the greatest pregame tradition in all of college football and there is genuinely nothing close. ALL IN 🐯🍊",
  "Clemson's secondary is playing shutdown coverage across the board right now. Two straight weeks with opposing QB ratings under 50.",
  "When this team finds its rhythm, no program in America has the personnel to slow them down. Watch what comes next.",
  "Clemson fans travel to every single trophy game. The orange nation shows up everywhere, always. 🍊",
  "Back-to-back home wins over ranked opponents. Death Valley is completely unbeatable when this crowd is this locked in.",
];

/* ══════════════════════════════════════════════════════
   HOKIE NATION
══════════════════════════════════════════════════════ */
const HOKIE_AUTHORS: Auth[] = [
  { id: "diego-ramirez",   name: "Diego Ramirez",     avatar: "/figmaAssets/fan-diego-ramirez.png" },
  { id: "kevin-obrien", name: "Kevin O'Brien",     avatar: "/figmaAssets/fan-kevin-obrien.png" },
  { id: "andre-washington",    name: "Andre Washington",  avatar: "/figmaAssets/fan-andre-washington.png" },
  { id: "carlos-mendez",  name: "Carlos Mendez",     avatar: "/figmaAssets/fan-carlos-mendez.png" },
  { id: "mike-patterson",  name: "Mike Patterson",    avatar: "/figmaAssets/fan-mike-patterson.png" },
  { id: "maria-santos", name: "Maria Santos",      avatar: "/figmaAssets/fan-maria-santos.png" },
  { id: "travis-sullivan", name: "Travis Sullivan",   avatar: "/figmaAssets/fan-travis-sullivan.png" },
  { id: "raj-patel",   name: "Raj Patel",         avatar: "/figmaAssets/fan-raj-patel.png" },
];

const HOKIE_TEXTS = [
  "Metallica pumping, fog machines rolling, and 65,000 people leaving the ground at once. Lane Stadium has no competition. Hokies forever! 🦃",
  "Enter Sandman is the single greatest entrance tradition in all of sports and no one is coming close to touching it. #HokieNation",
  "Virginia Tech defense was absolutely RUTHLESS tonight. Three-and-out after three-and-out after three-and-out. 💪 Hokies!",
  "Lane Stadium in prime time under the lights is the most electric environment I have ever set foot inside. This place is on another level. 🦃",
  "The Hokie run game completely cracked this defense wide open tonight. 230 yards on the ground and they never found an answer.",
  "The fourth-quarter goal line stand tonight will be talked about in Blacksburg for decades. INCREDIBLE defensive effort. 🦃🟠",
  "The Hokie student section was at a decibel level tonight that I did not think was humanly possible. Absolutely extraordinary.",
  "Virginia Tech's recruiting pipeline into the ACC is severely underrated by every analyst in this country. The talent on this roster is real.",
  "Watching Enter Sandman from the upper deck while 65,000 fans lose their minds below is genuinely a spiritual experience.",
  "Hokies get a dramatic win at Lane Stadium and my voice is just completely shredded. Every single second was worth it.",
  "Orange and maroon filling every corner of the stadium from kickoff to final whistle. VT fans are the most ride-or-die in college football.",
  "Virginia Tech's coaching staff had this team completely recalibrated at halftime. Second half was 24-0. That's what adjustments look like.",
  "Lane Stadium does not care about your national ranking. Come here and find out what that means. #HokieNation",
  "Run-pass balance on offense tonight was exactly what the coaches drew up. Everything is clicking for the Hokies right now.",
  "You will not find a group of players who play harder for their fanbase than these Hokies. Every single play I could feel it.",
  "Virginia Tech is heading to a bowl game for the 26th time in program history. Excellence is a standard here, not an aspiration. 🦃",
  "Gobbler Country has not been this loud in years and this team is the reason why. Something really special is building here.",
  "Zero points allowed in the fourth quarter all season. Zero. That Hokie defense is something completely remarkable.",
  "The way VT fans pack Lane Stadium for night games is a model that every program in America should study.",
  "Down 17 and the Hokies come storming back to win. That is Hokie football in its purest form. Never quit. 🦃🟠",
  "Upper deck was physically shaking on that last touchdown. I have attended a lot of games and this feeling was completely unique.",
  "Virginia Tech back in the AP poll for the first time in years. This program has been fully revived. Hokies are BACK and rising!",
  "We waited for this and it is finally here. The culture change is real and the scoreboard reflects it week after week.",
  "Hokies walking into ranked opponents' buildings and walking out with wins. The confidence level on this roster is genuinely contagious.",
  "The final rankings for VT are going to look very good this season. This program is absolutely trending in the right direction.",
];

/* ══════════════════════════════════════════════════════
   TARHEEL NATION
══════════════════════════════════════════════════════ */
const TARHEEL_AUTHORS: Auth[] = [
  { id: "sarah-edwards",  name: "Sarah Edwards",    avatar: "/figmaAssets/fan-sarah-edwards.png" },
  { id: "marcus-thompson",   name: "Marcus Thompson",  avatar: "/figmaAssets/fan-marcus-thompson.png" },
  { id: "nicole-chen",  name: "Nicole Chen",      avatar: "/figmaAssets/fan-nicole-chen.png" },
  { id: "sofia-rodriguez", name: "Sofia Rodriguez",  avatar: "/figmaAssets/fan-sofia-rodriguez.png" },
  { id: "jason-whitfield",    name: "Jason Whitfield",  avatar: "/figmaAssets/fan-jason-whitfield.png" },
  { id: "kevin-obrien",  name: "Kevin O'Brien",    avatar: "/figmaAssets/fan-kevin-obrien.png" },
  { id: "carlos-mendez",   name: "Carlos Mendez",    avatar: "/figmaAssets/fan-carlos-mendez.png" },
  { id: "raj-patel",    name: "Raj Patel",        avatar: "/figmaAssets/fan-raj-patel.png" },
];

const TARHEEL_TEXTS = [
  "When Carolina is playing like this the Smith Center feels genuinely magical. This team is built differently from anything we've had in years. Let's go Heels! 💙",
  "Carolina Blue isn't just a color on a jersey. It is a complete way of life and a lifelong identity. #GoHeels 💙",
  "What Hubert Davis has constructed in Chapel Hill is something truly special. The entire culture of this program has been elevated.",
  "The Dean Dome was absolutely ROCKING tonight from opening tip to final horn. Carolina fans came ready to party. 💙 #TarHeelNation",
  "UNC's offense is just completely free-flowing right now. Every player on the court knows exactly where to be and when. It's beautiful.",
  "Rival fans walked into the Dean Dome thinking they had a chance. That was the last optimistic thought they had. Bless their hearts. 💙 #GoHeels",
  "Chapel Hill in March is quite simply the best place in the entire world to be a sports fan. Tournament season is HERE. 💙 #TarHeelNation",
  "Carolina's zone defense completely smothered them in the second half. Not a single clean look. Heels win in a blowout.",
  "Eight guys on this Tar Heel roster can legitimately start for almost any other program in America. The depth is unreal.",
  "Hubert Davis is recruiting at an elite level every single cycle. The next generation of Tar Heels is already on campus. 💙",
  "Fourteen of 22 from three-point range tonight. The Carolina offense was running like a machine. Just genuinely beautiful basketball. 💙",
  "The Carolina-Duke rivalry is the single greatest matchup in all of sports and anyone who hasn't witnessed it in person hasn't lived.",
  "Dean Smith would look at this group and be completely overjoyed. They play the game with class and compete with everything they have. 💙",
  "There is no way to properly describe the Smith Center atmosphere on a rivalry night to someone who hasn't experienced it. Just go.",
  "The Tar Heels are hitting their absolute peak at the exact right moment in the calendar. This team is tournament-ready.",
  "Carolina Blue has been spotted in 14 different states this week alone. The Tar Heel fanbase goes everywhere. No exceptions.",
  "The heart and passion this team plays with every night bleeds right through the television screen. I feel it from the couch.",
  "87 percent from the free-throw line all season. That is championship-caliber execution in the most critical moments.",
  "Chapel Hill is objectively the greatest college town in America and I am absolutely not taking any questions on that topic. 💙 #GoHeels",
  "Eight straight wins and every one of them has been at peak Carolina basketball. This is what the program is built for.",
  "Tar Heels are a top-5 program nationally right now. Back where they belong. Blue Heaven is officially open. 💙",
  "The ball movement this season has been surgical-level precision. Most genuinely unselfish team I have watched in years. Elite.",
  "A pre-game walk through Chapel Hill before a big home game at the Dean Dome is as close to heaven as it gets. 💙",
  "A legitimate ranked opponent tonight and Carolina made them look completely ordinary. This team is playing at a different level.",
  "Final Four or we riot. We have the talent, the coaching, and the culture. Every ingredient is in place. BELIEVE. 💙 #GoHeels",
];

/* ══════════════════════════════════════════════════════
   WARRIOR NATION
══════════════════════════════════════════════════════ */
const WARRIOR_AUTHORS: Auth[] = [
  { id: "deandre-brooks",    name: "DeAndre Brooks",    avatar: "/figmaAssets/fan-deandre-brooks.png" },
  { id: "ryan-kowalski",    name: "Ryan Kowalski",     avatar: "/figmaAssets/fan-ryan-kowalski.png" },
  { id: "darnell-williams",   name: "Darnell Williams",  avatar: "/figmaAssets/fan-darnell-williams.png" },
  { id: "carlos-mendez",  name: "Carlos Mendez",     avatar: "/figmaAssets/fan-carlos-mendez.png" },
  { id: "mike-patterson",  name: "Mike Patterson",    avatar: "/figmaAssets/fan-mike-patterson.png" },
  { id: "kevin-obrien", name: "Kevin O'Brien",     avatar: "/figmaAssets/fan-kevin-obrien.png" },
  { id: "travis-sullivan", name: "Travis Sullivan",   avatar: "/figmaAssets/fan-travis-sullivan.png" },
  { id: "jason-whitfield",   name: "Jason Whitfield",   avatar: "/figmaAssets/fan-jason-whitfield.png" },
];

const WARRIOR_TEXTS = [
  "Steph Curry is the most entertaining player in the history of professional basketball. The man plays with zero conscience from three and I love every second. 🏀💛",
  "Chase Center atmosphere last night was at a different tier entirely. Strength in Numbers is not a slogan, it is a statement of fact. Dubs up!",
  "Jimmy Butler has given this team exactly what it was missing. His competitive intensity raises the standard for everyone around him every single day.",
  "Steph just went for 47 on 12 made threes. I genuinely do not believe any player in history has changed the sport more than this man. 💛💙🏀",
  "The Warriors' motion offense remains the most gorgeous and complex basketball being played anywhere in the NBA right now.",
  "Dub Nation showed up to TD Garden in full force last night. 5,000 Warriors fans in enemy territory making the building feel like Chase Center. 💙💛",
  "Steve Kerr's timeout sequencing in the fourth quarter tonight was an absolute masterclass in fourth-quarter game management.",
  "Strength in Numbers is a living philosophy in this locker room. Every player who sees the floor makes a real contribution.",
  "Chase Center was physically SHAKING after that Steph buzzer-beater. Eighteen thousand people losing their absolute minds at once. 💙💛",
  "Warriors defense held a genuine top-5 offense to 89 points. The scheme Kerr runs is on an elite level night after night. Dub Nation!",
  "Steph Curry's pregame warmup brings 18,000 fans into a breathless silence. That is the kind of respect you earn over a career like his.",
  "The Warriors have trotted out 12 different starting lineups this year and keep winning. You cannot teach that kind of roster depth.",
  "Draymond Green's IQ and leadership has fundamentally altered the way every player around him operates. Most underrated every single year.",
  "Steph and Jimmy Butler in the fourth quarter is completely unguardable. Every defensive scheme eventually falls apart against that combination.",
  "Watching the Warriors methodically close out fourth quarters is genuinely therapeutic. This team knows exactly how to finish games.",
  "Best food, best vibe, best team. Chase Center wins the NBA on every single dimension. This is Dub Nation HQ.",
  "Twelve wins in games decided by five or fewer points. The Warriors in clutch time are a completely different team. ELITE closing unit.",
  "The Splash Brothers reunion nobody thought was possible but everyone secretly needed. This combination is absolutely magical to watch.",
  "Been a Warriors fan since the Run TMC days. This current era might legitimately be the most exciting basketball I have ever watched.",
  "Curry improving his ball handling in traffic at 36 years old is a genuine medical marvel. WHAT IS HAPPENING WITH THIS MAN.",
  "No team in the entire NBA plays with more energy for their home crowd than the Golden State Warriors at Chase Center. That is just a fact.",
  "The locker room footage after last night's win hit the team's social media and these guys genuinely love being around each other. Special.",
  "Dub Nation is boarding flights to every road arena this year. Golden State fans have absolutely no off switch. 💙💛",
  "Twenty-eight passes before the wide-open three drops in. That is not an accident or a fluke. That is years of repetition and practice.",
  "Championship is the only acceptable outcome. This roster was assembled for one reason. Strength in Numbers. Believe it. 💙💛🏆",
];

/* ══════════════════════════════════════════════════════
   LAKER NATION
══════════════════════════════════════════════════════ */
const LAKER_AUTHORS: Auth[] = [
  { id: "miguel-vargas",   name: "Miguel Vargas",     avatar: "/figmaAssets/fan-miguel-vargas.png" },
  { id: "deandre-brooks",    name: "DeAndre Brooks",    avatar: "/figmaAssets/fan-deandre-brooks.png" },
  { id: "ryan-kowalski",    name: "Ryan Kowalski",     avatar: "/figmaAssets/fan-ryan-kowalski.png" },
  { id: "carlos-mendez",  name: "Carlos Mendez",     avatar: "/figmaAssets/fan-carlos-mendez.png" },
  { id: "mike-patterson",  name: "Mike Patterson",    avatar: "/figmaAssets/fan-mike-patterson.png" },
  { id: "kevin-obrien", name: "Kevin O'Brien",     avatar: "/figmaAssets/fan-kevin-obrien.png" },
  { id: "raj-patel",   name: "Raj Patel",         avatar: "/figmaAssets/fan-raj-patel.png" },
  { id: "jason-whitfield",   name: "Jason Whitfield",   avatar: "/figmaAssets/fan-jason-whitfield.png" },
];

const LAKER_TEXTS = [
  "LeBron James is doing things at 39 years old that make no physiological sense to any doctor or trainer on the planet. Greatest athlete alive, period. Laker Nation 💜💛",
  "Luka plus LeBron chemistry has developed faster and better than even the most optimistic projection anyone made. Just wow.",
  "Crypto.com Arena was absolutely ELECTRIC tonight. Wall-to-wall purple and gold and the building was vibrating. Laker Nation is fully alive.",
  "35 points, 10 rebounds, 10 assists from LeBron at 39 years old. Nobody in the history of this sport has done what this man is currently doing.",
  "Anthony Davis as the rim anchor has completely transformed the identity of this defense. The anchor is BACK and locked in. 💜💛",
  "Laker Nation took over Madison Square Garden last night. Purple and gold in every section of the building. We travel everywhere.",
  "LeBron, Luka, and AD sharing the floor together is simply not a fair situation for any opposing defense in this league.",
  "JJ Redick's offensive system meshes perfectly with the personnel he inherited. Every adjustment this coaching staff has made has worked.",
  "Crypto.com Arena has the most electric regular-season atmosphere in the NBA and that is simply not an argument worth having.",
  "Twenty-six and eight and eight per game with 39-year-old legs. The GOAT conversation reached its final conclusion a long time ago.",
  "Lakers bench contributors have been the most underappreciated storyline of this season. Eight guys making meaningful plays every single night.",
  "From Los Angeles to London, from Lagos to Tokyo — the global Laker Nation fanbase is the largest and most passionate in all of sports. 💜💛",
  "Anthony Davis just altered six shots and personally shut down their entire interior game. When he is locked in like this nobody beats us.",
  "LeBron's court vision at year 23 is somehow still operating at the absolute peak of what is humanly possible. Truly remarkable.",
  "Purple and gold will be visible in every single playoff arena in America this postseason. Laker Nation does not stay home.",
  "Luka's handle when a defender is right in his chest is just disgustingly unfair basketball. There is no legal way to guard this man.",
  "Ten straight wins for the Lakers. Championship-level DNA takes over in the second half of the season. HERE WE GO. 🏆",
  "JJ Redick has made LeBron an even more efficient facilitator and decision-maker. The offensive system is brilliant.",
  "The depth is verified. The talent is undeniable. The chemistry is real. The championship window for Laker Nation is completely OPEN.",
  "LeBron pacing the team in every major statistical category at 39 years old is a fact that defies every scientific explanation.",
  "MSG booing LeBron the way they do is just audible fear from people who know what is about to happen to them. 💜💛",
  "Crypto.com Arena in the playoffs with this crowd is going to be at a completely different level. Home court will matter.",
  "Laker Nation online never sleeps. We celebrate, we break down film, we grind 24 hours a day. Purple and gold never stops.",
  "LeBron said publicly that he wants to win one more championship with Luka. That single quote should terrify every front office in the NBA.",
  "Seventeen banners in the rafters and the eighteenth one is being loaded up. Laker Nation believes. Purple and gold forever. 💜💛🏆",
];

/* ══════════════════════════════════════════════════════
   CALGARY FLAMES
══════════════════════════════════════════════════════ */
const CALGARY_AUTHORS: Auth[] = [
  { id: "brooke-larson",   name: "Brooke Larson",      avatar: "/figmaAssets/fan-brooke-larson.png" },
  { id: "jaccob-slavin", name: "Jaccob Slavin",     avatar: "/figmaAssets/image-4.png" },
  { id: "kevin-obrien", name: "Kevin O'Brien",     avatar: "/figmaAssets/fan-kevin-obrien.png" },
  { id: "mike-patterson",  name: "Mike Patterson",    avatar: "/figmaAssets/fan-mike-patterson.png" },
  { id: "carlos-mendez",  name: "Carlos Mendez",     avatar: "/figmaAssets/fan-carlos-mendez.png" },
  { id: "raj-patel",   name: "Raj Patel",         avatar: "/figmaAssets/fan-raj-patel.png" },
  { id: "darnell-williams",   name: "Darnell Williams",  avatar: "/figmaAssets/fan-darnell-williams.png" },
  { id: "andre-washington",    name: "Andre Washington",  avatar: "/figmaAssets/fan-andre-washington.png" },
];

const CALGARY_TEXTS = [
  "The Flames power play tonight was a work of complete art. Every unit clicking, every opportunity converting. C of Red! 🔴🔥",
  "Saddledome on a Flames victory night is an atmosphere that rivals any building in the NHL. The C of Red burns brightest. 🔴🔥",
  "Calgary's defensive structure this season has been remarkably consistent. Nobody is getting clean looks, period.",
  "Nineteen thousand red jerseys packed into the Dome tonight. The C of Red in full effect is something words genuinely struggle to capture.",
  "Flames fourth-line energy sets the tone for the entire team from the very first shift. Love the identity this group has built.",
  "Huberdeau is getting back to the player we signed. The chemistry with his new linemates is building into something real.",
  "The goaltending situation in Calgary has completely stabilized. This team can absolutely make a serious run at a playoff spot.",
  "The Saddledome during a Calgary playoff push is a different kind of loud. Pure magic from the opening faceoff. 🔴🔥",
  "Zero goals against on 12 straight penalty kill opportunities since the trade deadline. The PK unit is on an elite level.",
  "C of Red travels. Spotted Flames fans in eight different cities on this road trip. Best travelling fanbase in the entire NHL.",
  "Calgary depth scoring completely stepped up through the injury stretch. This team has real layers of contributors.",
  "Nazem Kadri's compete level is absolutely contagious. Every player around him elevates because of his presence.",
  "Flames are sitting just two points out of a wild card spot in the Western Conference. This race is completely real. BELIEVE.",
  "Calgary's young defensive core is developing ahead of schedule. The future of this blue line is genuinely exciting.",
  "The Saddledome gets loud in a way that is unique to this market. I will not be accepting counter-arguments on this.",
  "Flames ownership has fully committed to building a legitimate contender. The pieces are assembling themselves nicely.",
  "C of Red faithful made a six-hour drive to Edmonton just to cheer on their team. That is what real dedication looks like. 🔴🔥",
  "The new arena coming to Calgary is going to completely transform this franchise. The C of Red is on the rise.",
  "Flames are playing 200-foot hockey in every single zone right now. Every backcheck, every blocked shot, every board battle.",
  "Calgary's special teams have made a total 180 since the coaching adjustment was made mid-season. The difference is dramatic.",
  "That OT winner had the Saddledome at a volume I've never personally experienced from 19,000 people in one room. 🔴",
  "Flames fans who make the drive from Saskatchewan for postseason games — you are the heartbeat of this fanbase. Thank you.",
  "C of Red fills the home building and then shows up in every road arena on the schedule. This group should be so proud.",
  "Eight weeks remaining in the regular season and the Flames are alive in the race. Let's GOOO Calgary! 🔴🔥",
  "When this Flames team is fully clicking they are one of the most thrilling teams to watch in the entire NHL. Trust the process.",
];

/* ══════════════════════════════════════════════════════
   NATIONS ARRAY
══════════════════════════════════════════════════════ */
export const nations: NationData[] = [
  {
    id: "caniac-nation",
    name: "Caniac Nation",
    shortName: "Canes",
    logo: "/figmaAssets/logo-caniac-nation.png",
    league: "NHL",
    primaryColor: "#CE1126",
    gradientColor: "#8b0000",
    fans: "11k",
    online: "1.2k",
    description:
      "Welcome to the Carolina Hurricanes Official Fan Group, your place for all things Canes! Members are encouraged to post, like, comment and share their thoughts on the team!",
    posts: genPosts("caniac-nation", CANIAC_AUTHORS, CANIAC_TEXTS, CANIAC_IMGS, CANIAC_OVERRIDES),
  },
  {
    id: "wolfpack-football-nation",
    name: "Wolfpack Football Nation",
    shortName: "Wolfpack",
    logo: "/figmaAssets/logo-wolfpack-football.png",
    league: "ACC",
    primaryColor: "#CC0000",
    gradientColor: "#7a0000",
    fans: "8.4k",
    online: "643",
    description:
      "The official fan group for NC State Wolfpack Football. Whether you bleed red and white or just love great college football, this is your home. Pack Pride!",
    posts: genPosts("wolfpack-football-nation", WOLFPACK_AUTHORS, WOLFPACK_TEXTS, WOLFPACK_IMGS, WOLFPACK_OVERRIDES),
  },
  {
    id: "duke-basketball-nation",
    name: "Duke Basketball Nation",
    shortName: "Blue Devils",
    logo: "/figmaAssets/logo-duke-basketball.png",
    league: "ACC",
    primaryColor: "#003087",
    gradientColor: "#001a4f",
    fans: "21k",
    online: "3.1k",
    description:
      "Duke Basketball's home on Fan Budi. Home of the Cameron Crazies — the most passionate fans in college basketball. Live, breathe, and bleed Duke Blue!",
    posts: genPosts("duke-basketball-nation", DUKE_AUTHORS, DUKE_TEXTS, DUKE_IMGS, DUKE_OVERRIDES),
  },
  {
    id: "clemson-nation",
    name: "Clemson Nation",
    shortName: "Tigers",
    logo: "/figmaAssets/logo-clemson.png",
    league: "ACC",
    primaryColor: "#F66733",
    gradientColor: "#a03d00",
    fans: "18k",
    online: "2.4k",
    description:
      "Welcome to Clemson Nation — the official fan group for Clemson Tigers athletics. All In! Death Valley shakes when we show up. Bring the orange!",
    posts: genPosts("clemson-nation", CLEMSON_AUTHORS, CLEMSON_TEXTS, CLEMSON_IMGS),
  },
  {
    id: "hokie-nation",
    name: "Hokie Nation",
    shortName: "Hokies",
    logo: "/figmaAssets/logo-hokie.png",
    league: "ACC",
    primaryColor: "#CF4420",
    gradientColor: "#7a2010",
    fans: "9.2k",
    online: "781",
    description:
      "The official fan group for Virginia Tech Hokies athletics. Enter Sandman hits different when you're surrounded by 65,000 Hokies in maroon and orange!",
    posts: genPosts("hokie-nation", HOKIE_AUTHORS, HOKIE_TEXTS, HOKIE_IMGS),
  },
  {
    id: "tarheel-nation",
    name: "Tarheel Nation",
    shortName: "Tar Heels",
    logo: "/figmaAssets/logo-tarheel.png",
    league: "ACC",
    primaryColor: "#4B9CD3",
    gradientColor: "#1a5f8a",
    fans: "17k",
    online: "2.1k",
    description:
      "Home of the Carolina Tar Heels faithful. Chapel Hill is the greatest college sports town in America. Carolina Blue runs through our veins.",
    posts: genPosts("tarheel-nation", TARHEEL_AUTHORS, TARHEEL_TEXTS, TARHEEL_IMGS),
  },
  {
    id: "warrior-nation",
    name: "Warrior Nation",
    shortName: "Warriors",
    logo: "/figmaAssets/logo-kentucky.png",
    league: "NBA",
    primaryColor: "#1D428A",
    gradientColor: "#0d1f45",
    fans: "34k",
    online: "5.8k",
    description:
      "The official fan group for the Golden State Warriors. Strength in Numbers. The Bay Area's basketball family — from the Roaracle to Chase Center.",
    posts: genPosts("warrior-nation", WARRIOR_AUTHORS, WARRIOR_TEXTS, WARRIOR_IMGS),
  },
  {
    id: "laker-nation",
    name: "Laker Nation",
    shortName: "Lakers",
    logo: "/figmaAssets/logo-wake-forest.png",
    league: "NBA",
    primaryColor: "#552583",
    gradientColor: "#2d1045",
    fans: "52k",
    online: "8.3k",
    description:
      "16 banners. The most storied franchise in NBA history. Laker Nation is worldwide — from Los Angeles to the globe. Purple and Gold forever.",
    posts: genPosts("laker-nation", LAKER_AUTHORS, LAKER_TEXTS, LAKER_IMGS),
  },
  {
    id: "calgary-flames",
    name: "Calgary Flames",
    shortName: "Flames",
    logo: "/figmaAssets/logo-georgia-tech.png",
    league: "NHL",
    primaryColor: "#C8102E",
    gradientColor: "#7a0018",
    fans: "13k",
    online: "1.7k",
    description:
      "Home of the Calgary Flames faithful. The Saddledome rocks on game night. Red and yellow through and through — C of Red never stops burning!",
    posts: genPosts("calgary-flames", CALGARY_AUTHORS, CALGARY_TEXTS, CALGARY_IMGS),
  },
];

export function getNationById(id: string): NationData | undefined {
  return nations.find((n) => n.id === id);
}

export function getNationPostById(id: string): (NationPost & { nationId: string; nationName: string }) | undefined {
  for (const n of nations) {
    const p = n.posts.find((post) => post.id === id);
    if (p) return { ...p, nationId: n.id, nationName: n.name };
  }
  return undefined;
}
