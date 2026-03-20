export interface Notification {
  id: string;
  type: "follow" | "like" | "comment" | "mention" | "nation" | "game" | "system";
  avatar: string;
  name: string;
  verified?: boolean;
  text: string;
  time: string;
  link: string;
  read: boolean;
}

const NBA = (id: string) => `https://cdn.nba.com/headshots/nba/latest/1040x760/${id}.png`;
const NHL = (team: string, id: string) =>
  `https://assets.nhle.com/mugs/nhl/20242025/${team}/${id}.png`;

export const notifications: Notification[] = [
  {
    id: "n1",
    type: "follow",
    avatar: NBA("2544"),
    name: "LeBron James",
    verified: true,
    text: "LeBron James started following you.",
    time: "2m",
    link: "/",
    read: false,
  },
  {
    id: "n2",
    type: "like",
    avatar: NHL("CAR", "8478427"),
    name: "Sebastian Aho",
    verified: true,
    text: "Sebastian Aho liked your post in Caniacs Nation.",
    time: "14m",
    link: "/post/jaccob-slavin-suggested",
    read: false,
  },
  {
    id: "n3",
    type: "comment",
    avatar: NHL("CAR", "8480830"),
    name: "Andrei Svechnikov",
    verified: true,
    text: "Andrei Svechnikov commented: \"Let's gooo!! 🔥 Raleigh is the best\" on your post.",
    time: "1h",
    link: "/post/marcus-thompson-sleigh",
    read: false,
  },
  {
    id: "n4",
    type: "nation",
    avatar: NBA("201939"),
    name: "Stephen Curry",
    verified: true,
    text: "Stephen Curry posted in Warrior Nation: \"739 threes and counting 🎯\"",
    time: "2h",
    link: "/",
    read: false,
  },
  {
    id: "n5",
    type: "like",
    avatar: "/figmaAssets/fan-marcus-thompson.png",
    name: "Marcus Thompson",
    verified: false,
    text: "Marcus Thompson and 23 others liked your post.",
    time: "3h",
    link: "/post/jaccob-slavin-suggested",
    read: true,
  },
  {
    id: "n6",
    type: "game",
    avatar: "/figmaAssets/fanbudi-logo-onwhite-1.svg",
    name: "Fan Budi",
    verified: false,
    text: "Game Alert: Carolina Hurricanes vs NY Rangers starts in 30 minutes. 🏒",
    time: "4h",
    link: "/games",
    read: true,
  },
  {
    id: "n7",
    type: "mention",
    avatar: "/figmaAssets/image-4.png",
    name: "Jaccob Slavin",
    verified: true,
    text: "Jaccob Slavin mentioned you: \"Shoutout to the real Canes fans! ❤️🖤\"",
    time: "6h",
    link: "/post/jaccob-slavin-suggested",
    read: true,
  },
  {
    id: "n8",
    type: "nation",
    avatar: "/figmaAssets/fan-sofia-rodriguez.png",
    name: "Sofia Rodriguez",
    verified: false,
    text: "Sofia Rodriguez replied to your comment in Caniacs Nation.",
    time: "8h",
    link: "/post/curry-49-warriors",
    read: true,
  },
  {
    id: "n9",
    type: "system",
    avatar: "/figmaAssets/fanbudi-logo-onwhite-1.svg",
    name: "Fan Budi",
    verified: false,
    text: "Your post got 100 likes! Your Caniacs Nation content is trending 🔥",
    time: "12h",
    link: "/post/marcus-thompson-sleigh",
    read: true,
  },
];
