export interface ProfilePost {
  id: string;
  image: string;
  likes: string;
  comments: string;
}

export interface Profile {
  id: string;
  name: string;
  avatar: string;
  banner?: string;
  verified?: boolean;
  badge?: string;
  community: string;
  bio: string;
  postsCount: string;
  followers: string;
  following: string;
  posts: ProfilePost[];
}

export const profiles: Profile[] = [
  {
    id: "fanbudi-media",
    name: "FanBudi Media",
    avatar: "/figmaAssets/image.png",
    banner: "/figmaAssets/live-game-template.png",
    verified: false,
    badge: undefined,
    community: "FanBudi",
    bio: "Your home for live sports coverage, exclusive interviews, and real-time fan content. Powered by the fans, for the fans. 🏒🔥",
    postsCount: "1.4K",
    followers: "82.3K",
    following: "214",
    posts: [
      { id: "fanbudi-live-game", image: "/figmaAssets/live-game-template.png", likes: "1.2k", comments: "85" },
      { id: "fanbudi-media-2", image: "/figmaAssets/-imageurl-11.png", likes: "980", comments: "42" },
      { id: "fanbudi-media-3", image: "/figmaAssets/-imageurl-12.png", likes: "2.1k", comments: "133" },
      { id: "fanbudi-media-4", image: "/figmaAssets/-imageurl-13.png", likes: "760", comments: "31" },
      { id: "fanbudi-media-5", image: "/figmaAssets/-imageurl-14.png", likes: "1.5k", comments: "97" },
      { id: "fanbudi-media-6", image: "/figmaAssets/-imageurl-6.png", likes: "640", comments: "18" },
    ],
  },
  {
    id: "jaccob-slavin",
    name: "Jaccob Slavin",
    avatar: "/figmaAssets/image-4.png",
    banner: "/figmaAssets/image-3-1.png",
    verified: true,
    badge: "Athlete",
    community: "Carolina Hurricanes",
    bio: "Defenceman · Carolina Hurricanes · #74 · Family first, hockey always. Grateful for this incredible fanbase. #LetsGoCanes 🏒",
    postsCount: "312",
    followers: "5.2M",
    following: "87",
    posts: [
      { id: "jaccob-slavin-suggested", image: "/figmaAssets/image-3-1.png", likes: "5.2M", comments: "185" },
      { id: "slavin-2", image: "/figmaAssets/-imageurl-5.png", likes: "3.8M", comments: "142" },
      { id: "slavin-3", image: "/figmaAssets/-imageurl-7.png", likes: "2.9M", comments: "208" },
      { id: "slavin-4", image: "/figmaAssets/image-3-1.png", likes: "4.1M", comments: "317" },
      { id: "slavin-5", image: "/figmaAssets/-imageurl-9.png", likes: "1.6M", comments: "91" },
      { id: "slavin-6", image: "/figmaAssets/-imageurl-8.png", likes: "2.2M", comments: "164" },
    ],
  },
  {
    id: "emma-roberts",
    name: "Emma Roberts",
    avatar: "/figmaAssets/image-3.png",
    banner: "/figmaAssets/-imageurl.png",
    verified: false,
    badge: undefined,
    community: "Caniacs Nation",
    bio: "Die-hard Canes fan since 2006. Season ticket holder. PNC Arena is my second home. ❤️🖤 #LetsGoCanes",
    postsCount: "847",
    followers: "4.2K",
    following: "381",
    posts: [
      { id: "emma-roberts-sleigh", image: "/figmaAssets/-imageurl.png", likes: "1.2k", comments: "85" },
      { id: "emma-2", image: "/figmaAssets/-imageurl-3.png", likes: "890", comments: "63" },
      { id: "emma-3", image: "/figmaAssets/-imageurl-5.png", likes: "1.4k", comments: "101" },
      { id: "emma-4", image: "/figmaAssets/-imageurl-7.png", likes: "550", comments: "29" },
      { id: "emma-5", image: "/figmaAssets/-imageurl-9.png", likes: "720", comments: "47" },
      { id: "emma-6", image: "/figmaAssets/-imageurl-23.png", likes: "1.1k", comments: "78" },
    ],
  },
  {
    id: "isabella-davis",
    name: "Isabella Davis",
    avatar: "/figmaAssets/image-7.png",
    banner: "/figmaAssets/-imageurl-3.png",
    verified: false,
    badge: undefined,
    community: "Caniacs Nation",
    bio: "Canes fan through and through. Keeper of the receipts. If you cheat, I WILL call it out. 💪 #ChasingTheCup",
    postsCount: "1.1K",
    followers: "6.8K",
    following: "502",
    posts: [
      { id: "isabella-davis-cheaters", image: "/figmaAssets/-imageurl-3.png", likes: "1.2k", comments: "85" },
      { id: "isabella-2", image: "/figmaAssets/-imageurl.png", likes: "943", comments: "67" },
      { id: "isabella-3", image: "/figmaAssets/-imageurl-7.png", likes: "1.7k", comments: "121" },
      { id: "isabella-4", image: "/figmaAssets/-imageurl-5.png", likes: "610", comments: "34" },
      { id: "isabella-5", image: "/figmaAssets/-imageurl-9.png", likes: "830", comments: "55" },
      { id: "isabella-6", image: "/figmaAssets/-imageurl-23.png", likes: "1.3k", comments: "89" },
    ],
  },
  {
    id: "ryan-walker",
    name: "Ryan Walker",
    avatar: "/figmaAssets/image-22.png",
    banner: "/figmaAssets/-imageurl-7.png",
    verified: false,
    badge: undefined,
    community: "Caniacs Nation",
    bio: "Hockey dad, Canes fan, PNC Arena regular. Nothing beats game night with the crew. 🏒❤️ Section 108.",
    postsCount: "534",
    followers: "2.9K",
    following: "419",
    posts: [
      { id: "ryan-walker-post", image: "/figmaAssets/-imageurl-7.png", likes: "1.2k", comments: "85" },
      { id: "ryan-2", image: "/figmaAssets/-imageurl-5.png", likes: "780", comments: "41" },
      { id: "ryan-3", image: "/figmaAssets/-imageurl-9.png", likes: "1.1k", comments: "72" },
      { id: "ryan-4", image: "/figmaAssets/-imageurl-3.png", likes: "490", comments: "23" },
      { id: "ryan-5", image: "/figmaAssets/-imageurl.png", likes: "920", comments: "58" },
      { id: "ryan-6", image: "/figmaAssets/-imageurl-23.png", likes: "660", comments: "31" },
    ],
  },
  {
    id: "samuel-parker",
    name: "Samuel Parker",
    avatar: "/figmaAssets/image-25.png",
    banner: "/figmaAssets/-imageurl-5.png",
    verified: false,
    badge: undefined,
    community: "Caniacs Nation",
    bio: "Newly converted Caniacs fan and loving every second of it. PNC Arena changed my life. Forever grateful. 🙌🏒",
    postsCount: "89",
    followers: "1.1K",
    following: "342",
    posts: [
      { id: "samuel-parker-post", image: "/figmaAssets/-imageurl-5.png", likes: "1.2k", comments: "85" },
      { id: "samuel-2", image: "/figmaAssets/-imageurl.png", likes: "540", comments: "28" },
      { id: "samuel-3", image: "/figmaAssets/-imageurl-7.png", likes: "870", comments: "51" },
      { id: "samuel-4", image: "/figmaAssets/-imageurl-3.png", likes: "390", comments: "17" },
      { id: "samuel-5", image: "/figmaAssets/-imageurl-9.png", likes: "720", comments: "44" },
      { id: "samuel-6", image: "/figmaAssets/-imageurl-23.png", likes: "480", comments: "22" },
    ],
  },
  {
    id: "isaiah-johnson",
    name: "Isaiah Johnson",
    avatar: "/figmaAssets/image-27.png",
    banner: "/figmaAssets/-imageurl-2.png",
    verified: false,
    badge: undefined,
    community: "Duke Nation",
    bio: "Duke Blue Devils all day. Cameron Indoor is the cathedral. Let's go Duke! 🔵 #DukeNation",
    postsCount: "702",
    followers: "5.3K",
    following: "611",
    posts: [
      { id: "isaiah-johnson-duke", image: "/figmaAssets/-imageurl-2.png", likes: "1.2k", comments: "85" },
      { id: "isaiah-2", image: "/figmaAssets/-imageurl.png", likes: "840", comments: "49" },
      { id: "isaiah-3", image: "/figmaAssets/-imageurl-5.png", likes: "1.5k", comments: "107" },
      { id: "isaiah-4", image: "/figmaAssets/-imageurl-7.png", likes: "530", comments: "26" },
      { id: "isaiah-5", image: "/figmaAssets/-imageurl-9.png", likes: "960", comments: "63" },
      { id: "isaiah-6", image: "/figmaAssets/-imageurl-3.png", likes: "710", comments: "38" },
    ],
  },
  {
    id: "seth-jarvis",
    name: "Seth Jarvis",
    avatar: "/figmaAssets/image-28.png",
    banner: "/figmaAssets/-imageurl-21.png",
    verified: true,
    badge: "Athlete",
    community: "Carolina Hurricanes",
    bio: "Forward · Carolina Hurricanes · #24 · Playing every shift for the fans. Raleigh is home. #LetsGoCanes 🏒❄️",
    postsCount: "428",
    followers: "5.2M",
    following: "104",
    posts: [
      { id: "seth-jarvis-thanks", image: "/figmaAssets/-imageurl-21.png", likes: "5.2M", comments: "185" },
      { id: "seth-2", image: "/figmaAssets/-imageurl-5.png", likes: "4.1M", comments: "219" },
      { id: "seth-3", image: "/figmaAssets/-imageurl-7.png", likes: "3.6M", comments: "187" },
      { id: "seth-4", image: "/figmaAssets/-imageurl-9.png", likes: "2.8M", comments: "142" },
      { id: "seth-5", image: "/figmaAssets/-imageurl-3.png", likes: "1.9M", comments: "98" },
      { id: "seth-6", image: "/figmaAssets/-imageurl.png", likes: "3.2M", comments: "261" },
    ],
  },
  {
    id: "aiden-garcia",
    name: "Aiden Garcia",
    avatar: "/figmaAssets/image-33.png",
    banner: "/figmaAssets/-imageurl-23.png",
    verified: false,
    badge: "MVP",
    community: "Caniacs Nation",
    bio: "Caniacs Nation MVP. I bleed red and black. Bussi is my spirit animal 🐴 Full-time hype machine for our boys. #LetsGoCanes",
    postsCount: "2.3K",
    followers: "14.7K",
    following: "892",
    posts: [
      { id: "aiden-garcia-horsing", image: "/figmaAssets/-imageurl-23.png", likes: "1.2k", comments: "85" },
      { id: "aiden-2", image: "/figmaAssets/-imageurl-7.png", likes: "1.8k", comments: "114" },
      { id: "aiden-3", image: "/figmaAssets/-imageurl-5.png", likes: "2.4k", comments: "189" },
      { id: "aiden-4", image: "/figmaAssets/-imageurl-3.png", likes: "990", comments: "67" },
      { id: "aiden-5", image: "/figmaAssets/-imageurl-9.png", likes: "1.5k", comments: "102" },
      { id: "aiden-6", image: "/figmaAssets/-imageurl.png", likes: "1.1k", comments: "73" },
    ],
  },
  {
    id: "liam-johnson",
    name: "Liam Johnson",
    avatar: "/figmaAssets/image-14.png",
    banner: "/figmaAssets/-imageurl-8.png",
    verified: false,
    badge: "Top Fan",
    community: "Caniacs Nation",
    bio: "Top Fan · Caniacs Nation. Jarvis on one ankle is still better than anyone else on two. #CanesHockey forever 🏒",
    postsCount: "1.6K",
    followers: "8.4K",
    following: "743",
    posts: [
      { id: "liam-2", image: "/figmaAssets/-imageurl-8.png", likes: "1.2k", comments: "85" },
      { id: "liam-3", image: "/figmaAssets/-imageurl-5.png", likes: "970", comments: "61" },
      { id: "liam-4", image: "/figmaAssets/-imageurl-7.png", likes: "1.6k", comments: "118" },
      { id: "liam-5", image: "/figmaAssets/-imageurl-3.png", likes: "830", comments: "44" },
      { id: "liam-6", image: "/figmaAssets/-imageurl-9.png", likes: "1.1k", comments: "79" },
      { id: "liam-7", image: "/figmaAssets/-imageurl-23.png", likes: "690", comments: "33" },
    ],
  },
  {
    id: "ava-anderson",
    name: "Ava Anderson",
    avatar: "/figmaAssets/image-15.png",
    banner: "/figmaAssets/-imageurl-9.png",
    verified: false,
    badge: "Top Fan",
    community: "Caniacs Nation",
    bio: "Top Fan · Caniacs Nation. Ya'll have 2 ankles and yet can't compare. Raleigh's loudest fan section, right here 📣 #WolfPackUnite",
    postsCount: "1.9K",
    followers: "11.2K",
    following: "1.1K",
    posts: [
      { id: "ava-2", image: "/figmaAssets/-imageurl-9.png", likes: "1.4k", comments: "93" },
      { id: "ava-3", image: "/figmaAssets/-imageurl.png", likes: "1.1k", comments: "71" },
      { id: "ava-4", image: "/figmaAssets/-imageurl-5.png", likes: "2.0k", comments: "147" },
      { id: "ava-5", image: "/figmaAssets/-imageurl-7.png", likes: "880", comments: "52" },
      { id: "ava-6", image: "/figmaAssets/-imageurl-3.png", likes: "1.3k", comments: "88" },
      { id: "ava-7", image: "/figmaAssets/-imageurl-23.png", likes: "760", comments: "41" },
    ],
  },
];

export function getProfileById(id: string): Profile | undefined {
  return profiles.find((p) => p.id === id);
}

export function getProfileByName(name: string): Profile | undefined {
  return profiles.find((p) => p.name.toLowerCase() === name.toLowerCase());
}
