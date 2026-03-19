export interface PlayClip {
  id: string;
  thumbnail: string;
  video?: string;
  gradientFrom: string;
  gradientTo: string;
  creator: {
    avatar: string;
    name: string;
    handle: string;
    following: boolean;
  };
  nation: string;
  nationLogo: string;
  caption: string;
  song: string;
  likes: number;
  comments: number;
  shares: number;
  sport: string;
}

export const playClips: PlayClip[] = [
  {
    id: "play-1",
    thumbnail: "/figmaAssets/plays/play-canes-goal.png",
    video: "/videos/clip-hockey.mp4",
    gradientFrom: "#CE1126",
    gradientTo: "#3a0008",
    creator: {
      avatar: "/figmaAssets/image-7.png",
      name: "Caniac Nation",
      handle: "@caniac_nation",
      following: false,
    },
    nation: "Caniac Nation",
    nationLogo: "/figmaAssets/logo-caniac-nation.png",
    caption: "WHAT A GOAL. Svechnikov top shelf in OT 🚨🔴 #LetsGoCanes #NHL #GoalOfTheYear",
    song: "🎵 Enter Sandman — Metallica",
    likes: 48200,
    comments: 1834,
    shares: 7620,
    sport: "NHL",
  },
  {
    id: "play-2",
    thumbnail: "/figmaAssets/plays/play-warriors-shot.png",
    video: "/videos/clip-basketball.mp4",
    gradientFrom: "#1D428A",
    gradientTo: "#FFC72C",
    creator: {
      avatar: "/figmaAssets/image-3.png",
      name: "Warrior Nation",
      handle: "@warrior_nation",
      following: true,
    },
    nation: "Warrior Nation",
    nationLogo: "/figmaAssets/logo-kentucky.png",
    caption: "Steph from the logo 😱💛 Absolutely ZERO conscience from deep #StrengthInNumbers #Curry",
    song: "🎵 Started From the Bottom — Drake",
    likes: 124600,
    comments: 9240,
    shares: 31800,
    sport: "NBA",
  },
  {
    id: "play-3",
    thumbnail: "/figmaAssets/plays/play-lakers-dunk.png",
    video: "/videos/clip-soccer.mp4",
    gradientFrom: "#552583",
    gradientTo: "#FDB927",
    creator: {
      avatar: "/figmaAssets/image-5.png",
      name: "Laker Nation",
      handle: "@laker_nation",
      following: false,
    },
    nation: "Laker Nation",
    nationLogo: "/figmaAssets/logo-wake-forest.png",
    caption: "POSTER DUNK OF THE YEAR 💜💛 Nobody does it like the Lakers in prime time #LakeShow #PurpleAndGold",
    song: "🎵 Power — Kanye West",
    likes: 87400,
    comments: 5110,
    shares: 18900,
    sport: "NBA",
  },
  {
    id: "play-4",
    thumbnail: "/figmaAssets/plays/play-duke-shot.png",
    video: "/videos/clip-sport5.mp4",
    gradientFrom: "#003087",
    gradientTo: "#001440",
    creator: {
      avatar: "/figmaAssets/image-7.png",
      name: "Duke Basketball Nation",
      handle: "@duke_bball_nation",
      following: false,
    },
    nation: "Duke Basketball Nation",
    nationLogo: "/figmaAssets/logo-duke-basketball.png",
    caption: "Cameron Crazies going CRAZY 🙌💙 This is why Cameron Indoor is the best venue in sports #GoDuke #BlueDevils",
    song: "🎵 Crazy — Gnarls Barkley",
    likes: 61300,
    comments: 3820,
    shares: 12100,
    sport: "ACC",
  },
  {
    id: "play-5",
    thumbnail: "/figmaAssets/plays/play-clemson-td.png",
    video: "/videos/clip-football.mp4",
    gradientFrom: "#F66733",
    gradientTo: "#4a1a00",
    creator: {
      avatar: "/figmaAssets/image-3.png",
      name: "Clemson Nation",
      handle: "@clemson_nation",
      following: true,
    },
    nation: "Clemson Nation",
    nationLogo: "/figmaAssets/logo-clemson.png",
    caption: "Death Valley ERUPTS 🍊🐯 This run gave me chills. ALL IN from day one #Clemson #DeathValley",
    song: "🎵 Eye of the Tiger — Survivor",
    likes: 52800,
    comments: 2940,
    shares: 9700,
    sport: "ACC",
  },
  {
    id: "play-6",
    thumbnail: "/figmaAssets/plays/play-flames-goal.png",
    gradientFrom: "#C8102E",
    gradientTo: "#F4901E",
    creator: {
      avatar: "/figmaAssets/image-5.png",
      name: "Calgary Flames",
      handle: "@calgary_flames_fans",
      following: false,
    },
    nation: "Calgary Flames",
    nationLogo: "/figmaAssets/logo-georgia-tech.png",
    caption: "C OF RED IS LIT 🔴🔥 That slapshot was absolutely filthy #CofRed #FlamesOn #NHL",
    song: "🎵 Thunderstruck — AC/DC",
    likes: 33100,
    comments: 1640,
    shares: 5400,
    sport: "NHL",
  },
  {
    id: "play-7",
    thumbnail: "/figmaAssets/plays/play-unc-buzzer.png",
    gradientFrom: "#4B9CD3",
    gradientTo: "#1a3d5a",
    creator: {
      avatar: "/figmaAssets/image-7.png",
      name: "Tarheel Nation",
      handle: "@tarheel_nation",
      following: false,
    },
    nation: "Tarheel Nation",
    nationLogo: "/figmaAssets/logo-tarheel.png",
    caption: "BUZZER BEATER IN CHAPEL HILL 💙🤯 The Smith Center loses its MIND. Go Heels! #UNC #TarHeels #CarolinaBlue",
    song: "🎵 Jump — Kris Kross",
    likes: 44700,
    comments: 2880,
    shares: 8900,
    sport: "ACC",
  },
  {
    id: "play-8",
    thumbnail: "/figmaAssets/plays/play-vt-pick6.png",
    gradientFrom: "#CF4420",
    gradientTo: "#4a1500",
    creator: {
      avatar: "/figmaAssets/image-3.png",
      name: "Hokie Nation",
      handle: "@hokie_nation",
      following: true,
    },
    nation: "Hokie Nation",
    nationLogo: "/figmaAssets/logo-hokie.png",
    caption: "ENTER SANDMAN HITS DIFFERENT after a pick-six 🏈⚡ Lane Stadium is ELECTRIC #HokiesNation #VT #EnterSandman",
    song: "🎵 Enter Sandman — Metallica",
    likes: 38900,
    comments: 2150,
    shares: 7200,
    sport: "ACC",
  },
];

export function formatCount(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return String(n);
}
