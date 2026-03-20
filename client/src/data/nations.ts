import sizzleVid from "@assets/sizzle_1773964953089.mp4";
import dukeInterview0Vid from "@assets/Duke-Interview-0-20_1773965824899.mov";
import dukeInterview20Vid from "@assets/Duke-Interview-20-100_1773965824899.mov";
import dukeInterviewFullVid from "@assets/Duke-Interview_1773965824899.mov";
import wolfpackClipVid from "@assets/Video-0-20_1773965867918.mov";
import wolfpackSizzleVid from "@assets/sizzle_1773965885290.mov";
import wolfpackGoatVid from "@assets/the_goat_1773965885290.mov";
import wolfpackTDVid from "@assets/Wolfpack-touchdown_1773965885290.mp4";

export interface NationPost {
  id: string;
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
    posts: [
      {
        id: "1",
        avatar: "/figmaAssets/image-7.png",
        name: "Isabella Davis",
        time: "9hrs",
        text: "CHEATERS NEVER WIN! Let's go Canes! 🏒🔴",
        likes: 1200,
        comments: 85,
        shares: 57,
      },
      {
        id: "2",
        avatar: "/figmaAssets/image-3.png",
        name: "Ryan Walker",
        time: "12hrs",
        text: "Andrei Svechnikov with another absolute sniper tonight. This guy is special. 🚨",
        likes: 843,
        comments: 47,
        shares: 23,
      },
      {
        id: "3",
        avatar: "/figmaAssets/image-5.png",
        name: "Samuel Parker",
        time: "1d",
        text: "PNC Arena was ELECTRIC last night. Best crowd of the season by far. Canes fans never disappoint!",
        likes: 2100,
        comments: 134,
        shares: 88,
      },
      {
        id: "4",
        avatar: "/figmaAssets/logo-caniac-nation.png",
        name: "Caniac Nation",
        time: "2hrs",
        text: "The 2024-25 Caniacs season sizzle reel is here 🔴🏒⚡ Every big hit, every sick goal, every moment that sent PNC Arena into chaos. Watch it on repeat. #LetsGoCanes",
        video: sizzleVid,
        likes: 5200,
        comments: 312,
        shares: 189,
      },
    ],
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
    posts: [
      {
        id: "1",
        avatar: "/figmaAssets/image-3.png",
        name: "Jake Morrison",
        time: "2hrs",
        text: "Pack defense is looking NASTY this season. Sacks, picks, and chaos — exactly what we need. GO PACK! 🐺",
        likes: 567,
        comments: 43,
        shares: 21,
      },
      {
        id: "2",
        avatar: "/figmaAssets/image-5.png",
        name: "Megan Clark",
        time: "6hrs",
        text: "Carter-Finley Stadium sold out again. Nothing like a Wolfpack home game in October. Red sea!",
        likes: 1100,
        comments: 67,
        shares: 34,
      },
      {
        id: "3",
        avatar: "/figmaAssets/logo-wolfpack-football.png",
        name: "Wolfpack Football Nation",
        time: "1hr",
        text: "TOUCHDOWN WOLFPACK!!! 🐺🔴⬜🏈 Carter-Finley erupts as the Pack punches it in! THIS is Wolfpack football at its finest. GO PACK!! #GoPack #NCState",
        video: wolfpackTDVid,
        likes: 4800,
        comments: 271,
        shares: 163,
      },
      {
        id: "4",
        avatar: "/figmaAssets/logo-wolfpack-football.png",
        name: "Wolfpack Football Nation",
        time: "3hrs",
        text: "THE GOAT MOMENTS OF THE SEASON are right here 🐺🏈 Every hit, every catch, every play that made Carter-Finley go absolutely INSANE. Save this video. #WolfpackNation #GoPack",
        video: wolfpackGoatVid,
        likes: 3600,
        comments: 198,
        shares: 124,
      },
      {
        id: "5",
        avatar: "/figmaAssets/logo-wolfpack-football.png",
        name: "Wolfpack Football Nation",
        time: "5hrs",
        text: "The 2024-25 Wolfpack Football season sizzle reel — every moment that defined this team 🐺⚡🔴 Pack Pride never fades. #GoPack #WolfpackFootball",
        video: wolfpackSizzleVid,
        likes: 2900,
        comments: 156,
        shares: 98,
      },
      {
        id: "6",
        avatar: "/figmaAssets/logo-wolfpack-football.png",
        name: "Wolfpack Football Nation",
        time: "8hrs",
        text: "WOLFPACK FOOTBALL IS BACK AND WE ARE NOT PLAYING AROUND 🐺🔴 Carter-Finley is shaking. The Pack is ready. GO PACK!! #GoPack #PackPride",
        video: wolfpackClipVid,
        likes: 2100,
        comments: 118,
        shares: 76,
      },
    ],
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
    posts: [
      {
        id: "1",
        avatar: "/figmaAssets/image-7.png",
        name: "Ashley Brooks",
        time: "1hr",
        text: "Cooper Flagg is REALLY that guy. The next great Duke player. I'm not arguing with anyone about this. 💙",
        likes: 3400,
        comments: 218,
        shares: 145,
      },
      {
        id: "2",
        avatar: "/figmaAssets/image-3.png",
        name: "Tyler James",
        time: "5hrs",
        text: "Cameron Indoor is the greatest venue in all of college sports and I will die on this hill.",
        likes: 2700,
        comments: 182,
        shares: 97,
      },
      {
        id: "3",
        avatar: "/figmaAssets/logo-duke-basketball.png",
        name: "Duke Basketball Nation",
        time: "30m",
        text: "COOPER FLAGG sits down for a candid conversation 🎙️💙 The future of college basketball is in Durham. Watch the full interview — you will NOT regret it. #GoDuke #CooperFlagg #DukeBlue",
        video: dukeInterviewFullVid,
        likes: 7800,
        comments: 445,
        shares: 267,
      },
      {
        id: "4",
        avatar: "/figmaAssets/logo-duke-basketball.png",
        name: "Duke Basketball Nation",
        time: "2hrs",
        text: "Part 1 of our exclusive player interview series 🎙️💙 Hear what it truly means to wear Duke Blue and compete in Cameron Indoor. #CameronCrazies #DukeBball #GoDuke",
        video: dukeInterview0Vid,
        likes: 5400,
        comments: 312,
        shares: 198,
      },
      {
        id: "5",
        avatar: "/figmaAssets/logo-duke-basketball.png",
        name: "Duke Basketball Nation",
        time: "4hrs",
        text: "The conversation continues 🎙️💙 Our players open up about the rivalry, the legacy, and what Duke basketball means to them. Part 2 of the full interview. #GoDuke #BlueDevilsForever",
        video: dukeInterview20Vid,
        likes: 4200,
        comments: 256,
        shares: 152,
      },
    ],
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
    posts: [
      {
        id: "1",
        avatar: "/figmaAssets/image-5.png",
        name: "Derek Hill",
        time: "3hrs",
        text: "Death Valley at night is an experience every college football fan needs to have. 100k fans is unlike anything else. ALL IN! 🐯🍊",
        likes: 2200,
        comments: 154,
        shares: 89,
      },
      {
        id: "2",
        avatar: "/figmaAssets/image-7.png",
        name: "Brittany Ford",
        time: "8hrs",
        text: "This defense is BACK. That was a statement game. Nobody beats us at home when we're locked in.",
        likes: 1800,
        comments: 103,
        shares: 67,
      },
    ],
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
    posts: [
      {
        id: "1",
        avatar: "/figmaAssets/image-3.png",
        name: "Chris Stone",
        time: "4hrs",
        text: "Metallica, fog machines, and 65k jumping at once. Lane Stadium is the loudest place on Earth. Hokies baby! 🦃",
        likes: 1500,
        comments: 88,
        shares: 55,
      },
    ],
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
    posts: [
      {
        id: "1",
        avatar: "/figmaAssets/image-5.png",
        name: "Laura Simmons",
        time: "2hrs",
        text: "The Smith Center when Carolina is rolling is pure magic. This team is built different this year. Let's go Heels! 💙",
        likes: 1900,
        comments: 121,
        shares: 74,
      },
    ],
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
    posts: [
      {
        id: "1",
        avatar: "/figmaAssets/image-7.png",
        name: "Marcus Lee",
        time: "1hr",
        text: "Steph Curry is genuinely the most fun player in NBA history to watch. That man has zero conscience from deep. 🏀💛",
        likes: 8700,
        comments: 534,
        shares: 312,
      },
      {
        id: "2",
        avatar: "/figmaAssets/image-3.png",
        name: "Jordan Kim",
        time: "3hrs",
        text: "Chase Center atmosphere last night was on another level. Strength in Numbers forever. Dubs up!",
        likes: 5400,
        comments: 298,
        shares: 177,
      },
    ],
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
    posts: [
      {
        id: "1",
        avatar: "/figmaAssets/image-5.png",
        name: "Dana Torres",
        time: "30min",
        text: "LeBron James is still doing things at age 39 that make no physical sense. Greatest athlete alive. Laker Nation 💜💛",
        likes: 14200,
        comments: 889,
        shares: 541,
      },
    ],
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
    posts: [
      {
        id: "1",
        avatar: "/figmaAssets/image-7.png",
        name: "Tyler Bauer",
        time: "5hrs",
        text: "The Flames power play looked absolutely FILTHY tonight. That unit is clicking on all cylinders. C of Red! 🔴🔥",
        likes: 1100,
        comments: 72,
        shares: 39,
      },
    ],
  },
];

export function getNationById(id: string): NationData | undefined {
  return nations.find((n) => n.id === id);
}
