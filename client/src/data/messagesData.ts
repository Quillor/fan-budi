export interface Conversation {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: boolean;
  online: boolean;
}

export interface Message {
  id: string;
  conversationId: string;
  text: string;
  fromMe: boolean;
  time: string;
}

export const conversations: Conversation[] = [
  {
    id: "1",
    name: "Jordan Matthews",
    avatar: "https://i.pravatar.cc/150?img=11",
    lastMessage: "Did you catch that last-minute goal? Absolute scenes 🔥",
    time: "2m",
    unread: true,
    online: true,
  },
  {
    id: "2",
    name: "Caniac Nation Group",
    avatar: "https://i.pravatar.cc/150?img=33",
    lastMessage: "Aho is on another level this season",
    time: "14m",
    unread: true,
    online: false,
  },
  {
    id: "3",
    name: "Taylor Simms",
    avatar: "https://i.pravatar.cc/150?img=47",
    lastMessage: "You going to the game Friday?",
    time: "1h",
    unread: false,
    online: true,
  },
  {
    id: "4",
    name: "Marcus Reid",
    avatar: "https://i.pravatar.cc/150?img=52",
    lastMessage: "Bro the refs were absolutely terrible",
    time: "3h",
    unread: false,
    online: false,
  },
  {
    id: "5",
    name: "Duke BBall Fan Club",
    avatar: "https://i.pravatar.cc/150?img=15",
    lastMessage: "Boozer twins doing work out here 💪",
    time: "5h",
    unread: false,
    online: false,
  },
  {
    id: "6",
    name: "Priya Nair",
    avatar: "https://i.pravatar.cc/150?img=44",
    lastMessage: "Great game tonight, see you next week!",
    time: "1d",
    unread: false,
    online: false,
  },
  {
    id: "7",
    name: "Wolfpack Crew",
    avatar: "https://i.pravatar.cc/150?img=68",
    lastMessage: "CJ Bailey is the real deal fr",
    time: "2d",
    unread: false,
    online: false,
  },
];

export const messagesByConversation: Record<string, Message[]> = {
  "1": [
    { id: "m1", conversationId: "1", text: "Yo did you watch the Canes game last night?", fromMe: false, time: "7:42 PM" },
    { id: "m2", conversationId: "1", text: "Obviously lol. Svechnikov was insane", fromMe: true,  time: "7:44 PM" },
    { id: "m3", conversationId: "1", text: "That third period comeback though 😭", fromMe: false, time: "7:45 PM" },
    { id: "m4", conversationId: "1", text: "When Aho tied it up I literally stood up off my couch", fromMe: true,  time: "7:46 PM" },
    { id: "m5", conversationId: "1", text: "Did you catch that last-minute goal? Absolute scenes 🔥", fromMe: false, time: "7:50 PM" },
  ],
  "2": [
    { id: "m1", conversationId: "2", text: "What a start to the season", fromMe: false, time: "6:10 PM" },
    { id: "m2", conversationId: "2", text: "Kochetkov has been a wall", fromMe: true,  time: "6:11 PM" },
    { id: "m3", conversationId: "2", text: "Ehlers was a great pickup tbh", fromMe: false, time: "6:13 PM" },
    { id: "m4", conversationId: "2", text: "Aho is on another level this season", fromMe: false, time: "6:15 PM" },
  ],
  "3": [
    { id: "m1", conversationId: "3", text: "PNC Arena this Friday, you down?", fromMe: false, time: "3:00 PM" },
    { id: "m2", conversationId: "3", text: "I wish, I have a thing that night", fromMe: true,  time: "3:05 PM" },
    { id: "m3", conversationId: "3", text: "Nooo it's going to be so hype", fromMe: false, time: "3:06 PM" },
    { id: "m4", conversationId: "3", text: "You going to the game Friday?", fromMe: false, time: "3:07 PM" },
  ],
  "4": [
    { id: "m1", conversationId: "4", text: "That call in OT was criminal", fromMe: false, time: "10:55 PM" },
    { id: "m2", conversationId: "4", text: "Seriously, how do you miss that?", fromMe: true,  time: "10:57 PM" },
    { id: "m3", conversationId: "4", text: "Bro the refs were absolutely terrible", fromMe: false, time: "11:00 PM" },
  ],
  "5": [
    { id: "m1", conversationId: "5", text: "Cameron Boozer went OFF tonight", fromMe: false, time: "9:30 PM" },
    { id: "m2", conversationId: "5", text: "26 and 11? As a freshman??", fromMe: true,  time: "9:32 PM" },
    { id: "m3", conversationId: "5", text: "Boozer twins doing work out here 💪", fromMe: false, time: "9:34 PM" },
  ],
  "6": [
    { id: "m1", conversationId: "6", text: "Loved the energy in that section tonight!", fromMe: false, time: "11:15 PM" },
    { id: "m2", conversationId: "6", text: "Same! That crowd was electric", fromMe: true,  time: "11:18 PM" },
    { id: "m3", conversationId: "6", text: "Great game tonight, see you next week!", fromMe: false, time: "11:20 PM" },
  ],
  "7": [
    { id: "m1", conversationId: "7", text: "Bailey's arm looks legit this year", fromMe: false, time: "8:00 PM" },
    { id: "m2", conversationId: "7", text: "Finally some depth at QB", fromMe: true,  time: "8:02 PM" },
    { id: "m3", conversationId: "7", text: "CJ Bailey is the real deal fr", fromMe: false, time: "8:05 PM" },
  ],
};
