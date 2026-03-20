import sizzleVid from "@assets/sizzle_1773964953089.mp4";
import btStorm1Vid from "@assets/Behind-the-storm-25-1_1773964953089.mp4";
import btStorm2Vid from "@assets/Behind-the-storm_1_00-2_1773964953089.mp4";
import btStorm3Vid from "@assets/Behind-the-storm_1_20-3_1773964953089.mp4";
import btStorm4Vid from "@assets/Behind-the-storm_1_40-4_1773964953089.mp4";
import btStorm5Vid from "@assets/Behind-the-storm_2_00-5_1773964953089.mp4";
import stankoven1Vid from "@assets/Logan_Stankoven_-_1_1773964953089.mp4";
import stankoven2Vid from "@assets/Logan_Stankoven_-_2_1773964953089.mp4";
import ehlersVid from "@assets/Nikolaj_Ehlers_talks_his_start_with_the_Hurricanes,_life_in_Ca_1773964953089.mp4";
import musicVid from "@assets/taste_in_music_1773964953089.mp4";
import marthaVid from "@assets/Martha_-_1_1773964953089.mp4";
import jarvisVid from "@assets/Exit_Interview__Seth_Jarvis-trimmed_1773964953089.mp4";

export interface PlayComment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  time: string;
  likes: number;
  replies: PlayComment[];
}

export interface PlayClip {
  id: string;
  video: string;
  creator: {
    avatar: string;
    name: string;
    handle: string;
    following: boolean;
  };
  nation: string;
  nationId: string;
  nationLogo: string;
  caption: string;
  likes: number;
  comments: number;
  shares: number;
  sport: string;
  initialComments: PlayComment[];
}

const CANES_AVATAR = "/figmaAssets/logo-caniac-nation.png";
const U1 = "/figmaAssets/image-7.png";
const U2 = "/figmaAssets/image-3.png";
const U3 = "/figmaAssets/image-5.png";
const U4 = "/figmaAssets/image-33.png";

const creator = {
  avatar: CANES_AVATAR,
  name: "Caniac Nation",
  handle: "@caniac_nation",
  following: false,
};

export const playClips: PlayClip[] = [
  {
    id: "play-sizzle",
    video: sizzleVid,
    creator,
    nation: "Caniac Nation",
    nationId: "caniac-nation",
    nationLogo: "/figmaAssets/logo-caniac-nation.png",
    caption: "THE STORM IS HERE ⚡🔴 Carolina Hurricanes 2024–25 season sizzle reel. This team is BUILT different. From PNC to the playoffs — the Canes are coming. You ready? #LetsGoCanes #StormWarning #NHL #CaniacNation",
    likes: 82400,
    comments: 3210,
    shares: 14700,
    sport: "NHL",
    initialComments: [
      { id: "c1", author: "PNC_Pete", avatar: U1, text: "Every single year I say we're going deep and every single year this team delivers 🔴⚡", time: "2h", likes: 847, replies: [
        { id: "c1r1", author: "StormChaser_NC", avatar: U2, text: "Facts. The culture Brind'Amour built is elite. LFG!", time: "1h", likes: 312, replies: [] },
      ]},
      { id: "c2", author: "CaniacForever", avatar: U3, text: "This gave me actual chills. The production quality on these videos is insane 🎬", time: "1h", likes: 423, replies: [] },
      { id: "c3", author: "RedAndBlack27", avatar: U4, text: "New season, same mission. Let's bring the Cup home 🏆🔴", time: "45m", likes: 291, replies: [] },
    ],
  },
  {
    id: "play-bts1",
    video: btStorm1Vid,
    creator,
    nation: "Caniac Nation",
    nationId: "caniac-nation",
    nationLogo: "/figmaAssets/logo-caniac-nation.png",
    caption: "Behind the Storm | Episode 1 🌩️ We go inside the locker room, on the ice, and behind the scenes to show you what being a Hurricane is really about. The grind never stops. Welcome to the storm. #BehindTheStorm #LetsGoCanes #NHL",
    likes: 41200,
    comments: 1580,
    shares: 6300,
    sport: "NHL",
    initialComments: [
      { id: "c1", author: "HurricaneHannah", avatar: U2, text: "The behind the scenes content from this org is next level. I love these players so much 🥹", time: "3h", likes: 594, replies: [] },
      { id: "c2", author: "CaniacNation_Fan", avatar: U4, text: "Rod Brind'Amour as head coach is genuinely one of the best things to happen to this franchise", time: "2h", likes: 388, replies: [
        { id: "c2r1", author: "RaleighHockey", avatar: U1, text: "He literally leads by example. The players run through walls for him", time: "1h", likes: 201, replies: [] },
      ]},
    ],
  },
  {
    id: "play-bts2",
    video: btStorm2Vid,
    creator,
    nation: "Caniac Nation",
    nationId: "caniac-nation",
    nationLogo: "/figmaAssets/logo-caniac-nation.png",
    caption: "Behind the Storm | Episode 2 🎬 Practice days, film sessions, and locker room moments you've never seen before. This is what championship culture looks like every single day. #BehindTheStorm #Hurricanes #CaniacNation",
    likes: 38600,
    comments: 1240,
    shares: 5100,
    sport: "NHL",
    initialComments: [
      { id: "c1", author: "StormSurge22", avatar: U3, text: "The detail they put into practice is unreal. No wonder this team is always so prepared in the playoffs", time: "4h", likes: 478, replies: [] },
      { id: "c2", author: "CaniacDad", avatar: U1, text: "Took my son to his first game last year and now he's obsessed. Content like this is why this fanbase is the best in hockey ❤️", time: "3h", likes: 631, replies: [
        { id: "c2r1", author: "Caniac_Nation", avatar: U4, text: "This is exactly what it's about! Welcome to the family 🔴⚡", time: "2h", likes: 245, replies: [] },
      ]},
    ],
  },
  {
    id: "play-bts3",
    video: btStorm3Vid,
    creator,
    nation: "Caniac Nation",
    nationId: "caniac-nation",
    nationLogo: "/figmaAssets/logo-caniac-nation.png",
    caption: "Behind the Storm | Episode 3 🏒 Game night preparation at PNC Arena is something else. From warmups to the anthem to puck drop — the brotherhood on this team is real and it shows every single night. #LetsGoCanes #BehindTheStorm",
    likes: 35900,
    comments: 1110,
    shares: 4700,
    sport: "NHL",
    initialComments: [
      { id: "c1", author: "PNCArenaFan", avatar: U2, text: "PNC Arena is the most electric building in hockey when this team is rolling 🔥", time: "5h", likes: 712, replies: [] },
      { id: "c2", author: "CrazyCaniac", avatar: U3, text: "The warmup videos they post are so good. Can't wait for the season to start!", time: "4h", likes: 328, replies: [] },
    ],
  },
  {
    id: "play-bts4",
    video: btStorm4Vid,
    creator,
    nation: "Caniac Nation",
    nationId: "caniac-nation",
    nationLogo: "/figmaAssets/logo-caniac-nation.png",
    caption: "Behind the Storm | Episode 4 🌊 From the ice to the film room — every single detail matters when you're chasing the Stanley Cup. This team leaves nothing to chance. The standard is the standard. #Hurricanes #BehindTheStorm #CupRun",
    likes: 44100,
    comments: 1820,
    shares: 7800,
    sport: "NHL",
    initialComments: [
      { id: "c1", author: "AnalyticsCaniac", avatar: U4, text: "The film study culture they're building here is so impressive. Reminds me of a Belichick-era Patriots setup", time: "6h", likes: 541, replies: [
        { id: "c1r1", author: "RodLFG", avatar: U1, text: "Rod literally played at the highest level. He knows what it takes from personal experience", time: "5h", likes: 298, replies: [] },
      ]},
      { id: "c2", author: "CarolinaHockey_NC", avatar: U2, text: "My favorite series the Canes have ever done. Pure gold every episode 🔴", time: "5h", likes: 404, replies: [] },
    ],
  },
  {
    id: "play-bts5",
    video: btStorm5Vid,
    creator,
    nation: "Caniac Nation",
    nationId: "caniac-nation",
    nationLogo: "/figmaAssets/logo-caniac-nation.png",
    caption: "Behind the Storm | Episode 5 ⚡🔴 The final push before playoff season. Pure intensity. Pure focus. Pure Hurricane. Everything this team has worked for all year comes down to these moments. Let's go get it. #LetsGoCanes #StormSurge #Playoffs",
    likes: 58300,
    comments: 2640,
    shares: 11200,
    sport: "NHL",
    initialComments: [
      { id: "c1", author: "PlayoffCaniac", avatar: U3, text: "Playoff hockey at PNC is the best experience in all of sports. No debate 🏒🔴", time: "7h", likes: 923, replies: [
        { id: "c1r1", author: "HockeyMom_NC", avatar: U4, text: "Went to game 7 in 2023 and I STILL think about it. Absolute chaos 😭", time: "6h", likes: 445, replies: [] },
      ]},
      { id: "c2", author: "CupOrBust25", avatar: U1, text: "This is the year. I can feel it. The team is ready. We're ready. LFG!! 🏆🔴⚡", time: "6h", likes: 687, replies: [] },
      { id: "c3", author: "WakeMeUpForPlayoffs", avatar: U2, text: "Best Behind the Scenes series in hockey, honestly. Put some respect on the Canes social team", time: "5h", likes: 512, replies: [] },
    ],
  },
  {
    id: "play-stankoven1",
    video: stankoven1Vid,
    creator,
    nation: "Caniac Nation",
    nationId: "caniac-nation",
    nationLogo: "/figmaAssets/logo-caniac-nation.png",
    caption: "Logan Stankoven has ARRIVED in Raleigh 🔴⚡ The newest Hurricane wasting zero time making his mark. Watch those hands — that's straight up elite skill right there. Welcome to the Eye of the Hurricane, Stanko! #LetsGoCanes #Stankoven",
    likes: 67800,
    comments: 2980,
    shares: 13400,
    sport: "NHL",
    initialComments: [
      { id: "c1", author: "StankoFan1", avatar: U2, text: "The hands on this kid are absolutely filthy 🤤 Best trade the Canes have made in years", time: "8h", likes: 1204, replies: [
        { id: "c1r1", author: "CanesTradeDept", avatar: U3, text: "Waddell cooked again. The man never misses in the trade market 😤", time: "7h", likes: 678, replies: [] },
      ]},
      { id: "c2", author: "RaleighReacts", avatar: U4, text: "PNC Arena is going to go absolutely INSANE for this guy. Can't wait 🔴", time: "7h", likes: 543, replies: [] },
      { id: "c3", author: "NHLDraftNerd", avatar: U1, text: "Stars didn't want to let him go for a reason. Our gain, their loss. Welcome home Stanko!", time: "6h", likes: 389, replies: [] },
    ],
  },
  {
    id: "play-stankoven2",
    video: stankoven2Vid,
    creator,
    nation: "Caniac Nation",
    nationId: "caniac-nation",
    nationLogo: "/figmaAssets/logo-caniac-nation.png",
    caption: "Stankoven doing it AGAIN 🚨🔴 Back-to-back shifts like this is exactly why we made the move. High motor, elite skill, and he fits this system perfectly. This is only the beginning. Welcome to Raleigh, Stanko! #LetsGoCanes #HurricainesSZN",
    likes: 71200,
    comments: 3150,
    shares: 15100,
    sport: "NHL",
    initialComments: [
      { id: "c1", author: "Stankoven_Stan", avatar: U1, text: "He fits this team so perfectly it's actually scary. Brind'Amour is going to love coaching him", time: "9h", likes: 1089, replies: [] },
      { id: "c2", author: "ForceCheckNation", avatar: U3, text: "The work ethic on this kid matches the Canes identity 100%. He was MADE for this team", time: "8h", likes: 756, replies: [
        { id: "c2r1", author: "CaniacAlways", avatar: U2, text: "Exactly! High compete, plays physical, has skill. Classic Canes player 🔴⚡", time: "7h", likes: 387, replies: [] },
      ]},
    ],
  },
  {
    id: "play-ehlers",
    video: ehlersVid,
    creator,
    nation: "Caniac Nation",
    nationId: "caniac-nation",
    nationLogo: "/figmaAssets/logo-caniac-nation.png",
    caption: "Nikolaj Ehlers opens up about his first days as a Hurricane 🎙️ He's loving Raleigh, loving the culture, and ready to chase the Cup with his new teammates. The smile says it all. Welcome to the family, Nik! #LetsGoCanes #Ehlers #NHL",
    likes: 53400,
    comments: 2170,
    shares: 9800,
    sport: "NHL",
    initialComments: [
      { id: "c1", author: "EhlersFanClub", avatar: U4, text: "His excitement is so genuine! You can tell he loves being here already 🥹🔴", time: "10h", likes: 934, replies: [] },
      { id: "c2", author: "CaniacNationPodcast", avatar: U1, text: "The way he talks about the team culture tells you everything. Waddell found another perfect fit", time: "9h", likes: 612, replies: [
        { id: "c2r1", author: "DynastyWatch", avatar: U3, text: "When a player is THIS excited to be somewhere it always shows on the ice. Good things ahead", time: "8h", likes: 287, replies: [] },
      ]},
      { id: "c3", author: "RaleighNewFan", avatar: U2, text: "Moved to Raleigh last year and now I understand the hype. This fanbase and team are something special ❤️", time: "7h", likes: 445, replies: [] },
    ],
  },
  {
    id: "play-music",
    video: musicVid,
    creator,
    nation: "Caniac Nation",
    nationId: "caniac-nation",
    nationLogo: "/figmaAssets/logo-caniac-nation.png",
    caption: "We asked the Canes players about their taste in music and the answers did NOT disappoint 🎵😂 From heavy metal to pop to country — this locker room has range. Comment who you think has the best taste! #LetsGoCanes #CanesCulture #LockerRoomVibes",
    likes: 48900,
    comments: 4320,
    shares: 18600,
    sport: "NHL",
    initialComments: [
      { id: "c1", author: "LockerRoomLeaks", avatar: U2, text: "The diversity of music taste in an NHL locker room is genuinely one of my favorite things 😂", time: "11h", likes: 1456, replies: [
        { id: "c1r1", author: "CaniacBeats", avatar: U4, text: "Hockey players listening to Beyoncé before a playoff game to get hype is so on brand 💀", time: "10h", likes: 823, replies: [] },
      ]},
      { id: "c2", author: "PuckDropPlaylist", avatar: U3, text: "Please drop the actual playlist on Spotify. I will listen to it every single game day 🙏", time: "10h", likes: 987, replies: [] },
      { id: "c3", author: "PreGameVibes", avatar: U1, text: "Whoever said Enter Sandman in this team is an automatic legend 🤘 Lane Stadium energy in Raleigh", time: "9h", likes: 621, replies: [] },
    ],
  },
  {
    id: "play-martha",
    video: marthaVid,
    creator,
    nation: "Caniac Nation",
    nationId: "caniac-nation",
    nationLogo: "/figmaAssets/logo-caniac-nation.png",
    caption: "MARTHA MARTHA MARTHA 🏒🔴⚡ When Teuvo touches the puck the whole building holds its breath because you just KNOW something special is about to happen. The quietest superstar in hockey. #LetsGoCanes #Teräväinen #Martha",
    likes: 61700,
    comments: 2540,
    shares: 11900,
    sport: "NHL",
    initialComments: [
      { id: "c1", author: "MarthaMVP", avatar: U1, text: "Teuvo is criminally underrated on the national stage. Canes fans know what we have though 🔴", time: "12h", likes: 1123, replies: [] },
      { id: "c2", author: "FinlandCaniac", avatar: U3, text: "Watching from Finland! Teuvo is a national hero here and he keeps getting better every year ⚡🇫🇮", time: "11h", likes: 834, replies: [
        { id: "c2r1", author: "EuroHockey_Fan", avatar: U2, text: "The Finnish connection on this team is so fun to watch. Such skilled players", time: "10h", likes: 412, replies: [] },
      ]},
      { id: "c3", author: "AllStarSnub_Canes", avatar: U4, text: "Every year he deserves an All Star nod and every year he gets snubbed. Disrespectful honestly", time: "9h", likes: 567, replies: [] },
    ],
  },
  {
    id: "play-jarvis",
    video: jarvisVid,
    creator,
    nation: "Caniac Nation",
    nationId: "caniac-nation",
    nationLogo: "/figmaAssets/logo-caniac-nation.png",
    caption: "Seth Jarvis reflects on the season and what's coming next 🎙️ The heart and soul of this team. Every word he said here gives me chills. One of the most genuine young stars in hockey. See you next season, Jarvis! #LetsGoCanes #Jarvis #NHL",
    likes: 74300,
    comments: 3890,
    shares: 17200,
    sport: "NHL",
    initialComments: [
      { id: "c1", author: "JarvisNation", avatar: U2, text: "Seth Jarvis is going to be the face of this franchise for the next 15 years. Book it. 📗🔴", time: "13h", likes: 1678, replies: [
        { id: "c1r1", author: "CaniacsPride", avatar: U3, text: "The maturity he shows in interviews at his age is wild. He was born to lead", time: "12h", likes: 892, replies: [] },
      ]},
      { id: "c2", author: "RaleighOriginal", avatar: U4, text: "Watching him grow up right in front of our eyes since he was drafted. So proud of this kid 🥹🔴", time: "11h", likes: 934, replies: [] },
      { id: "c3", author: "NHLNextGen", avatar: U1, text: "The determination in his eyes when he talks about winning the Cup is different. He wants it BAD", time: "10h", likes: 756, replies: [] },
      { id: "c4", author: "CaniacMom_NC", avatar: U2, text: "My whole family adopted him as an honorary member after this video 😭💙 What a human being", time: "9h", likes: 543, replies: [] },
    ],
  },
];

export function formatCount(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return String(n);
}
