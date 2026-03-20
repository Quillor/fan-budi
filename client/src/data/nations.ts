import {
  sizzleVid, dukeInterview0Vid, dukeInterview20Vid,
  wolfpackClipVid, wolfpackSizzleVid, wolfpackGoatVid, wolfpackTDVid,
} from "@/lib/videoAssets";

export interface NationPollOption {
  label: string;
  votes: number;
}

export interface NationPollData {
  options: NationPollOption[];
  totalVotes: number;
  userVotedIndex?: number;
  closed?: boolean;
  winnerIndex?: number;
}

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
  poll?: NationPollData;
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

const CANIAC_IMGS = [
  "https://media.d3.nhle.com/image/private/t_ratio16_9-size20/f_auto/prd/dotkhskak5gy65qwcisv.jpg",
  "https://media.d3.nhle.com/image/private/t_ratio16_9-size20/f_png/prd/qv8iy680alamizkf4dfz.png",
  "https://media.d3.nhle.com/image/private/t_ratio16_9-size20/f_auto/v1767046825/prd/juufhf5ldc5qsbiugc1d.jpg",
  "https://media.d3.nhle.com/image/private/t_ratio16_9-size30/f_auto/prd/ehdgkjuefofghf9nwdo3.jpg",
  "https://media.d3.nhle.com/image/private/t_ratio16_9-size30/f_auto/prd/euwskixtwjtc3iyasqjx.jpg",
  "https://media.d3.nhle.com/image/private/t_ratio16_9-size30/f_auto/prd/tmirlrsdkyehsgsv72n5.jpg",
  "https://media.d3.nhle.com/image/private/t_ratio16_9-size30/f_auto/prd/jfbaoaayc5tuvujctd21.jpg",
  "https://media.d3.nhle.com/image/private/t_ratio16_9-size30/f_auto/prd/gieqjlnsnm6p5tkp0grd.jpg",
];

const CALGARY_IMGS = [
  "https://media.d3.nhle.com/image/private/t_ratio16_9-size20/f_png/prd/tzrndwrhmhy4mtqn7mah.png",
  "https://media.d3.nhle.com/image/private/t_ratio16_9-size20/f_png/prd/hpqt9adgrm3bk7eaey3o.png",
  "https://media.d3.nhle.com/image/private/t_ratio16_9-size20/f_auto/prd/ycaadt05vyy2fpuvow85.jpg",
  "https://media.d3.nhle.com/image/private/t_ratio16_9-size20/f_auto/v1773583324/prd/jfgeor8er5lwpfyymfam.jpg",
  "https://media.d3.nhle.com/image/private/t_ratio16_9-size20/f_auto/prd/uq4zmxsn5t7vauqvak9n.jpg",
  "https://media.d3.nhle.com/image/private/t_ratio16_9-size20/f_auto/prd/zholx2ka9ubyzrqmkpsd.jpg",
  "https://media.d3.nhle.com/image/private/t_ratio16_9-size20/f_auto/prd/qprjwxbmbuk95celul6f.jpg",
  "https://media.d3.nhle.com/image/private/t_ratio16_9-size20/f_auto/prd/j8jnnp8vxlebsleh1dqa.jpg",
];

const DUKE_IMGS = [
  "https://npr.brightspotcdn.com/dims4/default/1978d7b/2147483647/strip/true/crop/4177x2786+0+0/resize/880x587!/quality/90/?url=http%3A%2F%2Fnpr-brightspot.s3.amazonaws.com%2F94%2F99%2F2d0f908a4fc0a80922652b572d28%2Fap26071863851028.jpg",
  "https://images.sidearmdev.com/resize?url=https%3A%2F%2Fdxbhsrqyrr690.cloudfront.net%2Fsidearm.nextgen.sites%2Fgoduke.com%2Fimages%2F2025%2F1%2F10%2F2024-25_MBB_vs_Pitt_-_Flagg_dunk1_16x9.jpg&height=300&type=webp",
  "https://images.sidearmdev.com/resize?url=https%3A%2F%2Fdxbhsrqyrr690.cloudfront.net%2Fsidearm.nextgen.sites%2Fgoduke.com%2Fimages%2F2024%2F12%2F9%2F2024_Duke_MBB_Louisville_Game_12-08-158.jpg&height=300&type=webp",
  "https://images.sidearmdev.com/resize?url=https%3A%2F%2Fdxbhsrqyrr690.cloudfront.net%2Fsidearm.nextgen.sites%2Fgoduke.com%2Fimages%2F2024%2F12%2F6%2F20241122_ams_bx4_0442_16x9.jpg&height=300&type=webp",
  "https://images.sidearmdev.com/resize?url=https%3A%2F%2Fdxbhsrqyrr690.cloudfront.net%2Fsidearm.nextgen.sites%2Fgoduke.com%2Fimages%2F2024%2F11%2F4%2F041A0311_16x9web.jpg&height=300&type=webp",
  "https://images.sidearmdev.com/resize?url=https%3A%2F%2Fdxbhsrqyrr690.cloudfront.net%2Fsidearm.nextgen.sites%2Fgoduke.com%2Fimages%2F2026%2F3%2F19%2F041A9735_1hR8l.jpeg&height=340&type=webp",
  "https://a.espncdn.com/combiner/i?img=/photo/2024/0330/r1311720_608x342_16-9.jpg&w=220",
];

const TARHEEL_IMGS = [
  "https://cdn.abcotvs.com/dip/images/18738063_031926-wtvd-unc-vcu-clean-1-img.jpg",
  "https://images.sidearmdev.com/resize?url=https%3A%2F%2Fdxbhsrqyrr690.cloudfront.net%2Fsidearm.nextgen.sites%2Func.sidearmsports.com%2Fimages%2F2026%2F1%2F24%2FWilson-C_atVirginia_MaggieHobson_2G5A5368a_9Ntpy.jpg&height=340&type=webp",
  "https://images.sidearmdev.com/resize?url=https%3A%2F%2Fdxbhsrqyrr690.cloudfront.net%2Fsidearm.nextgen.sites%2Func.sidearmsports.com%2Fimages%2F2026%2F2%2F7%2FWilson_Caleb.du.34.jpg&height=340&type=webp",
  "https://images.sidearmdev.com/resize?url=https%3A%2F%2Fdxbhsrqyrr690.cloudfront.net%2Fsidearm.nextgen.sites%2Func.sidearmsports.com%2Fimages%2F2026%2F2%2F21%2FVeesaar-H_atSyracuse_MaggieHobsonPhoto_2G5A4806a_rXOql.jpg&height=340&type=webp",
  "https://images.sidearmdev.com/resize?url=https%3A%2F%2Fdxbhsrqyrr690.cloudfront.net%2Fsidearm.nextgen.sites%2Func.sidearmsports.com%2Fimages%2F2026%2F3%2F18%2F20260318_NorthCarolina_Pregame.jpg&height=340&type=webp",
];

const WOLFPACK_IMGS = [
  "https://dxbhsrqyrr690.cloudfront.net/sidearm.nextgen.sites/gopack.com/images/2025/11/30/MWJ_0275.jpg",
  "https://images.sidearmdev.com/crop?url=https%3A%2F%2Fd1qkubt1nbt8w1.cloudfront.net%2Fimages%2F2026%2F3%2F12%2FDSC09435A.jpg&width=1044&height=587&type=webp",
  "https://images.sidearmdev.com/crop?url=https%3A%2F%2Fd1qkubt1nbt8w1.cloudfront.net%2Fimages%2F2025%2F12%2F16%2FEntrancegreat1CAMP_Anta_.jpg&width=720&height=405&type=webp",
  "https://images.sidearmdev.com/crop?url=https%3A%2F%2Fdxbhsrqyrr690.cloudfront.net%2Fsidearm.nextgen.sites%2Fgopack.com%2Fimages%2F2025%2F12%2F3%2Fncsu-eaf02f18-543c-4068-aa5f-55355706955b.jpg&width=540&height=304&type=webp",
  "https://images.sidearmdev.com/crop?url=https%3A%2F%2Fd1qkubt1nbt8w1.cloudfront.net%2Fimages%2F2026%2F2%2F18%2FATH_PostGrad_ACC_Scholarship_01.jpg&width=720&height=405&type=webp",
  "https://images.sidearmdev.com/crop?url=https%3A%2F%2Fd1qkubt1nbt8w1.cloudfront.net%2Fimages%2F2026%2F3%2F4%2FFootballThemeDays_Sidearm.png&width=720&height=405&type=webp",
];

const CLEMSON_IMGS = [
  "https://clemsontigers.com/imgproxy/n5zF1ITLri4Uh-69KDOq12A3WWhT_-4bQk3M6STkJOA/rs:fit:1980:0:0:0/g:ce:0:0/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2NsZW1zb250aWdlcnMtY29tLzIwMjUvMTIvQWRhbVJhbmRhbGxfRExQNDkwNzYuanBn.jpg",
  "https://clemsontigers.com/imgproxy/-3Of0x42hikZWsFznw4c24td92Rd4U7aENDk4vVrDEU/rs:fit:1980:0:0:0/g:ce:0:0/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2NsZW1zb250aWdlcnMtY29tLzIwMjUvMTEvRGVmZW5zZV9ETFAyNDA2OS5qcGc.jpg",
  "https://clemsontigers.com/imgproxy/4y_5sGaV__RCWytr4PKf9Yv5ct50wulUa8SXSeDLnoE/rs:fit:1980:0:0:0/g:ce:0:0/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2NsZW1zb250aWdlcnMtY29tLzIwMjUvMTEvRmllbGRfTUpLXzA3OTk3LXNjYWxlZC5qcGc.jpg",
  "https://clemsontigers.com/imgproxy/speFs0PenXzB792KOUuPJgnJsHh-IRnUzMXtnPGnyj8/rs:fit:1980:0:0:0/g:ce:0:0/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2NsZW1zb250aWdlcnMtY29tLzIwMjUvMTEvTWVtb3JpYWxTdGFkaXVtX01KS18wODAyNy1zY2FsZWQuanBn.jpg",
  "https://clemsontigers.com/imgproxy/KHe-WzduyisLOlRPFJ-f8wFByvL0qZ_yhBTtsKUAq5c/rs:fit:1980:0:0:0/g:ce:0:0/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2NsZW1zb250aWdlcnMtY29tLzIwMjUvMTEvTWVtb3JpYWxTdGFkaXVtX01KS18wODAxNC1zY2FsZWQuanBn.jpg",
  "https://clemsontigers.com/imgproxy/jRkkSoy-vsn8qO6ezdCZ0JyoRzHKbWwYIW-yGllkp-k/rs:fit:1980:0:0:0/g:ce:0:0/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2NsZW1zb250aWdlcnMtY29tLzIwMjUvMTEvRmxhZ3NfTUpLXzA4MDY3LXNjYWxlZC5qcGc.jpg",
];

const HOKIE_IMGS = [
  "https://hokiesports.com/imgproxy/UjVOqwFSw1r3atRqnh5tSn4o_cyIvAv6eOFMJgXqLdI/rs:fit:1980:0:0:0/g:ce:0:0/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL3ZpcmdpbmlhdGVjaC1wcm9kLzIwMjQvMDUvMjQvbXFXMXhDN21jTVRmSjVlSXU1OWhQYk9mbTNYUE1lQWpMMWZ6c0t2cS5wbmc.png",
  "https://hokiesports.com/imgproxy/q_K9Llx-0hXhEI9ic-ON-kSXWAhR2WIL_wtM713I6qQ/rs:fit:1980:0:0:0/g:ce:0:0/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL3ZpcmdpbmlhdGVjaC1wcm9kLzIwMjYvMDMvMTcvWUZ6WThmTGxVVktpOFBLNHVpSWpIM2pyOHVJVXFwMVFHUlMzM2VQOS5qcGc.jpg",
  "https://hokiesports.com/imgproxy/WpzcKiTVckcia1Q2R3nP9exbkH7nlazA4ft-WuljgzQ/rs:fit:1980:0:0:0/g:ce:0:0/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL3ZpcmdpbmlhdGVjaC1wcm9kLzIwMjYvMDIvMjYvZ3FucllJVWJaWWNCQ2szZWM0SXNHY1ZXMElUenhuNFBlS3hsaEZQVS5qcGc.jpg",
  "https://hokiesports.com/imgproxy/QOvA5xNm1D4rIyt8PZ3gLR0pO_J26sFgtE1Sv9Cr-3E/rs:fit:1980:0:0:0/g:ce:0:0/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL3ZpcmdpbmlhdGVjaC1wcm9kLzIwMjUvMTIvMDMvbEowVEhKU2o2YU1kbE96dkZna0RiV2xuaWNseUdMRTNxRzk5QzRiWC5qcGc.jpg",
  "https://hokiesports.com/imgproxy/XBHleLPmhc19TPhdfs6r8YWGbsHMhuyp0NOP8bfZy54/rs:fit:1980:0:0:0/g:ce:0:0/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL3ZpcmdpbmlhdGVjaC1wcm9kLzIwMjUvMTAvMjcvMlNwZ2NuM2UwTGNubEN0WE5JdkxITkg2andQNHFuUkJaYXRRM1pBUC5qcGc.jpg",
  "https://hokiesports.com/imgproxy/SZeIsMqJsSZAWB_33pYpYQUYIHY0WF43lpOjFoXE-2Y/rs:fit:1980:0:0:0/g:ce:0:0/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL3ZpcmdpbmlhdGVjaC1wcm9kLzIwMjUvMTAvMjQvWW15VTFXcktFWjkzZGI5RFBabmF2NmYwZjh2amZETXZPZDlQTVVPZS5qcGc.jpg",
];

const WARRIOR_IMGS = [
  "https://cdn.nba.com/teams/uploads/sites/1610612744/2026/03/feat-image-recap-20260318.png",
  "https://cdn.nba.com/teams/uploads/sites/1610612744/2026/01/feat-image-all-star-starter-20260119.png",
  "https://assets.newsweek.com/wp-content/uploads/2026/03/GettyImages-2257143725.jpg?w=1600&quality=80&webp=1",
  "https://cdn.nba.com/teams/uploads/sites/1610612744/2025/09/GettyImages-2237910000.jpg?im=Resize=(1920",
  "https://cdn.nba.com/teams/uploads/sites/1610612744/2025/09/GettyImages-2237909648.jpg?im=Resize=(1920",
  "https://cdn.nba.com/teams/uploads/sites/1610612744/2025/09/GettyImages-2237909860.jpg?im=Resize=(1920",
  "https://cdn.nba.com/teams/uploads/sites/1610612744/2025/09/GettyImages-2237909734.jpg?im=Resize=(1920",
  "https://cdn.nba.com/teams/uploads/sites/1610612744/2025/09/GettyImages-2237909966.jpg?im=Resize=(1920",
];

const LAKER_IMGS = [
  "https://cdn.nba.com/teams/uploads/sites/1610612747/2026/03/GettyImages-2262903717.jpg",
  "https://cdn.nba.com/teams/uploads/sites/1610612747/2026/03/2526_lal_mktg_potw_doncic_4x5_mar2026_1130x635.jpg",
  "https://cdn.nba.com/teams/uploads/sites/1610612747/2024/11/GettyImages-2252297254.jpg?im=Resize=(1920",
  "https://cdn.nba.com/teams/uploads/sites/1610612747/2024/11/GettyImages-2252803934.jpg?im=Resize=(1920",
  "https://cdn.nba.com/teams/uploads/sites/1610612747/2025/02/GettyImages-2259283312.jpg?im=Resize=(1920",
  "https://cdn.nba.com/teams/uploads/sites/1610612747/2024/11/GettyImages-2259803021.jpg?im=Resize=(1920",
  "https://cdn.nba.com/teams/uploads/sites/1610612747/2024/11/GettyImages-2246849951.jpg?im=AspectCrop=(3,4",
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
  "CHEATERS NEVER WIN! Let's go Canes! 🏒🔴",
  "Andrei Svechnikov with another absolute sniper tonight. This guy is special. 🚨",
  "PNC Arena was ELECTRIC last night. Best crowd of the season by far. Canes fans never disappoint!",
  "Sebastian Aho has been on another level this season. The Finnish Fury is unstoppable right now 🏒",
  "Rod Brind'Amour is the best coach in the NHL, no debate. His system wins championships.",
  "That second period was something special. The Canes' forecheck is suffocating opposing teams.",
  "3-2 in OT and PNC Arena ERUPTS. That's why we show up every single night. #LetsGoCanes 🔴🖤",
  "The penalty kill unit this year is absolutely ELITE. Two straight short-handed kills to close out the period. 💪",
  "Carolina vs Tampa Bay rivalry is heating up again. Buckle up, Canes fans!! 🔥",
  "Jaccob Slavin quietly putting together a Norris Trophy-caliber season. Most underrated D-man in the NHL.",
  "New arrivals at the Canes Team Store - I need that new jersey immediately. 🏒❤️",
  "Road trip to Tampa next week — who's coming? Traveling Caniacs represent! 🔴",
  "Frederik Andersen looked absolutely SHARP tonight. Back to his very best form. 💪 #LetsGoCanes",
  "PNC Arena sellout streak continues! The home crowd advantage is completely REAL. 🔥",
  "Martin Nečas is criminally underrated. Two goals and an assist tonight and still gets slept on.",
  "3rd period comeback. We never stop believing. That's what Canes hockey is all about. ❤️🖤",
  "The Canes farm system is absolutely stacked. Wait until you see what's coming up from the AHL.",
  "Back-to-back games and the Canes look FRESHER than their opponents. Depth wins championships.",
  "Jordan Staal playing through injuries and still putting up points. The definition of a warrior. #Canes",
  "Power play was cooking tonight. 3 for 4 on the man advantage. Yes please! ⚡🔴",
  "To everyone who doubted us in October... just check the standings now. 😏 #LetsGoCanes",
  "The Hart race is real this year. Aho for Hart Trophy? The numbers absolutely say yes. 📊",
  "Anyone remember the 5-goal first period last season? Tonight felt just like that. 🔥🔥🔥",
  "Game seven vibes every single night at PNC. These fans are truly EVERYTHING. ❤️🖤",
  "Ehlers on Aho's wing has been absolutely LETHAL. Best line combo in Brind'Amour's tenure so far.",
];

const CANIAC_OVERRIDES: Record<number, Partial<NationPost>> = {
  2: {
    text: "Who wins tonight? Canes vs Flames — cast your vote!",
    image: undefined,
    poll: {
      options: [
        { label: "Hurricanes", votes: 1247 },
        { label: "Flames", votes: 891 },
      ],
      totalVotes: 2138,
      winnerIndex: 0,
      closed: true,
    },
  },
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
  7: {
    text: "Best Canes acquisition this season?",
    image: undefined,
    poll: {
      options: [
        { label: "Nikolaj Ehlers", votes: 3102 },
        { label: "K'Andre Miller", votes: 1854 },
        { label: "Mikko Rantanen", votes: 2411 },
      ],
      totalVotes: 7367,
      userVotedIndex: 0,
    },
  },
  15: {
    text: "Canes Cup chances this year?",
    image: undefined,
    poll: {
      options: [
        { label: "Winning it all 🏆", votes: 4521 },
        { label: "Conference finals", votes: 2103 },
        { label: "Second round exit", votes: 890 },
        { label: "Too early to tell", votes: 1654 },
      ],
      totalVotes: 9168,
    },
  },
  20: {
    text: "Greatest Canes player of all time?",
    image: undefined,
    poll: {
      options: [
        { label: "Rod Brind'Amour", votes: 5230 },
        { label: "Eric Staal", votes: 3120 },
        { label: "Sebastian Aho", votes: 4890 },
        { label: "Cam Ward", votes: 2150 },
      ],
      totalVotes: 15390,
      winnerIndex: 0,
      closed: true,
    },
  },
  25: {
    text: "Home ice advantage — does PNC Arena matter in the playoffs?",
    image: undefined,
    poll: {
      options: [
        { label: "Absolutely, Caniacs are the X-factor", votes: 6712 },
        { label: "Helps but not decisive", votes: 2045 },
      ],
      totalVotes: 8757,
      userVotedIndex: 0,
    },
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
  "Pack defense is looking NASTY this season. Sacks, picks, and chaos — exactly what we need. GO PACK! 🐺",
  "Carter-Finley Stadium sold out again. Nothing like a Wolfpack home game in October. Red sea!",
  "This offense has looked completely different with the new OC. No more conservative playcalling. Let's ride!",
  "Wolfpack run game is just UNSTOPPABLE right now. 200+ yards on the ground two weeks in a row. 🐺🔴",
  "Homecoming weekend at Carter-Finley is always something special. See you all in the red sea! 🔴⬜",
  "The Pack pass rush is completely disruptive right now. Three sacks in the first quarter alone. 💪",
  "State's defensive coordinator deserves way more credit. Scheme has been elite all season long.",
  "Red and white everywhere at Kenan Memorial today. Road Wolfpack fans showed OUT. 🐺 GO PACK!",
  "NC State is going bowling again! Third straight year. Pack Pride never fades. 🏈🔴⬜",
  "The OL this year is a UNIT. Our QB had all day to throw tonight. Beautiful football.",
  "Pack special teams just changed the game. That blocked punt was absolutely MASSIVE. 🐺💥",
  "Rivalry week is coming up. Wolfpack vs UNC is always the best game of the year. PACK UP! 🐺",
  "Recruiting class is shaping up to be spectacular. The future of Wolfpack football is bright! 🔴",
  "Carter-Finley at night under the lights hits different. Greatest atmosphere in college football.",
  "This defense just held a top-10 offense to 10 points. INCREDIBLE performance! 🐺🔴⬜",
  "Pack Nation road warriors traveled 4 hours to support the team today. That's TRUE Pack Pride.",
  "New uniforms looking FRESH this season. Red and white with those chrome helmets 🤩 #WolfpackNation",
  "State's tight end is going to be a first-round pick. The kid is completely unguardable. Watch.",
  "The Pack is peaking at the right time. Championship window is OPEN. Believe. 🐺🏆",
  "Nothing better than watching the Pack put up 45 on a ranked team at home. THIS is Wolfpack football.",
  "Coaching staff making all the right adjustments at halftime. Down 14, win 28-21. That's called COACHING.",
  "Practice footage from this week looks insane. The Pack is locked in and ready for gameday. 🐺",
  "ACC standings are looking really good for us right now. Pack could be playing for a title. LET'S GO!",
  "Every single player on that defense is playing with incredible confidence right now. I love this team.",
  "From the parking lot tailgate to the final whistle — best day of the year. Pack Nation forever! 🔴⬜🐺",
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
  2: {
    text: "Rivalry week pick — who wins NCSU vs UNC?",
    image: undefined,
    poll: {
      options: [
        { label: "Wolfpack 🐺", votes: 3841 },
        { label: "Tar Heels", votes: 1422 },
      ],
      totalVotes: 5263,
      winnerIndex: 0,
      closed: true,
    },
  },
  10: {
    text: "Pack's biggest strength this season?",
    image: undefined,
    poll: {
      options: [
        { label: "Run game", votes: 2870 },
        { label: "Pass rush", votes: 3210 },
        { label: "Secondary", votes: 1580 },
        { label: "Coaching", votes: 2140 },
      ],
      totalVotes: 9800,
      userVotedIndex: 1,
    },
  },
  18: {
    text: "Bowl game destination you'd prefer?",
    image: undefined,
    poll: {
      options: [
        { label: "Orange Bowl", votes: 4120 },
        { label: "Peach Bowl", votes: 2350 },
        { label: "Holiday Bowl", votes: 1890 },
      ],
      totalVotes: 8360,
    },
  },
  22: {
    text: "Best atmosphere in the ACC?",
    image: undefined,
    poll: {
      options: [
        { label: "Carter-Finley (NCSU)", votes: 5102 },
        { label: "Death Valley (Clemson)", votes: 3890 },
        { label: "Lane Stadium (VT)", votes: 2780 },
      ],
      totalVotes: 11772,
      winnerIndex: 0,
      closed: true,
    },
  },
  30: {
    text: "Will the Pack make the College Football Playoff this year?",
    image: undefined,
    poll: {
      options: [
        { label: "Yes, Lock it in 🔒", votes: 3410 },
        { label: "On the bubble", votes: 2890 },
        { label: "Not this year", votes: 1120 },
      ],
      totalVotes: 7420,
    },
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
  "Cooper Flagg is REALLY that guy. The next great Duke player. I'm not arguing with anyone about this. 💙",
  "Cameron Indoor is the greatest venue in all of college sports and I will die on this hill.",
  "Duke basketball IQ is on a completely different level this year. Scheyer is building something special.",
  "The Cameron Crazies showed up for every single possession tonight. This place is just ELECTRIC. 💙",
  "Flagg with a 30-point, 12-rebound, 6-assist night. The generational talent conversation is over. 🔵",
  "Duke's zone defense is completely suffocating. Nobody can figure it out. This is Scheyer's masterpiece.",
  "Road game, hostile crowd, down 8 at half. Duke wins by 15 in the second half. That's ELITE basketball.",
  "The Blue Devils' freshmen class is the best in America and it's not even close. Get ready, everyone.",
  "Packed out Cameron Indoor on a Tuesday night just hitting different. This fanbase is absolutely unreal. 💙",
  "Duke vs UNC is the greatest rivalry in all of sports. No debate. Cameron Indoor shakes like an earthquake.",
  "Assistant coaches at Duke have turned down Power 5 head coaching jobs just to stay in Durham. THAT culture.",
  "Cameron Crazies cheer sheet this week is an absolute masterpiece. The creativity never stops. 😂💙",
  "Flagg's footwork in the post is already better than 95% of NBA forwards. He was BORN for this level.",
  "Duke just had a top-10 win on the road in hostile territory. Big dance, here we come! 🔵🏆",
  "The bench energy at Duke is unlike anything I've ever seen. Everyone locked in, everyone matters.",
  "Scheyer runs one of the most disciplined offenses in college basketball. Pace and space is WORKING.",
  "Duke-Carolina weekend is here. Can't sleep. Can't eat. Heart is already racing. 💙 #GoDuke",
  "The way this team shares the basketball is something truly beautiful. 30+ assists in a 40-point win.",
  "Duke's rim protection this year is legitimate elite. Every shot at the basket is a 50-50 challenge.",
  "National Championship or bust. I genuinely believe this team has what it takes to cut down the nets.",
  "Chapel Hill is a great town. But Cameron Indoor hits DIFFERENT in March. Blue Devils, rise up! 💙",
  "Cooper Flagg reading defenses like a 10-year NBA vet. He's 18 years old. EIGHTEEN. Unbelievable.",
  "Walk-on players at Duke work harder than starters at other programs. That's the standard Coach set.",
  "Six Duke players averaging double figures. SIX. That's called depth. That's called elite recruiting.",
  "K would be proud. Scheyer has absolutely inherited the culture and elevated it. Duke basketball is BACK.",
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
  2: {
    text: "Duke vs UNC — who takes the rivalry game?",
    image: undefined,
    poll: {
      options: [
        { label: "Duke 💙", votes: 4210 },
        { label: "UNC", votes: 3890 },
      ],
      totalVotes: 8100,
      winnerIndex: 0,
      closed: true,
    },
  },
  10: {
    text: "Cooper Flagg's best skill?",
    image: undefined,
    poll: {
      options: [
        { label: "Scoring", votes: 3450 },
        { label: "Court vision", votes: 2810 },
        { label: "Defense", votes: 2120 },
        { label: "Leadership", votes: 1980 },
      ],
      totalVotes: 10360,
      userVotedIndex: 0,
    },
  },
  15: {
    text: "Final Four prediction?",
    image: undefined,
    poll: {
      options: [
        { label: "Duke wins it all 🏆", votes: 6210 },
        { label: "Final Four exit", votes: 2340 },
        { label: "Elite Eight", votes: 1120 },
      ],
      totalVotes: 9670,
    },
  },
  22: {
    text: "Greatest Duke player ever?",
    image: undefined,
    poll: {
      options: [
        { label: "Christian Laettner", votes: 3890 },
        { label: "Zion Williamson", votes: 4210 },
        { label: "Grant Hill", votes: 3450 },
        { label: "J.J. Redick", votes: 2890 },
      ],
      totalVotes: 14440,
      winnerIndex: 1,
      closed: true,
    },
  },
  28: {
    text: "Cameron Indoor or bust — best home court in the country?",
    image: undefined,
    poll: {
      options: [
        { label: "Cameron Indoor, no question", votes: 7890 },
        { label: "Allen Fieldhouse (Kansas)", votes: 2340 },
        { label: "Rupp Arena (Kentucky)", votes: 1890 },
      ],
      totalVotes: 12120,
      userVotedIndex: 0,
    },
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
  "Death Valley at night is an experience every college football fan needs to have. 100k fans is unlike anything else. ALL IN! 🐯🍊",
  "This defense is BACK. That was a statement game. Nobody beats us at home when we're locked in.",
  "Dabo's halftime speech must have been FIRE. Different team in the second half. Tigers WIN! 🐯🍊",
  "Clemson's wide receiver corps is the most talented in the entire country this season. Unstoppable.",
  "The orange wave at Death Valley is something that needs to be experienced to be believed. Pure chills.",
  "Tigers just put up 49 on a top-25 defense. This offense is operating at a completely different level.",
  "Dabo Swinney recruiting classes are going to be unreal in 2025. The pipeline never runs dry.",
  "Walk-On Day at Clemson always makes me emotional. The culture Dabo has built is one-of-a-kind.",
  "Death Valley shook for 3 straight hours tonight. I've never felt anything quite like this. ALL IN 🐯",
  "Clemson's run game looked completely unstoppable tonight. 250 yards on the ground. Take THAT defense.",
  "The revenge tour is ON. Clemson is going to have something to say in the ACC race this year.",
  "Tigers' pass rush is giving QBs nightmares. 6 sacks today. Absolutely dominant performance. 💪",
  "Howard's Rock was GLOWING tonight. The Tigers came out with pure energy and never looked back.",
  "This is the most complete Clemson team I've seen in at least 5 years. Offense, defense, special teams.",
  "Dabo has this team playing for each other. You can see it in every single possession and every block.",
  "Orange bowl, Rose Bowl, national championship — Clemson is right in the conversation. Tigers RISE! 🐯",
  "Recruiting rankings are one thing. On-field performance is another. Clemson delivers every single year.",
  "Clemson in prime time on national TV is must-watch football. The whole country is tuned in tonight.",
  "The offensive line is completely dominant this year. Our QB had a clean pocket all night. Beautiful.",
  "Death Valley got the loudest I've ever heard it on that fourth-quarter stop. 100,000 INSANE fans.",
  "Tiger Walk before home games is the best tradition in all of college football, bar none. ALL IN 🐯🍊",
  "Clemson's secondary is completely lockdown right now. QB passer rating under 50 two weeks in a row.",
  "When this team hits their stride, there is not a team in America that can stop them. Watch what happens.",
  "Trophy games don't get bigger than this. Clemson fans travel EVERYWHERE. Orange nation represents! 🍊",
  "Back-to-back ranked wins at home. Death Valley is literally unbeatable when this crowd is locked in.",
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
  "Metallica, fog machines, and 65k jumping at once. Lane Stadium is the loudest place on Earth. Hokies baby! 🦃",
  "Enter Sandman has to be the greatest entrance tradition in all of sports. Nothing touches it. #HokieNation",
  "Virginia Tech defense looked completely DOMINANT tonight. Three-and-out after three-and-out. 💪 Hokies!",
  "Lane Stadium in prime time is the most electric atmosphere I've ever witnessed. This place is CRAZY. 🦃",
  "Hokies running game opened up the entire field tonight. 230 yards rushing. That's Hokie football.",
  "That fourth-quarter goal line stand will go down in Virginia Tech history. INCREDIBLE defense. 🦃🟠",
  "The Hokie student section brought the absolute NOISE tonight. Louder than I have ever heard it.",
  "VT's recruiting pipeline into the ACC is completely underrated. This roster is loaded with talent.",
  "Enter Sandman from the upper deck looking down at 65k fans is a religious experience, I'm not kidding.",
  "Hokies just won a thriller in Blacksburg. My voice is completely GONE. Worth every single second.",
  "Orange and maroon everywhere you look. VT fans are the most dedicated in all of college football.",
  "Virginia Tech's coaching staff made the right adjustments at halftime. Won the second half 24-0.",
  "Lane Stadium doesn't care about rankings. Ranked teams come here and leave with losses. #HokieNation",
  "This offense is completely clicking right now. The balance between run and pass is just beautiful.",
  "Nobody plays for their fanbase harder than these Hokies. You can feel it on every play. Proud of them.",
  "VT is going bowling for the 26th time in program history. Commitment to excellence never wavers. 🦃",
  "Gobbler Country has never been this loud in recent memory. This team is special. Trust the process.",
  "Hokie defense has given up exactly ZERO points in the fourth quarter this season. Unbelievable stat.",
  "The way VT fans pack the stadium for night games is something other fanbases need to study and learn.",
  "Comeback win from 17 down. THAT is what Hokie football is about. Never quit, never give up. 🦃🟠",
  "Lane Stadium upper deck shaking on that last touchdown. I've never felt anything like it. Amazing.",
  "Virginia Tech in the AP poll for the first time in years! The program is BACK and healthy. Hokies rise!",
  "This is what we waited for. The culture shift is real and the results are showing on the scoreboard.",
  "Hokies travel to ranked opponents and just don't lose. The confidence on this roster is CONTAGIOUS.",
  "End of season rankings looking amazing for VT. The program is heading in the absolute right direction.",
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
  "The Smith Center when Carolina is rolling is pure magic. This team is built different this year. Let's go Heels! 💙",
  "Carolina Blue is not just a color — it's a way of life. #GoHeels 💙",
  "Hubert Davis has built something truly special in Chapel Hill. The culture is completely transformed.",
  "The Dean Dome is ROCKING tonight. Carolina fans showed up and showed OUT. 💙 #TarHeelNation",
  "UNC's offense is just flowing right now. Every single player knows where to be and when. Beautiful game.",
  "Rival fans really thought they'd come into the Dean Dome and win. Bless their hearts. 💙 #GoHeels",
  "Chapel Hill in March is the greatest place on the planet. Tournament time, baby! 💙 #TarHeelNation",
  "Carolina's defense locked them up in the second half. Nothing was getting through that zone. Heels win!",
  "The Heels' depth this year is ridiculous. Eight guys can legitimately start on any team in America.",
  "Hubert keeps recruiting at an elite level. The next generation of Tar Heels is already here. 💙",
  "UNC's three-point shooting was AUTOMATIC tonight. 14 of 22 from deep. Just beautiful basketball. 💙",
  "The Carolina-Duke rivalry is the greatest in sports. Anyone who says otherwise simply hasn't seen it live.",
  "Dean Smith would be so incredibly proud of this group. They play the game the right way. Go Heels! 💙",
  "Smith Center atmosphere on a rivalry night is an experience that you truly cannot describe to anyone.",
  "Tar Heels are playing their best basketball of the season at exactly the right time. Tournament ready!",
  "Carolina Blue has been spotted in 14 different states this weekend. The fanbase travels EVERYWHERE.",
  "This team plays with so much heart and passion. You can feel their connection through the TV screen.",
  "UNC's free-throw shooting has been immaculate this season. 87% from the stripe. Championship-level.",
  "Chapel Hill is literally the best college town in America and I will not be taking questions. 💙 #GoHeels",
  "The Heels have won 8 straight. Peak performance. Peak basketball. This is Carolina doing its thing.",
  "Tar Heels in the top 5 nationally! Program is back where it absolutely belongs. Blue heaven! 💙",
  "Carolina's ball movement is surgical this season. Most unselfish team I've watched in years. Elite.",
  "Nothing quite like a walk through Chapel Hill before a big Carolina home game. Heaven on earth. 💙",
  "UNC made a ranked team look completely ordinary tonight. This team is on a completely different level.",
  "Final Four or bust? We have the talent. We have the coaching. We have the culture. BELIEVE. 💙 #GoHeels",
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
  "Steph Curry is genuinely the most fun player in NBA history to watch. That man has zero conscience from deep. 🏀💛",
  "Chase Center atmosphere last night was on another level. Strength in Numbers forever. Dubs up!",
  "Jimmy Butler has been exactly what this team needed. His competitive fire elevates everyone around him.",
  "Curry just dropped 47 points on 12 threes. I'm not sure anyone has ever changed the game more. 💛💙🏀",
  "The Warriors' motion offense is still the most beautiful basketball being played in the NBA today.",
  "Dub Nation road warriors showed out in Boston last night. 5,000 Warriors fans in TD Garden. 💙💛",
  "Steve Kerr's timeout management in the fourth quarter was absolutely masterclass coaching tonight.",
  "Strength in Numbers isn't just a slogan — it's a philosophy. Every rotation player contributes.",
  "Chase Center was SHAKING on that last Steph buzzer-beater. I've never heard anything louder. 💙💛",
  "Warriors defense held a top-5 offense to 89 points. The scheme is completely elite. Dub Nation!",
  "Curry's warmup routine at Chase Center brings 18,000 fans to complete and total silence. Pure respect.",
  "The Warriors have won games with 12 different starting lineups this year. That's called depth.",
  "Draymond's leadership and IQ have changed how everyone around him plays. Underrated every single year.",
  "Jimmy + Steph in the fourth quarter is literally unguardable. Every defense breaks down eventually.",
  "Dub Nation watching the Warriors close out games late is the most stress-relieving thing in existence.",
  "Chase Center has the best food in the NBA, the best atmosphere in the NBA, and the best team. Winning!",
  "Warriors are 12-3 in games decided by 5 or fewer points. This team knows how to close. ELITE.",
  "The splash brothers reunion nobody asked for but everyone needed. This combination is genuinely special.",
  "I've been a Warriors fan since Run TMC. This current era might be the most exciting basketball I've seen.",
  "Curry's handles in traffic are getting better every single year. At 36 years old. WHAT IS HAPPENING.",
  "No team in the NBA plays harder for their home crowd than the Warriors do at Chase Center. Fact.",
  "Warriors locker room energy after last night's win was captured on the team's IG. These guys LOVE each other.",
  "Dub Nation is traveling to every road game this year. Golden State fans are EVERYWHERE. 💙💛",
  "The offense moved the ball 28 times before the open three. That's not luck. That's what practice does.",
  "Championship or nothing. This roster is built for a title run. Strength in Numbers. Believe. 💙💛🏆",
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
  "LeBron James is still doing things at age 39 that make no physical sense. Greatest athlete alive. Laker Nation 💜💛",
  "Luka + LeBron chemistry is something I genuinely did not expect to be this good this quickly. WOW.",
  "Crypto.com Arena was ELECTRIC tonight. Purple and gold everywhere you look. Laker Nation is ALIVE.",
  "LeBron just had a 35/10/10 triple-double at 39 years old. Nobody in history has done what he's doing.",
  "AD's interior presence has completely transformed this team's defense. The anchor is BACK. 💜💛",
  "Laker Nation traveled to Madison Square Garden in full force last night. Purple and gold everywhere.",
  "LeBron, Luka, and AD on the same team is genuinely unfair. The rest of the league has no answer for this.",
  "JJ Redick's offensive system is working perfectly with this roster. These adjustments have been brilliant.",
  "Crypto.com Arena has the best atmosphere in the entire NBA. Saying anything else is just incorrect.",
  "LeBron is averaging 26-8-8 with 39-year-old legs. The GOAT conversation is settled once and for all.",
  "Lakers bench depth this year has been the real unsung hero. Eight guys contributing every single night.",
  "Laker Nation from LA to London, Lagos to Tokyo — the global fanbase is completely unmatched. 💜💛",
  "AD protecting the rim like it's personal tonight. 6 blocks and just completely changed the game.",
  "LeBron's court vision at this stage of his career is still somehow at the absolute peak of his powers.",
  "Purple and gold will be flying in every single arena in America this playoff season. Laker Nation travels.",
  "Luka's handle under pressure is just disgustingly unfair. How is any defender supposed to stop this guy.",
  "The Lakers are on a 10-game win streak. Championship DNA kicks in late in the season. HERE WE GO. 🏆",
  "JJ Redick has turned LeBron into an even more efficient passer. The offensive system is just brilliant.",
  "Laker Nation has waited for this. The depth is real. The talent is real. The championship window is OPEN.",
  "LeBron leading the team in every statistical category at 39 is something that makes no sense to anyone.",
  "The Garden booing LeBron is their way of saying they're scared. And they absolutely should be. 💜💛",
  "Crypto.com Arena is going to be insane in the playoffs. Home court matters when the crowd is THIS loud.",
  "Lakers Twitter never sleeps. We celebrate, we analyze, we grind. Purple and gold around the clock.",
  "LeBron told reporters he wants to win one more with Luka. That quote alone should terrify every team.",
  "17 banners. The next one is coming. Laker Nation believes. Purple and gold forever. 💜💛🏆",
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
  "The Flames power play looked absolutely FILTHY tonight. That unit is clicking on all cylinders. C of Red! 🔴🔥",
  "Saddledome atmosphere on a Flames win is completely electric. C of Red burns the brightest. 🔴🔥",
  "Flames' defensive structure this season has been completely elite. Nobody is getting clean looks.",
  "C of Red in full effect tonight at the Dome. 19,000 red jerseys is just something you can't describe.",
  "Flames fourth-line energy is contagious right now. Sets the tone every single night. Love this team.",
  "Jonathan Huberdeau is finding his game again. The chemistry with the new linemates is developing perfectly.",
  "Calgary's goaltending situation has stabilized beautifully. This team can go on a serious run right now.",
  "The Saddledome rocks like no other building in the NHL when Calgary is in a playoff race. Pure magic.",
  "Flames penalty kill unit has been absolutely ELITE since the trade deadline. Zero goals against in 12 tries.",
  "C of Red travels. Spotted Flames fans in 8 different cities this road trip. Best fans in the NHL period.",
  "Calgary depth scoring has completely saved this team during the injury stretch. Everyone stepped up.",
  "Nazem Kadri is elevating every single player around him. His compete level is absolutely infectious.",
  "The Flames are right in the thick of the Western playoff race. Two points out of a wild card spot. BELIEVE.",
  "Calgary's young defensemen are developing faster than anyone expected. The future is genuinely bright.",
  "Saddledome gets louder than any other building in the league. I will not be taking questions on this.",
  "Flames ownership has committed to building a contender. The pieces are starting to come together perfectly.",
  "C of Red faithful drove 6 hours to Edmonton to show support. That is the definition of dedication. 🔴🔥",
  "New Scotiabank Arena in the future is going to be INCREDIBLE for this franchise. Calgary is on the rise.",
  "Flames are playing 200-foot hockey right now. Backchecking, blocking shots, winning board battles.",
  "Calgary's special teams have turned completely around since the coaching adjustment. Big difference.",
  "The Dome was rocking on that OT winner. I've never heard 19,000 people make that much pure noise. 🔴",
  "Flames fans who drive from Saskatchewan for playoff games deserve a special shoutout. You're amazing.",
  "C of Red is in the building AND in the road arena. Calgary fans show up everywhere. Proud of this group.",
  "Two months left in the regular season. Flames are alive. The race is real. Let's GOOO Calgary! 🔴🔥",
  "When this team clicks, they are legitimately one of the most exciting teams in the entire NHL. Believe.",
];

const CLEMSON_POLL_OVERRIDES: Record<number, Partial<NationPost>> = {
  2: {
    text: "Who wins — Clemson vs South Carolina?",
    image: undefined,
    poll: {
      options: [
        { label: "Clemson 🐯", votes: 5120 },
        { label: "Gamecocks", votes: 2340 },
      ],
      totalVotes: 7460,
      winnerIndex: 0,
      closed: true,
    },
  },
  8: {
    text: "Clemson's biggest advantage this season?",
    image: undefined,
    poll: {
      options: [
        { label: "Wide receivers", votes: 3890 },
        { label: "Defensive line", votes: 2780 },
        { label: "Coaching staff", votes: 2120 },
        { label: "Home field (Death Valley)", votes: 4210 },
      ],
      totalVotes: 13000,
      userVotedIndex: 3,
    },
  },
  16: {
    text: "Dabo Swinney — still elite?",
    image: undefined,
    poll: {
      options: [
        { label: "Top 5 coach in CFB", votes: 4560 },
        { label: "Top 10 but not elite", votes: 2890 },
        { label: "On the decline", votes: 1230 },
      ],
      totalVotes: 8680,
    },
  },
  24: {
    text: "Best Clemson season in the Dabo era?",
    image: undefined,
    poll: {
      options: [
        { label: "2018 (15-0)", votes: 6780 },
        { label: "2016 (14-1)", votes: 4560 },
        { label: "2015 (14-1)", votes: 1890 },
      ],
      totalVotes: 13230,
      winnerIndex: 0,
      closed: true,
    },
  },
  32: {
    text: "Will Clemson make the CFP this year?",
    image: undefined,
    poll: {
      options: [
        { label: "Absolutely", votes: 3410 },
        { label: "Need a few breaks", votes: 2560 },
        { label: "Rebuilding year", votes: 890 },
      ],
      totalVotes: 6860,
    },
  },
};

const HOKIE_POLL_OVERRIDES: Record<number, Partial<NationPost>> = {
  2: {
    text: "Best game day tradition in college football?",
    image: undefined,
    poll: {
      options: [
        { label: "Enter Sandman (VT) 🦃", votes: 7890 },
        { label: "Dotting the I (Ohio St)", votes: 3210 },
        { label: "War Eagle (Auburn)", votes: 2340 },
      ],
      totalVotes: 13440,
      winnerIndex: 0,
      closed: true,
    },
  },
  9: {
    text: "VT's best position group this year?",
    image: undefined,
    poll: {
      options: [
        { label: "Defensive line", votes: 2890 },
        { label: "Running backs", votes: 3210 },
        { label: "Secondary", votes: 1890 },
        { label: "Offensive line", votes: 2450 },
      ],
      totalVotes: 10440,
      userVotedIndex: 1,
    },
  },
  17: {
    text: "Lane Stadium night game or noon kickoff?",
    image: undefined,
    poll: {
      options: [
        { label: "Night game, always", votes: 8920 },
        { label: "Noon kickoffs have their charm", votes: 1230 },
      ],
      totalVotes: 10150,
    },
  },
  25: {
    text: "Hokies' realistic ceiling this season?",
    image: undefined,
    poll: {
      options: [
        { label: "ACC Championship game", votes: 2340 },
        { label: "10+ win season", votes: 3780 },
        { label: "Solid bowl game", votes: 2890 },
        { label: "Rebuilding", votes: 1120 },
      ],
      totalVotes: 10130,
    },
  },
  33: {
    text: "Frank Beamer's legacy — greatest VT coach ever?",
    image: undefined,
    poll: {
      options: [
        { label: "Without question", votes: 9120 },
        { label: "One of the greats, not THE greatest", votes: 1890 },
      ],
      totalVotes: 11010,
      winnerIndex: 0,
      closed: true,
    },
  },
};

const TARHEEL_POLL_OVERRIDES: Record<number, Partial<NationPost>> = {
  2: {
    text: "UNC vs Duke — who takes the rivalry?",
    image: undefined,
    poll: {
      options: [
        { label: "Tar Heels", votes: 4890 },
        { label: "Blue Devils", votes: 4210 },
      ],
      totalVotes: 9100,
      winnerIndex: 0,
      closed: true,
    },
  },
  8: {
    text: "Greatest Tar Heel of all time?",
    image: undefined,
    poll: {
      options: [
        { label: "Michael Jordan", votes: 8920 },
        { label: "James Worthy", votes: 2340 },
        { label: "Vince Carter", votes: 1890 },
        { label: "Tyler Hansbrough", votes: 1560 },
      ],
      totalVotes: 14710,
      winnerIndex: 0,
      closed: true,
    },
  },
  14: {
    text: "Dean Dome or the Smith Center — which name do you use?",
    image: undefined,
    poll: {
      options: [
        { label: "Dean Dome", votes: 7890 },
        { label: "Smith Center", votes: 2120 },
      ],
      totalVotes: 10010,
      userVotedIndex: 0,
    },
  },
  21: {
    text: "Tar Heels' biggest game remaining?",
    image: undefined,
    poll: {
      options: [
        { label: "Duke at Cameron", votes: 4560 },
        { label: "ACC Tournament", votes: 3210 },
        { label: "March Madness opener", votes: 2890 },
      ],
      totalVotes: 10660,
    },
  },
  29: {
    text: "UNC basketball — how far in March?",
    image: undefined,
    poll: {
      options: [
        { label: "National champions 🏆", votes: 3890 },
        { label: "Final Four", votes: 3210 },
        { label: "Sweet 16", votes: 2340 },
        { label: "First weekend exit", votes: 1120 },
      ],
      totalVotes: 10560,
    },
  },
};

const WARRIOR_POLL_OVERRIDES: Record<number, Partial<NationPost>> = {
  2: {
    text: "Warriors vs Lakers tonight — who wins?",
    image: undefined,
    poll: {
      options: [
        { label: "Warriors", votes: 4890 },
        { label: "Lakers", votes: 5120 },
      ],
      totalVotes: 10010,
      winnerIndex: 1,
      closed: true,
    },
  },
  8: {
    text: "Steph Curry's greatest skill?",
    image: undefined,
    poll: {
      options: [
        { label: "Three-point shooting", votes: 7890 },
        { label: "Ball handling", votes: 2340 },
        { label: "Off-ball movement", votes: 3210 },
        { label: "Clutch factor", votes: 2560 },
      ],
      totalVotes: 16000,
      userVotedIndex: 0,
    },
  },
  15: {
    text: "Warriors' playoff chances?",
    image: undefined,
    poll: {
      options: [
        { label: "Championship contender", votes: 3210 },
        { label: "Second round", votes: 2890 },
        { label: "Play-in team", votes: 3450 },
        { label: "Missing playoffs", votes: 1120 },
      ],
      totalVotes: 10670,
    },
  },
  22: {
    text: "Best Warriors dynasty moment?",
    image: undefined,
    poll: {
      options: [
        { label: "73-9 season (2016)", votes: 5670 },
        { label: "2022 Finals comeback", votes: 4890 },
        { label: "2015 first title", votes: 2340 },
        { label: "KD's first Finals (2017)", votes: 3120 },
      ],
      totalVotes: 16020,
      winnerIndex: 0,
      closed: true,
    },
  },
  30: {
    text: "Chase Center or Oracle Arena — which was louder?",
    image: undefined,
    poll: {
      options: [
        { label: "ROARACLE forever", votes: 6780 },
        { label: "Chase Center is elite", votes: 3450 },
      ],
      totalVotes: 10230,
      userVotedIndex: 0,
    },
  },
};

const LAKER_POLL_OVERRIDES: Record<number, Partial<NationPost>> = {
  2: {
    text: "Lakers vs Celtics — greatest NBA rivalry?",
    image: undefined,
    poll: {
      options: [
        { label: "Celtics · 49", votes: 4900 },
        { label: "Lakers · 51", votes: 5100 },
      ],
      totalVotes: 10000,
      winnerIndex: 1,
      closed: true,
    },
  },
  9: {
    text: "LeBron or Kobe — greatest Laker ever?",
    image: undefined,
    poll: {
      options: [
        { label: "Kobe Bryant", votes: 6780 },
        { label: "LeBron James", votes: 5890 },
        { label: "Magic Johnson", votes: 4560 },
        { label: "Kareem Abdul-Jabbar", votes: 3210 },
      ],
      totalVotes: 20440,
      userVotedIndex: 0,
    },
  },
  16: {
    text: "Luka + LeBron — best duo in the NBA?",
    image: undefined,
    poll: {
      options: [
        { label: "Best duo, no question", votes: 5670 },
        { label: "Top 3 but not #1", votes: 3890 },
        { label: "Need more time together", votes: 2340 },
      ],
      totalVotes: 11900,
    },
  },
  23: {
    text: "Lakers winning the chip this year?",
    image: undefined,
    poll: {
      options: [
        { label: "Bringing #18 home 🏆", votes: 6210 },
        { label: "Conference finals", votes: 3450 },
        { label: "Second round exit", votes: 2120 },
        { label: "Not this year", votes: 1890 },
      ],
      totalVotes: 13670,
    },
  },
  31: {
    text: "Best Lakers home atmosphere — Staples or Crypto?",
    image: undefined,
    poll: {
      options: [
        { label: "Staples Center era", votes: 5890 },
        { label: "Crypto.com Arena now", votes: 3210 },
      ],
      totalVotes: 9100,
      winnerIndex: 0,
      closed: true,
    },
  },
};

const CALGARY_POLL_OVERRIDES: Record<number, Partial<NationPost>> = {
  2: {
    text: "Flames vs Oilers — Battle of Alberta pick?",
    image: undefined,
    poll: {
      options: [
        { label: "Flames 🔥", votes: 4560 },
        { label: "Oilers", votes: 3890 },
      ],
      totalVotes: 8450,
      winnerIndex: 0,
      closed: true,
    },
  },
  9: {
    text: "Flames' most important player this season?",
    image: undefined,
    poll: {
      options: [
        { label: "Nazem Kadri", votes: 3890 },
        { label: "Jonathan Huberdeau", votes: 2560 },
        { label: "Rasmus Andersson", votes: 2120 },
        { label: "Dustin Wolf", votes: 3210 },
      ],
      totalVotes: 11780,
      userVotedIndex: 3,
    },
  },
  17: {
    text: "New arena — excited or sad to leave the Dome?",
    image: undefined,
    poll: {
      options: [
        { label: "Excited for the new barn", votes: 5670 },
        { label: "Will miss the Saddledome", votes: 3450 },
        { label: "Mixed feelings", votes: 2890 },
      ],
      totalVotes: 12010,
    },
  },
  24: {
    text: "Flames making the playoffs?",
    image: undefined,
    poll: {
      options: [
        { label: "Lock for a spot 🔒", votes: 2340 },
        { label: "Bubble team", votes: 3890 },
        { label: "Just missing out", votes: 2560 },
        { label: "Lottery bound", votes: 1120 },
      ],
      totalVotes: 9910,
    },
  },
  32: {
    text: "C of Red — best fans in Canadian hockey?",
    image: undefined,
    poll: {
      options: [
        { label: "C of Red, no contest 🔴", votes: 6120 },
        { label: "Winnipeg Whiteout", votes: 3450 },
        { label: "Montreal atmosphere", votes: 2890 },
      ],
      totalVotes: 12460,
      winnerIndex: 0,
      closed: true,
    },
  },
};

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
    posts: genPosts("clemson-nation", CLEMSON_AUTHORS, CLEMSON_TEXTS, CLEMSON_IMGS, CLEMSON_POLL_OVERRIDES),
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
    posts: genPosts("hokie-nation", HOKIE_AUTHORS, HOKIE_TEXTS, HOKIE_IMGS, HOKIE_POLL_OVERRIDES),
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
    posts: genPosts("tarheel-nation", TARHEEL_AUTHORS, TARHEEL_TEXTS, TARHEEL_IMGS, TARHEEL_POLL_OVERRIDES),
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
    posts: genPosts("warrior-nation", WARRIOR_AUTHORS, WARRIOR_TEXTS, WARRIOR_IMGS, WARRIOR_POLL_OVERRIDES),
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
    posts: genPosts("laker-nation", LAKER_AUTHORS, LAKER_TEXTS, LAKER_IMGS, LAKER_POLL_OVERRIDES),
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
    posts: genPosts("calgary-flames", CALGARY_AUTHORS, CALGARY_TEXTS, CALGARY_IMGS, CALGARY_POLL_OVERRIDES),
  },
];

export type NationAuthor = { id: string; name: string; avatar: string };

export const NATION_AUTHORS_MAP: Record<string, NationAuthor[]> = {
  "caniac-nation": CANIAC_AUTHORS,
  "wolfpack-football-nation": WOLFPACK_AUTHORS,
  "duke-basketball-nation": DUKE_AUTHORS,
  "clemson-nation": CLEMSON_AUTHORS,
  "hokie-nation": HOKIE_AUTHORS,
  "tarheel-nation": TARHEEL_AUTHORS,
  "warrior-nation": WARRIOR_AUTHORS,
  "laker-nation": LAKER_AUTHORS,
  "calgary-flames": CALGARY_AUTHORS,
};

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
