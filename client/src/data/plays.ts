import {
  sizzleVid, dukeInterview0Vid, dukeInterview20Vid,
  wolfpackClipVid, wolfpackSizzleVid, wolfpackGoatVid, wolfpackTDVid,
  btStorm1Vid, btStorm2Vid, btStorm3Vid, btStorm4Vid, btStorm5Vid,
  stankoven1Vid, stankoven2Vid, ehlersVid,
  musicVid, marthaVid, jarvisVid,
} from "@/lib/videoAssets";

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

const CANES_AVATAR    = "/figmaAssets/logo-caniac-nation.png";
const DUKE_AVATAR     = "/figmaAssets/logo-duke-basketball.png";
const WOLFPACK_AVATAR = "/figmaAssets/logo-wolfpack-football.png";
const CLEMSON_LOGO    = "/figmaAssets/logo-clemson.png";
const HOKIE_LOGO      = "/figmaAssets/logo-hokie.png";
const TARHEEL_LOGO    = "/figmaAssets/logo-tarheel.png";
const FLAMES_LOGO     = "/figmaAssets/game-logo-flames.png";
const WARRIORS_LOGO   = "https://cdn.nba.com/logos/nba/1610612744/primary/L/logo.svg";
const LAKERS_LOGO     = "https://cdn.nba.com/logos/nba/1610612747/primary/L/logo.svg";

const U1  = "/figmaAssets/fan-sofia-rodriguez.png";
const U2  = "/figmaAssets/fan-marcus-thompson.png";
const U3  = "/figmaAssets/fan-jasmine-carter.png";
const U4  = "/figmaAssets/fan-carlos-mendez.png";
const UF1 = "/figmaAssets/fan-brooke-larson.png";
const UF2 = "/figmaAssets/fan-sarah-edwards.png";
const UF3 = "/figmaAssets/fan-andre-washington.png";
const UF4 = "/figmaAssets/fan-maria-santos.png";
const UF5 = "/figmaAssets/fan-diego-ramirez.png";
const UF6 = "/figmaAssets/fan-deandre-brooks.png";
const UF7 = "/figmaAssets/fan-ryan-kowalski.png";
const UF8 = "/figmaAssets/fan-miguel-vargas.png";
const UF9 = "/figmaAssets/fan-travis-sullivan.png";
const UF10 = "/figmaAssets/fan-raj-patel.png";
const UF11 = "/figmaAssets/fan-nicole-chen.png";
const UF12 = "/figmaAssets/fan-jason-whitfield.png";

const creator = {
  avatar: CANES_AVATAR,
  name: "Caniac Nation",
  handle: "@caniac_nation",
  following: false,
};

const dukeCreator = {
  avatar: DUKE_AVATAR,
  name: "Duke Basketball Nation",
  handle: "@duke_basketball",
  following: false,
};

const wolfpackCreator = {
  avatar: WOLFPACK_AVATAR,
  name: "Wolfpack Football Nation",
  handle: "@wolfpack_nation",
  following: false,
};

const flamesCreator = {
  avatar: FLAMES_LOGO,
  name: "Calgary Flames Nation",
  handle: "@flames_nation",
  following: false,
};

const tarheelCreator = {
  avatar: TARHEEL_LOGO,
  name: "Tarheel Nation",
  handle: "@tarheel_nation",
  following: false,
};

const clemsonCreator = {
  avatar: CLEMSON_LOGO,
  name: "Clemson Nation",
  handle: "@clemson_nation",
  following: false,
};

const hokieCreator = {
  avatar: HOKIE_LOGO,
  name: "Hokie Nation",
  handle: "@hokie_nation",
  following: false,
};

const warriorCreator = {
  avatar: WARRIORS_LOGO,
  name: "Warrior Nation",
  handle: "@warrior_nation",
  following: false,
};

const lakerCreator = {
  avatar: LAKERS_LOGO,
  name: "Laker Nation",
  handle: "@laker_nation",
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
  {
    id: "play-duke-interview-1",
    video: dukeInterview0Vid,
    creator: dukeCreator,
    nation: "Duke Basketball Nation",
    nationId: "duke-basketball-nation",
    nationLogo: DUKE_AVATAR,
    caption: "COOPER FLAGG is a generational talent — Duke Basketball's brightest star in a candid sit-down 🎙️💙 The future of college basketball is in Durham. #DukeBlue #CooperFlagg #GoDuke #CameronCrazies",
    likes: 94200,
    comments: 4610,
    shares: 21800,
    sport: "CBB",
    initialComments: [
      { id: "c1", author: "CameronCrazy_1", avatar: U1, text: "The way he carries himself at 18 years old is INSANE. Future Hall of Famer, I said what I said 💙", time: "3h", likes: 1843, replies: [
        { id: "c1r1", author: "DukeBlueForever", avatar: U2, text: "The next great Duke player in a long line of legends. Cameron Indoor is going to be ELECTRIC", time: "2h", likes: 721, replies: [] },
      ]},
      { id: "c2", author: "BlueDevilDave", avatar: U3, text: "The depth of this interview surprised me. He's articulate, humble and hungry. Classic Duke player 💙", time: "2h", likes: 934, replies: [] },
      { id: "c3", author: "ACC_Hoops_Nation", avatar: U4, text: "Duke is in GREAT hands with this kid. Rest of the ACC is in trouble 😤", time: "1h", likes: 612, replies: [] },
    ],
  },
  {
    id: "play-duke-interview-2",
    video: dukeInterview20Vid,
    creator: dukeCreator,
    nation: "Duke Basketball Nation",
    nationId: "duke-basketball-nation",
    nationLogo: DUKE_AVATAR,
    caption: "Part 2 of our exclusive Duke Basketball sit-down 🎙️💙 Hear what it means to wear Duke Blue and compete in the greatest rivalry in college hoops. The intensity never stops at Cameron. #GoDuke #DukeBball #CameronIndoor",
    likes: 71300,
    comments: 3140,
    shares: 15600,
    sport: "CBB",
    initialComments: [
      { id: "c1", author: "Duke1906", avatar: U2, text: "The rivalry content always hits different. No other fanbase in basketball has this energy 💙🔵", time: "4h", likes: 1256, replies: [] },
      { id: "c2", author: "KVille_Camper", avatar: U4, text: "Camped out in K-Ville for 3 weeks and content like this makes every cold night worth it 🏕️💙", time: "3h", likes: 892, replies: [
        { id: "c2r1", author: "Cameron_Crazy_OG", avatar: U1, text: "K-Ville campers are the backbone of Duke basketball. We see you 💙🫡", time: "2h", likes: 445, replies: [] },
      ]},
      { id: "c3", author: "TarHeel_Hater_JK", avatar: U3, text: "Even as a UNC fan I have to admit this content is well done. The rivalry makes both programs better", time: "2h", likes: 567, replies: [] },
    ],
  },
  {
    id: "play-duke-interview-full",
    video: dukeInterview0Vid,
    creator: dukeCreator,
    nation: "Duke Basketball Nation",
    nationId: "duke-basketball-nation",
    nationLogo: DUKE_AVATAR,
    caption: "THE FULL SIT-DOWN — Duke Basketball's most in-depth player interview of the season 🎙️💙 From Cameron Indoor to the NBA draft, what it truly takes to be a Blue Devil. Nothing cut, nothing edited. Pure Duke. #GoDuke #DukeBasketball #March",
    likes: 118000,
    comments: 6820,
    shares: 34500,
    sport: "CBB",
    initialComments: [
      { id: "c1", author: "GoDuke_Always", avatar: U1, text: "This is the best Duke content I've seen all season. Whoever runs this account deserves a raise 💙", time: "5h", likes: 2341, replies: [
        { id: "c1r1", author: "DukeSocialTeam", avatar: DUKE_AVATAR, text: "We appreciate every single Cameron Crazy 💙 This is what we do it for!", time: "4h", likes: 1102, replies: [] },
      ]},
      { id: "c2", author: "DraftProspect_Watch", avatar: U3, text: "The maturity, the vision, the work ethic — this kid is going to thrive at the next level. Mark the date", time: "4h", likes: 1567, replies: [] },
      { id: "c3", author: "NCAA_Hoops_Fan", avatar: U2, text: "Duke consistently puts out the best player content in college basketball. No debate 💙🏀", time: "3h", likes: 923, replies: [] },
      { id: "c4", author: "BlueDevilMom", avatar: U4, text: "Cried watching this. The love these players have for Duke is so genuine 🥹💙", time: "2h", likes: 712, replies: [] },
    ],
  },
  {
    id: "play-wolfpack-clip",
    video: wolfpackClipVid,
    creator: wolfpackCreator,
    nation: "Wolfpack Football Nation",
    nationId: "wolfpack-football-nation",
    nationLogo: WOLFPACK_AVATAR,
    caption: "WOLFPACK FOOTBALL IS BACK AND WE ARE NOT PLAYING AROUND 🐺🔴 Carter-Finley is shaking. The Pack is ready. GO PACK!! #GoPack #WolfpackFootball #NCState #PackPride",
    likes: 58100,
    comments: 2870,
    shares: 13200,
    sport: "CFB",
    initialComments: [
      { id: "c1", author: "PackFanatic_NC", avatar: U2, text: "The energy in this video is EXACTLY what Carter-Finley looks like on a Saturday night. We are THAT team 🐺🔴", time: "2h", likes: 1123, replies: [
        { id: "c1r1", author: "WolfpackPride_State", avatar: U4, text: "Red Sea in full effect. Pack fans never fail to show up 🔴⬜", time: "1h", likes: 487, replies: [] },
      ]},
      { id: "c2", author: "NCState_Faithful", avatar: U3, text: "People outside the ACC don't know how special Wolfpack football is. Content like this shows the world 🌍", time: "1h", likes: 734, replies: [] },
      { id: "c3", author: "GoPack_Always", avatar: U1, text: "This is the year. The team is different. Pack is READY. 🐺🏈", time: "45m", likes: 521, replies: [] },
    ],
  },
  {
    id: "play-wolfpack-sizzle",
    video: wolfpackSizzleVid,
    creator: wolfpackCreator,
    nation: "Wolfpack Football Nation",
    nationId: "wolfpack-football-nation",
    nationLogo: WOLFPACK_AVATAR,
    caption: "THE 2024-25 WOLFPACK FOOTBALL SEASON SIZZLE REEL 🐺⚡🔴 Every hit, every touchdown, every moment that sent Carter-Finley into absolute chaos this season. This team showed up and showed OUT. Pack Pride never fades. #WolfpackNation #GoPack",
    likes: 87400,
    comments: 4230,
    shares: 22100,
    sport: "CFB",
    initialComments: [
      { id: "c1", author: "Wolfpack_OG", avatar: U1, text: "This sizzle reel hit me RIGHT in the chest. What a season. What a team. What a fanbase 🐺❤️", time: "6h", likes: 2156, replies: [
        { id: "c1r1", author: "RedWhiteAndWolfpack", avatar: U3, text: "The best teams have the best fans. Wolfpack faithful showed up every single week 🔴⬜", time: "5h", likes: 934, replies: [] },
      ]},
      { id: "c2", author: "PackFootball_NC", avatar: U2, text: "The production quality on this video is INSANE. NC State football is operating at another level 🔴", time: "5h", likes: 1423, replies: [] },
      { id: "c3", author: "CarterFinley_Faithful", avatar: U4, text: "I was at 7 of these games and every single one gave me chills. Pack football is special 🐺🏈", time: "4h", likes: 867, replies: [] },
      { id: "c4", author: "ACC_Football_Fan", avatar: U1, text: "Wolfpack is quietly one of the most exciting teams in the ACC and people STILL sleep on them. Not for long.", time: "3h", likes: 634, replies: [] },
    ],
  },
  {
    id: "play-wolfpack-goat",
    video: wolfpackGoatVid,
    creator: wolfpackCreator,
    nation: "Wolfpack Football Nation",
    nationId: "wolfpack-football-nation",
    nationLogo: WOLFPACK_AVATAR,
    caption: "THE GOAT PLAYS OF THE SEASON 🐺🏈🔴 Wolfpack greatest moments compilation — the hits, the grabs, the runs that sent Carter-Finley into PURE CHAOS. Save this. Watch it on repeat. Pack football is elite. #GoPack #WolfpackNation #GOAT",
    likes: 103000,
    comments: 5140,
    shares: 31700,
    sport: "CFB",
    initialComments: [
      { id: "c1", author: "PackGOAT_Nation", avatar: U3, text: "Every single play on here gave me flashbacks and I love every single one of them 🐺🔴", time: "8h", likes: 2891, replies: [
        { id: "c1r1", author: "WolfpackWatcher", avatar: U1, text: "The moment-to-moment breakdown in this edit is incredible. Pack social team cooked 🐺", time: "7h", likes: 1234, replies: [] },
      ]},
      { id: "c2", author: "NCState_Legacy", avatar: U4, text: "Future Wolfpack fans are going to look back at this era and know they watched something special happening in real time", time: "7h", likes: 1678, replies: [] },
      { id: "c3", author: "GoPackGoPack", avatar: U2, text: "The soundtrack on this made it 10x better. Pack editors are on a different level 🎬🐺", time: "6h", likes: 923, replies: [] },
    ],
  },
  {
    id: "play-wolfpack-td",
    video: wolfpackTDVid,
    creator: wolfpackCreator,
    nation: "Wolfpack Football Nation",
    nationId: "wolfpack-football-nation",
    nationLogo: WOLFPACK_AVATAR,
    caption: "TOUCHDOWN WOLFPACK!!! 🐺🔴⬜🏈 The crowd goes ABSOLUTELY INSANE at Carter-Finley Stadium as the Pack punches it in! Red Sea erupts! This is what Wolfpack football is ALL ABOUT. GO PACK!! #GoPack #NCState #Touchdown",
    likes: 142000,
    comments: 7890,
    shares: 48300,
    sport: "CFB",
    initialComments: [
      { id: "c1", author: "TDWolfpack", avatar: U2, text: "The crowd reaction on this one is UNREAL. I was in section 117 for this TD and I'm still recovering 🐺🔴", time: "10h", likes: 3412, replies: [
        { id: "c1r1", author: "PackFan_Section117", avatar: U4, text: "Were you next to me?? I remember this exact play — the whole row just LOST it 😭🐺", time: "9h", likes: 1567, replies: [] },
        { id: "c1r2", author: "WolfpackArmy", avatar: U1, text: "Carter-Finley when this team scores is the loudest place in the ACC, no contest", time: "8h", likes: 892, replies: [] },
      ]},
      { id: "c2", author: "PackNation_Forever", avatar: U3, text: "This single video made 3 of my friends who aren't even sports fans say 'I want to go to a Wolfpack game' 😤🐺", time: "9h", likes: 2134, replies: [] },
      { id: "c3", author: "GoPack_NC", avatar: U2, text: "The pure joy on every single face in that end zone. THIS is why we Pack 🐺🔴⬜", time: "7h", likes: 1456, replies: [] },
      { id: "c4", author: "WolfpackDD", avatar: U4, text: "Loudest moment of the season. You can FEEL the electricity through the screen. All hail the Wolfpack 🐺", time: "6h", likes: 1023, replies: [] },
    ],
  },

  /* ═══════════════════════════════════════════════════════════════════
   *  NEW CLIPS — all 9 nations, inspired by TikTok creator examples
   * ═══════════════════════════════════════════════════════════════════ */

  /* ── CANIAC NATION ── */
  {
    id: "play-canes-storm-surge-1",
    video: stankoven2Vid,
    creator: { avatar: U2, name: "Marcus Thompson", handle: "@marcust_canes", following: false },
    nation: "Caniac Nation",
    nationId: "caniac-nation",
    nationLogo: CANES_AVATAR,
    caption: "THE STORM SURGE IS BACK 🌊🔴⚡ PNC Arena just collectively LOST its mind. The Viking Skol chant hits different when you're in section 108 surrounded by 18,000 Caniacs. This is why we do it every single night. #LetsGoCanes #StormSurge #CaniacNation",
    likes: 327400,
    comments: 8920,
    shares: 41200,
    sport: "NHL",
    initialComments: [
      { id: "c1", author: "PNC_Section108", avatar: U3, text: "I was RIGHT THERE when this happened. The whole arena just went zero to one hundred in 0.2 seconds 😭🔴", time: "4h", likes: 3841, replies: [
        { id: "c1r1", author: "CaniacForever_NC", avatar: U4, text: "Section 108 is always the loudest. You already know 🔴⚡", time: "3h", likes: 1102, replies: [] },
      ]},
      { id: "c2", author: "StormSurgeStan", avatar: U1, text: "The NHL needs to hire whoever does PNC Arena's atmosphere because this is UNMATCHED in hockey", time: "3h", likes: 2567, replies: [] },
      { id: "c3", author: "NewCaniacFan", avatar: U2, text: "Just moved to Raleigh and went to my first game last week. I am NEVER leaving this city. The Storm Surge changed my life 🏒❤️", time: "2h", likes: 1834, replies: [] },
    ],
  },
  {
    id: "play-canes-storm-surge-2",
    video: btStorm4Vid,
    creator: { avatar: U1, name: "Sofia Rodriguez", handle: "@sofia_r_canes", following: false },
    nation: "Caniac Nation",
    nationId: "caniac-nation",
    nationLogo: CANES_AVATAR,
    caption: "NOT TODAY SATAN ⚡🔴 Easter Sunday Storm Surge and the boys are NOT playing around. This is what Caniac Nation looks like at full volume. Visiting fans had NO idea what hit them 😂 #LetsGoCanes #EasterMiracle #CaniacNation #NHL",
    likes: 412000,
    comments: 11300,
    shares: 58700,
    sport: "NHL",
    initialComments: [
      { id: "c1", author: "EasterCaniac", avatar: U4, text: "EASTER STORM SURGE is elite content that no other fanbase could ever produce 😭🔴⚡", time: "5h", likes: 4312, replies: [
        { id: "c1r1", avatar: U2, author: "HolidayHurricane", text: "They really said Happy Easter here's a Storm Surge 🤣🔴", time: "4h", likes: 2108, replies: [] },
      ]},
      { id: "c2", author: "VisitingFanSurvivor", avatar: U3, text: "I was a Devils fan visiting for this game. I am now a Caniacs fan. I have no choice. The atmosphere won.", time: "4h", likes: 5891, replies: [] },
      { id: "c3", author: "CaniacNation_Always", avatar: U1, text: "This city has the best fanbase in professional hockey and there is ZERO debate 🏒🔴", time: "3h", likes: 3241, replies: [] },
    ],
  },

  /* ── CALGARY FLAMES ── */
  {
    id: "play-flames-what-the-flames",
    video: sizzleVid,
    creator: { avatar: UF1, name: "Brooke Larson", handle: "@brookelarson_cgy", following: false },
    nation: "Calgary Flames Nation",
    nationId: "calgary-flames",
    nationLogo: FLAMES_LOGO,
    caption: "What the Flames 😤🔥 512K views and CLIMBING. When this team gets going the Saddledome turns into something else entirely. C of Red in FULL EFFECT tonight. Nobody believed in us — and that's exactly how we like it. #CGY #FlamesNation #NHL",
    likes: 512000,
    comments: 9870,
    shares: 34100,
    sport: "NHL",
    initialComments: [
      { id: "c1", author: "CofRedAlways", avatar: UF1, text: "The Saddledome when this team starts rolling is one of the loudest buildings in the entire NHL. No arguments accepted 🔥", time: "3h", likes: 2891, replies: [] },
      { id: "c2", author: "FlamesFanatic_AB", avatar: UF6, text: "People keep sleeping on Calgary and they keep proving everyone wrong. What the Flames 😤🔴", time: "2h", likes: 1934, replies: [
        { id: "c2r1", author: "CGY_Believer", avatar: UF7, text: "Every. Single. Time. The doubters fuel this team 🔥", time: "1h", likes: 876, replies: [] },
      ]},
      { id: "c3", author: "HockeyNightCalgary", avatar: UF1, text: "Flames fans never quit. Even down 3 in a series this city shows up. That's Flames DNA right there 🔥❤️", time: "1h", likes: 1456, replies: [] },
    ],
  },
  {
    id: "play-flames-win-celebration",
    video: btStorm5Vid,
    creator: { avatar: UF1, name: "Brooke Larson", handle: "@brookelarson_cgy", following: false },
    nation: "Calgary Flames Nation",
    nationId: "calgary-flames",
    nationLogo: FLAMES_LOGO,
    caption: "Y'all thought win videos were over didn't you 😭🔴🔥 NOPE. The Flames are cooking and the Saddledome is on FIRE tonight. This team is built for April. Playoff hockey in Calgary is unlike anything else. #CGY #GoFlames #FlamesNation",
    likes: 389000,
    comments: 7240,
    shares: 28900,
    sport: "NHL",
    initialComments: [
      { id: "c1", author: "SaddledomeRocker", avatar: UF3, text: "The acoustics in that building when this team wins are absolutely INSANE. It echoes for days 🔥", time: "6h", likes: 2134, replies: [] },
      { id: "c2", author: "FlamesFan_Since89", avatar: UF1, text: "Flames fan since 1989 and this era feels special. The talent on this roster mixed with this fanbase energy = dangerous 🔴🔥", time: "5h", likes: 1678, replies: [
        { id: "c2r1", author: "CGY_NewGen", avatar: UF6, text: "The old school fans + new school energy is exactly what this team needed 🔥", time: "4h", likes: 743, replies: [] },
      ]},
      { id: "c3", author: "WildRoseHockey", avatar: UF7, text: "Alberta sports fans are built different. Absolute zero quit in this fanbase 🔴", time: "4h", likes: 1123, replies: [] },
    ],
  },
  {
    id: "play-flames-hype",
    video: musicVid,
    creator: { avatar: UF1, name: "Brooke Larson", handle: "@brookelarson_cgy", following: false },
    nation: "Calgary Flames Nation",
    nationId: "calgary-flames",
    nationLogo: FLAMES_LOGO,
    caption: "Asked the Flames locker room what they listen to before games 🎵🔥 The answers absolutely sent me. These boys have RANGE. From old school country to drill to Beyoncé — this team contains multitudes 😂 Drop your pregame song in the comments! #CGY #FlamesNation",
    likes: 218000,
    comments: 14200,
    shares: 19800,
    sport: "NHL",
    initialComments: [
      { id: "c1", author: "FlamesLockerRoom", avatar: UF4, text: "The fact that someone on this team said Shania Twain is sending me to ANOTHER DIMENSION 😭😭 iconic 🔴🇨🇦", time: "8h", likes: 5123, replies: [
        { id: "c1r1", author: "ShaniaTwainCGY", avatar: UF1, text: "Alberta born and bred — Shania is mandatory in any Calgary locker room 🇨🇦🔴", time: "7h", likes: 2341, replies: [] },
      ]},
      { id: "c2", author: "PuckDropPlaylist_CGY", avatar: UF6, text: "Drop the Spotify playlist PLEASE. I need this in my life for every single game day 🎵🔥", time: "7h", likes: 3456, replies: [] },
    ],
  },

  /* ── UNC TAR HEELS ── */
  {
    id: "play-unc-cadeau-gamewinner",
    video: dukeInterview0Vid,
    creator: { avatar: UF2, name: "Sarah Edwards", handle: "@sarah_goheels", following: false },
    nation: "Tarheel Nation",
    nationId: "tarheel-nation",
    nationLogo: TARHEEL_LOGO,
    caption: "ELLIOT CADEAU SENDS NOTRE DAME HOME 💙🏀 And the foul! 4-point play! The Smith Center EXPLODED. I was there for this and I am still not okay. Road win, and-1, bedlam. This is why Carolina Blue runs through your veins forever. #GoHeels #TarHeels #UNC",
    likes: 486000,
    comments: 12400,
    shares: 52300,
    sport: "CBB",
    initialComments: [
      { id: "c1", author: "SmithCenter_Faithful", avatar: UF2, text: "I literally SCREAMED so loud my roommate thought something was wrong. AND THE FOUL 😭💙", time: "4h", likes: 6823, replies: [
        { id: "c1r1", author: "GoHeels_Always", avatar: UF4, text: "The moment the ref's hand went up I hit the deck. The and-1 broke my brain 💙", time: "3h", likes: 2891, replies: [] },
      ]},
      { id: "c2", author: "CadeuuuNation", avatar: UF3, text: "Elliot Cadeau just put Carolina on his back and CARRIED. Future star. Book it. 💙🏀", time: "3h", likes: 4512, replies: [] },
      { id: "c3", author: "UNCHoopsFan", avatar: UF2, text: "This team has so much heart. Carolina basketball isn't just a program it's a RELIGION 💙", time: "2h", likes: 2134, replies: [] },
    ],
  },
  {
    id: "play-unc-sdsu-blowout-film",
    video: btStorm2Vid,
    creator: { avatar: UF2, name: "Sarah Edwards", handle: "@sarah_goheels", following: false },
    nation: "Tarheel Nation",
    nationId: "tarheel-nation",
    nationLogo: TARHEEL_LOGO,
    caption: "95-68. Let that marinate. 🏀💙 The Tar Heels did NOT come to play in March Madness — they came to DOMINATE. San Diego State had no answer. No answer whatsoever. This Carolina team is built DIFFERENT. #GoHeels #MarchMadness #UNC #TarHeelNation",
    likes: 621000,
    comments: 18900,
    shares: 74100,
    sport: "CBB",
    initialComments: [
      { id: "c1", author: "MarchMadnessUNC", avatar: UF7, text: "95-68 in March Madness is DOMINANT. Not just a win — a statement. Carolina basketball is on another level 💙", time: "6h", likes: 7234, replies: [] },
      { id: "c2", author: "TarHeelsDieHard", avatar: UF2, text: "The way they came out and just IMPOSED their will from tip-off. No nerves. All business. 💙🏀", time: "5h", likes: 5891, replies: [
        { id: "c2r1", author: "GoHeels_NC", avatar: UF4, text: "Dean Smith built something generational here and every team that wears Carolina Blue carries that legacy 💙", time: "4h", likes: 2341, replies: [] },
      ]},
      { id: "c3", author: "CollegeHoopsHead", avatar: UF3, text: "That margin of victory in the tournament is RARE. UNC is playing a different game right now 💙🏀", time: "4h", likes: 3456, replies: [] },
    ],
  },

  /* ── CLEMSON NATION ── */
  {
    id: "play-clemson-death-valley",
    video: wolfpackSizzleVid,
    creator: { avatar: UF3, name: "Andre Washington", handle: "@andre_deathvalley", following: false },
    nation: "Clemson Nation",
    nationId: "clemson-nation",
    nationLogo: CLEMSON_LOGO,
    caption: "DEATH VALLEY AT NIGHT 🐯🍊 100,000 fans under the lights and THIS is the moment. The Hill, Touchdown Jesus, Howard's Rock — there is NOTHING like a Clemson night game in Memorial Stadium. ALL IN forever. #Clemson #DeathValley #ClemsonFootball",
    likes: 734000,
    comments: 21300,
    shares: 89400,
    sport: "CFB",
    initialComments: [
      { id: "c1", author: "DeathValleyLifer", avatar: UF3, text: "I've been to games in 12 different stadiums. Nothing. NOTHING comes close to Clemson at night. Period.", time: "5h", likes: 8912, replies: [
        { id: "c1r1", author: "ClemsonFaithful_SC", avatar: UF4, text: "The run down the hill alone is a top 5 sports tradition in the entire country. End of discussion.", time: "4h", likes: 3421, replies: [] },
      ]},
      { id: "c2", author: "TigerNation_AllIn", avatar: UF6, text: "Howard's Rock before kickoff hits different when 100K orange-clad fans are losing their minds 🐯🍊", time: "4h", likes: 5234, replies: [] },
      { id: "c3", author: "ACC_StadiumRanker", avatar: UF7, text: "Memorial Stadium at night is simply the greatest venue in college football. The atmosphere cannot be replicated 🍊", time: "3h", likes: 4123, replies: [] },
    ],
  },
  {
    id: "play-clemson-mascot-reaction",
    video: wolfpackTDVid,
    creator: { avatar: UF4, name: "Maria Santos", handle: "@maria_allinclemson", following: false },
    nation: "Clemson Nation",
    nationId: "clemson-nation",
    nationLogo: CLEMSON_LOGO,
    caption: "The sad Clemson Tiger mascot meme goes VIRAL and honestly??? I feel that 😭🐯 But we bounce back EVERY time. Death Valley still standing. Tigers still breathing. We'll be back and the whole country is going to hear us coming. ALL IN 🍊 #Clemson #AllIn",
    likes: 289000,
    comments: 16700,
    shares: 43200,
    sport: "CFB",
    initialComments: [
      { id: "c1", author: "TigerMemeKing", avatar: UF4, text: "The fact that the mascot looked EXACTLY as sad as I felt is the most relatable thing I've ever seen in sports 😭🐯", time: "7h", likes: 9834, replies: [
        { id: "c1r1", author: "ClemsonFan_4ever", avatar: UF3, text: "The mascot knew. He KNEW. 😭😭 still not over it", time: "6h", likes: 4521, replies: [] },
      ]},
      { id: "c2", author: "AllInAlwaysClemson", avatar: UF6, text: "We hurt. But we're Clemson. We come back EVERY time. Death Valley will roar again soon 🐯🍊", time: "6h", likes: 5678, replies: [] },
      { id: "c3", author: "DeathValleyRising", avatar: UF7, text: "You know what? The sad Tiger becoming a meme just means more people are watching us. No bad press. 🐯", time: "5h", likes: 2341, replies: [] },
    ],
  },

  /* ── HOKIE NATION (Virginia Tech) ── */
  {
    id: "play-vt-enter-sandman-acc",
    video: wolfpackGoatVid,
    creator: { avatar: UF5, name: "Diego Ramirez", handle: "@diego_gobblergobble", following: false },
    nation: "Hokie Nation",
    nationId: "hokie-nation",
    nationLogo: HOKIE_LOGO,
    caption: "ENTER SANDMAN 🤘🦃 655K LIKES on TikTok and CLIMBING. The ACC Network posted this and the internet collectively lost its mind. 66,000 people jumping in unison at Lane Stadium is a religious experience. 25 years of this tradition and it NEVER gets old. #HokieNation #EnterSandman #VT",
    likes: 655000,
    comments: 14800,
    shares: 98200,
    sport: "CFB",
    initialComments: [
      { id: "c1", author: "LaneStadiumJumper", avatar: UF5, text: "I've jumped to Enter Sandman literally 47 times and every single one of them gives me full body chills. No exaggeration. 🤘🦃", time: "8h", likes: 11234, replies: [
        { id: "c1r1", author: "HokieForever_VT", avatar: UF6, text: "The 25th anniversary version of this hit different. Everybody felt it.", time: "7h", likes: 4521, replies: [] },
      ]},
      { id: "c2", author: "BlacksburgBound", avatar: UF7, text: "Honestly might be the single greatest atmosphere tradition in all of American sports. I will die on this hill 🤘", time: "7h", likes: 8912, replies: [] },
      { id: "c3", author: "VisitingFan_Terrified", avatar: UF4, text: "Came as a visiting fan. I had never experienced anything like it. I jumped anyway. Lane Stadium converts people.", time: "6h", likes: 6234, replies: [] },
      { id: "c4", author: "MetallicaFan_VT", avatar: UF5, text: "Metallica themselves said Lane Stadium's Enter Sandman is one of the best uses of their song ever. LEGEND STATUS.", time: "5h", likes: 4123, replies: [] },
    ],
  },
  {
    id: "play-vt-enter-sandman-cgd",
    video: wolfpackClipVid,
    creator: { avatar: UF5, name: "Diego Ramirez", handle: "@diego_gobblergobble", following: false },
    nation: "Hokie Nation",
    nationId: "hokie-nation",
    nationLogo: HOKIE_LOGO,
    caption: "College GameDay comes to Blacksburg and the whole world gets to see what we already knew 🤘🦃 Lane Stadium does NOT hold back. The atmosphere at Virginia Tech on a big game Saturday is one of the crown jewels of college football. Hokies NEVER disappoint. #GoHokies #CollegeGameDay #HokieNation",
    likes: 382000,
    comments: 9340,
    shares: 61200,
    sport: "CFB",
    initialComments: [
      { id: "c1", author: "CGD_LaneStadium", avatar: UF3, text: "The look on the College GameDay hosts' faces when Enter Sandman started is PRICELESS. Grown adults shook 🤘🦃", time: "9h", likes: 7823, replies: [] },
      { id: "c2", author: "HowardStreet_Hokie", avatar: UF5, text: "Blacksburg comes ALIVE on game days. The whole town is one massive tailgate before you even get to the stadium 🦃🍻", time: "8h", likes: 5412, replies: [
        { id: "c2r1", author: "VTtailgateKing", avatar: UF6, text: "The pregame atmosphere in that town is a cultural experience that every sports fan should have at least once ❤️🟠", time: "7h", likes: 2134, replies: [] },
      ]},
      { id: "c3", author: "NationalMediaFinally", avatar: UF7, text: "Every time the national media shows up to VT they're completely caught off guard by how intense this fanbase is. We know 🤘", time: "7h", likes: 3456, replies: [] },
    ],
  },

  /* ── WARRIOR NATION ── */
  {
    id: "play-warriors-grandma-kitty",
    video: jarvisVid,
    creator: { avatar: UF6, name: "DeAndre Brooks", handle: "@deandre_dubnation", following: false },
    nation: "Warrior Nation",
    nationId: "warrior-nation",
    nationLogo: WARRIORS_LOGO,
    caption: "Grandma Kitty tracking every Steph Curry game in her handwritten notebook is the PUREST thing on the internet 🏀💙💛 86 years old and not missing a single stat. This is what real Dub Nation fandom looks like. @mspanks this changed my life. #DubNation #GrandmaKitty #Curry #Warriors",
    likes: 1200000,
    comments: 34100,
    shares: 218000,
    sport: "NBA",
    initialComments: [
      { id: "c1", author: "GrandmaKittyFan", avatar: UF6, text: "She tracks EVERY game manually in a notebook. Every stat. Every moment. This woman is the GOAT Warriors fan and it's not even close 🥹💙💛", time: "6h", likes: 23412, replies: [
        { id: "c1r1", author: "DubNation_OG", avatar: UF7, text: "Steph saw this and said she inspired him. Grandma Kitty is officially part of the Warriors family 🏆💙", time: "5h", likes: 11234, replies: [] },
      ]},
      { id: "c2", author: "CurryNotebook_Fan", avatar: UF1, text: "I need this notebook published as a book immediately. I will buy 10 copies. 💙💛📓", time: "5h", likes: 15891, replies: [] },
      { id: "c3", author: "ChaseCenter_Energy", avatar: UF2, text: "This is why Dub Nation is the greatest fanbase in basketball. ALL kinds of fans. All ages. All in. 💙💛", time: "4h", likes: 8234, replies: [] },
      { id: "c4", author: "86YearsOfHoops", avatar: UF6, text: "She's been alive for 86 years and chose to spend them tracking Steph Curry games. Absolute icon. 👑", time: "3h", likes: 12341, replies: [] },
    ],
  },
  {
    id: "play-warriors-night-night",
    video: marthaVid,
    creator: { avatar: UF7, name: "Ryan Kowalski", handle: "@ryan_dubnation", following: false },
    nation: "Warrior Nation",
    nationId: "warrior-nation",
    nationLogo: WARRIORS_LOGO,
    caption: "NIGHT NIGHT 🌙💙💛 Steph Curry. Game 7. Houston. 14 fourth-quarter points. The celebration that broke the internet. 'I'm a winner' — three words that sum up a DYNASTY. Nobody. Does. It. Like. Curry. #DubNation #NightNight #Curry #Warriors #Playoffs",
    likes: 892000,
    comments: 26700,
    shares: 143000,
    sport: "NBA",
    initialComments: [
      { id: "c1", author: "NightNight_Bay", avatar: UF7, text: "He waited 14 fourth-quarter points to pull out the Night Night. He KNEW what he was doing. Ice in his veins 💙💛", time: "4h", likes: 18923, replies: [
        { id: "c1r1", author: "CurryCloseOut", avatar: UF6, text: "The timing of that celebration was calculated. Steph doesn't do anything by accident. Pure class and skill 🏆", time: "3h", likes: 8721, replies: [] },
      ]},
      { id: "c2", author: "Game7Legacy_GSW", avatar: UF1, text: "When Steph Curry decides a series is over, the series is OVER. Just accept your fate at that point 😤💙", time: "3h", likes: 12341, replies: [] },
      { id: "c3", author: "WarriorsWay_Always", avatar: UF2, text: "4 championships. All-time 3-point record. Game 7 heroics. Steph Curry is the most extraordinary basketball player I've ever watched 💙💛", time: "2h", likes: 9834, replies: [] },
    ],
  },

  /* ── LAKER NATION ── */
  {
    id: "play-lakers-lebron-song",
    video: ehlersVid,
    creator: { avatar: UF8, name: "Miguel Vargas", handle: "@miguel_lakeshow", following: false },
    nation: "Laker Nation",
    nationId: "laker-nation",
    nationLogo: LAKERS_LOGO,
    caption: "6.8 MILLION VIEWS 😭💜💛 @OkaySpade made a 35-second LeBron tribute song with 100 followers and the internet ADOPTED it. 'LeBron LeBron LeBron James' is now permanently in my brain and I am at peace with that. The man surpassed 50,000 career points and the fans delivered 🙏 #LakeShow #LeBron #Lakers",
    likes: 6800000,
    comments: 187000,
    shares: 934000,
    sport: "NBA",
    initialComments: [
      { id: "c1", author: "OkaySpade_Fan", avatar: UF8, text: "He had 100 followers and wrote this song just because he loves LeBron. Started with nothing. Now the whole internet knows his name. This is the power of sports 🥹💜💛", time: "8h", likes: 89234, replies: [
        { id: "c1r1", author: "LeBronGlazingNation", avatar: UF6, text: "Vincent Jordan is a real one. The song slaps harder every time I hear it. Pure love for the GOAT 👑", time: "7h", likes: 34521, replies: [] },
      ]},
      { id: "c2", author: "50K_PointsLater", avatar: UF7, text: "50,000 career points and a fan-made viral song. LeBron James is literally a cultural force of nature 💜💛👑", time: "7h", likes: 67891, replies: [] },
      { id: "c3", author: "CryptoCom_Faithful", avatar: UF8, text: "Crypto.com Arena was chanting this song live at the next home game after it went viral. The full circle moment 💜🏀", time: "6h", likes: 45123, replies: [] },
      { id: "c4", author: "LakeShowForever", avatar: UF1, text: "The best sports fans in the world make the best fan content in the world. Laker Nation never misses 💜💛", time: "5h", likes: 31234, replies: [] },
    ],
  },
  {
    id: "play-lakers-lebron-legacy",
    video: stankoven1Vid,
    creator: { avatar: UF8, name: "Miguel Vargas", handle: "@miguel_lakeshow", following: false },
    nation: "Laker Nation",
    nationId: "laker-nation",
    nationLogo: LAKERS_LOGO,
    caption: "LeBron James. 25 seasons. Still averaging 29 points. Still dropping dimes. Still making clutch plays in the fourth quarter. The 'Second Decision' to stay and keep chasing history was the right call and EVERYONE can see it now 👑💜💛 #LeBron #LakeShow #Lakers #GOAT",
    likes: 2340000,
    comments: 78900,
    shares: 412000,
    sport: "NBA",
    initialComments: [
      { id: "c1", author: "SecondDecision_Fan", avatar: UF8, text: "He chose to stay. He chose LA. He chose to chase history in a Lakers jersey. The greatest second decision in sports 👑💜", time: "9h", likes: 45123, replies: [
        { id: "c1r1", author: "LakersOrDie_LA", avatar: UF6, text: "And he delivered. Chip in year 1. Records in year 25. The man is UNPRECEDENTED 💜💛🏆", time: "8h", likes: 18934, replies: [] },
      ]},
      { id: "c2", author: "KingJamesStats", avatar: UF7, text: "No player in NBA history has maintained this level of production this deep into their career. LeBron James defies biology 😤💜💛", time: "8h", likes: 34512, replies: [] },
      { id: "c3", author: "CryptoComRoars", avatar: UF8, text: "I was there for his 50K point night and I will NEVER forget that building shaking. Lakers fans showed out 💜💛", time: "7h", likes: 23421, replies: [] },
    ],
  },

  /* ── NC STATE WOLFPACK (Ripken the Bat Dog!) ── */
  {
    id: "play-ripken-kicking-tee",
    video: wolfpackClipVid,
    creator: { avatar: UF9, name: "Travis Sullivan", handle: "@travis_gopack", following: false },
    nation: "Wolfpack Football Nation",
    nationId: "wolfpack-football-nation",
    nationLogo: WOLFPACK_AVATAR,
    caption: "RIPKEN THE BAT DOG IS THE GOAT 🐕🔴⬜ 269K followers. 8.8 MILLION likes. This black lab retrieves kicking tees at NC State games and the internet is OBSESSED. And honestly? Same. Same. #GoPack #Ripken #NCState #WolfpackNation",
    likes: 8800000,
    comments: 234000,
    shares: 1200000,
    sport: "CFB",
    initialComments: [
      { id: "c1", author: "RipkenFanAccount", avatar: UF9, text: "He sprints out there after every kickoff SO SERIOUSLY. He has a job to do and he TAKES IT SERIOUSLY. This is professionalism. This is passion. 🐕🔴", time: "6h", likes: 124512, replies: [
        { id: "c1r1", author: "PackFan_Dog_Lover", avatar: UF10, text: "The way he trots back so PROUD after retrieving the tee is the most wholesome thing in all of sports 🥹🐕", time: "5h", likes: 56234, replies: [] },
      ]},
      { id: "c2", author: "WolfpackMascot_Alt", avatar: UF9, text: "Carter-Finley has a Lab mix as the unofficial 6th starter and the crowd LOSES IT every time he runs out 😭🔴⬜", time: "5h", likes: 89123, replies: [] },
      { id: "c3", author: "NCState_Ripken_Army", avatar: UF10, text: "8.8 million likes is more than most NFL teams get on their content. RIPKEN IS A SUPERSTAR 🐕🌟", time: "4h", likes: 67891, replies: [] },
      { id: "c4", author: "DurhamBullsFan", avatar: UF9, text: "He also retrieves bats for the Durham Bulls. The most versatile athlete in NC sports history 🐕⚾🏈", time: "3h", likes: 45123, replies: [] },
    ],
  },
  {
    id: "play-ripken-game-day",
    video: wolfpackGoatVid,
    creator: { avatar: UF10, name: "Raj Patel", handle: "@raj_gopack", following: false },
    nation: "Wolfpack Football Nation",
    nationId: "wolfpack-football-nation",
    nationLogo: WOLFPACK_AVATAR,
    caption: "Ripken entering Carter-Finley Stadium on game day 🐕🔴⬜ The crowd reaction to THIS DOG is bigger than most player introductions. He is the heart and soul of Wolfpack football whether the coaches admit it or not. GO PACK GO RIPKEN 🐺🐕 #GoPack #Ripken #NCState",
    likes: 4200000,
    comments: 112000,
    shares: 678000,
    sport: "CFB",
    initialComments: [
      { id: "c1", author: "CarterFinley_Dog", avatar: UF10, text: "The section that's closest to where Ripken comes out starts SCREAMING before he even gets on the field. Pavlovian at this point 🐕🔴", time: "7h", likes: 78912, replies: [] },
      { id: "c2", author: "RipkenProtectionSquad", avatar: UF9, text: "If anything happens to Ripken the entire state of North Carolina goes into mourning. He is a protected asset. 🐕❤️", time: "6h", likes: 112341, replies: [
        { id: "c2r1", author: "NCState_Ripken_Media", avatar: UF10, text: "The NC State athletic department knows exactly what they have. Ripken gets his own PR budget at this point 😂🐕", time: "5h", likes: 45678, replies: [] },
      ]},
      { id: "c3", author: "WolfpackAndPawPackFan", avatar: UF9, text: "The most universally beloved figure in NC sports is a black lab. And that is PERFECT. 🐕🔴⬜", time: "5h", likes: 56234, replies: [] },
    ],
  },
  {
    id: "play-ripken-carter-finley",
    video: wolfpackSizzleVid,
    creator: { avatar: UF9, name: "Travis Sullivan", handle: "@travis_gopack", following: false },
    nation: "Wolfpack Football Nation",
    nationId: "wolfpack-football-nation",
    nationLogo: WOLFPACK_AVATAR,
    caption: "Ripken and the Red Sea 🐕🔴⬜ When 57,000 Pack fans and one very good boy are all in it together you just KNOW the vibes are immaculate. Carter-Finley roaring. Wolfpack rolling. Ripken retrieving. This is what Saturday was made for. #GoPack #WolfpackNation #Ripken #NCState",
    likes: 2800000,
    comments: 89400,
    shares: 445000,
    sport: "CFB",
    initialComments: [
      { id: "c1", author: "RedSea_Saturday", avatar: UF10, text: "Carter-Finley full Red Sea + Ripken on the field = the most purely joyful sporting moment you can experience 🔴⬜🐕", time: "8h", likes: 67812, replies: [
        { id: "c1r1", author: "PackPride_ForLife", avatar: UF9, text: "Tailgate starts at 9am, Ripken comes out at kickoff, Red Sea goes crazy — perfect Saturday every time 🔴🐕", time: "7h", likes: 23451, replies: [] },
      ]},
      { id: "c2", author: "GoPack_Always_Rally", avatar: UF3, text: "The coolest part is Ripken doesn't care about any of it. He just wants to get the tee. Pure. Perfect. 🐕🏈", time: "7h", likes: 45123, replies: [] },
      { id: "c3", author: "NC_BlackLab_Nation", avatar: UF10, text: "Black lab owners across North Carolina have never felt more represented at a sporting event 🐕❤️🔴", time: "6h", likes: 34512, replies: [] },
    ],
  },

  /* ── DUKE BASKETBALL (extra) ── */
  {
    id: "play-duke-flagg-tournament",
    video: dukeInterview20Vid,
    creator: { avatar: UF11, name: "Nicole Chen", handle: "@nicole_dukeblue", following: false },
    nation: "Duke Basketball Nation",
    nationId: "duke-basketball-nation",
    nationLogo: DUKE_AVATAR,
    caption: "Cooper Flagg in the 2025 NCAA Tournament was DIFFERENT 🏀💙 Elite Eight. Monster performance vs Alabama. The whole basketball world watching. And he just… delivered. Like he'd done it a hundred times. The Duke era of Cooper Flagg is everything. #GoDuke #CooperFlagg #MarchMadness #CameronCrazies",
    likes: 487000,
    comments: 13200,
    shares: 67800,
    sport: "CBB",
    initialComments: [
      { id: "c1", author: "CameronCrazy_NC", avatar: UF11, text: "Watching him in March was like watching Michael Jordan in his prime except he's 18 and it only gets BETTER from here 💙🏀", time: "5h", likes: 12341, replies: [
        { id: "c1r1", author: "Duke_BlueBlood", avatar: UF12, text: "The composure he shows under pressure is genuinely generational. Duke fans are SO lucky to have witnessed this 💙", time: "4h", likes: 5678, replies: [] },
      ]},
      { id: "c2", author: "KVille_Legendary", avatar: UF12, text: "Camped out in K-Ville for two weeks this season and EVERY moment was worth it for what we witnessed 🏕️💙🏀", time: "4h", likes: 8912, replies: [] },
      { id: "c3", author: "BlueDevilForever", avatar: UF11, text: "He's going to be the #1 pick and every Duke fan will watch him in the NBA knowing we saw the beginning. Special. 💙", time: "3h", likes: 6234, replies: [] },
    ],
  },
  {
    id: "play-duke-mavericks-song",
    video: dukeInterview0Vid,
    creator: { avatar: UF12, name: "Jason Whitfield", handle: "@jason_cameroncrazy", following: false },
    nation: "Duke Basketball Nation",
    nationId: "duke-basketball-nation",
    nationLogo: DUKE_AVATAR,
    caption: "Man on the Mavericks 🏀💙 @CooperFlaggLover posted this MJ parody and it hit 1 MILLION views overnight. Dallas gets the #1 pick and Duke fans get a banger. Win-win. We watched him grow in Cameron Indoor and we'll watch him win rings in Dallas. Always a Blue Devil. #GoDuke #CooperFlagg #Mavericks #CameronIndoor",
    likes: 1100000,
    comments: 28400,
    shares: 134000,
    sport: "CBB",
    initialComments: [
      { id: "c1", author: "ManOnTheMavericks", avatar: UF12, text: "The parody lyrics are PERFECT. 'Man in the Mirror' to 'Man on the Mavericks' is the most creative thing Duke fans have ever produced and the bar was already high 💙😂", time: "6h", likes: 23412, replies: [
        { id: "c1r1", author: "MJParody_Approved", avatar: UF11, text: "If Michael Jackson could've seen this he would've nodded. Respectfully 💙🏀", time: "5h", likes: 8921, replies: [] },
      ]},
      { id: "c2", author: "CooperFlaggLover_Fan", avatar: UF12, text: "100 followers to 1 million views. This is the power of Cooper Flagg energy. The whole internet caught Duke fever 💙🔵", time: "5h", likes: 15234, replies: [] },
      { id: "c3", author: "Dallas_DukeConn", avatar: UF11, text: "Dallas just acquired the most exciting young player in basketball. Mavericks Nation and Duke Nation united 💙💙", time: "4h", likes: 9123, replies: [] },
      { id: "c4", author: "Cameron_Always", avatar: UF12, text: "We'll always claim him. Once a Blue Devil, always a Blue Devil. Go Cooper Go 💙🏀", time: "3h", likes: 7234, replies: [] },
    ],
  },
];

export function formatCount(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return String(n);
}
