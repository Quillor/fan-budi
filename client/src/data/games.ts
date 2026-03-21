export type GameStatus = "LIVE" | "TODAY" | "UPCOMING" | "FINAL";

export interface GameTeam {
  name: string;
  abbreviation: string;
  logo: string;
  primaryColor: string;
  record: string;
  score?: number;
}

export interface Commentator {
  name: string;
  title: string;
  avatar: string;
}

export interface WatchPartyAttendee {
  name: string;
  avatar: string;
}

export interface WatchPartyEvent {
  id: string;
  venueName: string;
  address: string;
  lat: number;
  lng: number;
  image: string;
  description: string;
  dateTime: string;
  attendeeCount: number;
  attendees: WatchPartyAttendee[];
}

export interface NationGame {
  id: string;
  status: GameStatus;
  statusDetail: string;
  homeTeam: GameTeam;
  awayTeam: GameTeam;
  venue: string;
  commentators: [Commentator, Commentator];
  hasChat: boolean;
  hasInPerson?: boolean;
  watchPartyEvents?: WatchPartyEvent[];
}

const NHL = (s: string) => `https://a.espncdn.com/i/teamlogos/nhl/500/${s}.png`;
const NBA = (s: string) => `https://a.espncdn.com/i/teamlogos/nba/500/${s}.png`;
const NCAA = (id: string) => `https://a.espncdn.com/i/teamlogos/ncaa/500/${id}.png`;
const C = (name: string) => `/figmaAssets/commentators/${name}.png`;
const NBA_HS = (id: number) => `https://cdn.nba.com/headshots/nba/latest/1040x760/${id}.png`;
const NFL_HS = (id: number) => `https://a.espncdn.com/i/headshots/nfl/players/full/${id}.png`;
const NHL_HS = (id: number) => `https://a.espncdn.com/i/headshots/nhl/players/full/${id}.png`;

import barHockey1 from "@assets/events/bar-hockey-1.png";
import barBasketball1 from "@assets/events/bar-basketball-1.png";
import rooftopBar1 from "@assets/events/rooftop-bar-1.png";
import barFootball1 from "@assets/events/bar-football-1.png";
import brewery1 from "@assets/events/brewery-1.png";
import restaurantSports1 from "@assets/events/restaurant-sports-1.png";
import aleHouse1 from "@assets/events/ale-house-1.png";
import lounge1 from "@assets/events/lounge-1.png";
import tailgateFootball1 from "@assets/events/tailgate-football-1.png";
import tailgateBasketball1 from "@assets/events/tailgate-basketball-1.png";
import tailgateHockey1 from "@assets/events/tailgate-hockey-1.png";
import tailgateGeneric1 from "@assets/events/tailgate-generic-1.png";
import tailgateSouthern1 from "@assets/events/tailgate-southern-1.png";
import tailgateCalifornia1 from "@assets/events/tailgate-california-1.png";
import tailgateCanada1 from "@assets/events/tailgate-canada-1.png";
import tailgatePregame1 from "@assets/events/tailgate-pregame-1.png";

export const nationGames: Record<string, NationGame[]> = {
  "caniac-nation": [
    {
      id: "car-1",
      status: "LIVE",
      statusDetail: "2ND · 14:32",
      homeTeam: { name: "Hurricanes", abbreviation: "CAR", logo: NHL("car"), primaryColor: "#CE1126", record: "38-24-8", score: 3 },
      awayTeam: { name: "Rangers", abbreviation: "NYR", logo: NHL("nyr"), primaryColor: "#0038A8", record: "41-21-8", score: 2 },
      venue: "PNC Arena · Raleigh, NC",
      commentators: [
        { name: "Ron Francis", title: "Canes Legend · HoF 2007", avatar: C("ron-francis") },
        { name: "Mark Messier", title: "Rangers Legend · HoF 2007", avatar: C("mark-messier") },
      ],
      hasChat: true,
      hasInPerson: true,
      watchPartyEvents: [
        {
          id: "wp-car-1-a",
          venueName: "Carolina Ale House",
          address: "4809 Old Wake Forest Rd, Raleigh, NC",
          lat: 35.8354,
          lng: -78.5986,
          image: aleHouse1,
          description: "Official Caniac Nation watch party at Carolina Ale House Wake Forest. Drink specials all night, Canes gear giveaways, and a huge screen. Come early to grab a seat!",
          dateTime: "Today · 7:00 PM",
          attendeeCount: 142,
          attendees: [
            { name: "Jake M.", avatar: "https://i.pravatar.cc/40?img=11" },
            { name: "Sara K.", avatar: "https://i.pravatar.cc/40?img=12" },
            { name: "Brian T.", avatar: "https://i.pravatar.cc/40?img=13" },
            { name: "Chloe R.", avatar: "https://i.pravatar.cc/40?img=14" },
          ],
        },
        {
          id: "wp-car-1-b",
          venueName: "Tobacco Road Sports Cafe",
          address: "301 W Morgan St, Raleigh, NC",
          lat: 35.7796,
          lng: -78.6449,
          image: barHockey1,
          description: "Canes fans pack Tobacco Road for every home game. Great beer selection, multiple big screens, and the best crowd in Raleigh. Puck drops at 7!",
          dateTime: "Today · 7:00 PM",
          attendeeCount: 87,
          attendees: [
            { name: "Mike O.", avatar: "https://i.pravatar.cc/40?img=15" },
            { name: "Amy L.", avatar: "https://i.pravatar.cc/40?img=16" },
            { name: "Dave S.", avatar: "https://i.pravatar.cc/40?img=17" },
          ],
        },
        {
          id: "wp-car-1-c",
          venueName: "Fox & Hound Pub",
          address: "1528 E Franklin St, Chapel Hill, NC",
          lat: 35.9132,
          lng: -79.0558,
          image: brewery1,
          description: "Chapel Hill Caniacs unite! Watch the game with fellow fans at Fox & Hound. Wings and beer specials during the game.",
          dateTime: "Today · 7:00 PM",
          attendeeCount: 34,
          attendees: [
            { name: "Tina W.", avatar: "https://i.pravatar.cc/40?img=18" },
            { name: "Paul G.", avatar: "https://i.pravatar.cc/40?img=19" },
          ],
        },
        {
          id: "wp-car-1-tg",
          venueName: "PNC Arena Parking Lot Tailgate",
          address: "1400 Edwards Mill Rd, Raleigh, NC",
          lat: 35.8034,
          lng: -78.7220,
          image: tailgateHockey1,
          description: "Pregame tailgate at PNC Arena! Grills fired up, cold drinks, and fellow Caniacs. Lot opens 3 hours before puck drop. Bring your best Canes gear!",
          dateTime: "Today · 4:00 PM",
          attendeeCount: 238,
          attendees: [
            { name: "Matt R.", avatar: "https://i.pravatar.cc/40?img=50" },
            { name: "Ashley D.", avatar: "https://i.pravatar.cc/40?img=51" },
            { name: "Chris P.", avatar: "https://i.pravatar.cc/40?img=52" },
          ],
        },
      ],
    },
    {
      id: "car-2",
      status: "TODAY",
      statusDetail: "7:00 PM ET",
      homeTeam: { name: "Hurricanes", abbreviation: "CAR", logo: NHL("car"), primaryColor: "#CE1126", record: "38-24-8" },
      awayTeam: { name: "Bruins", abbreviation: "BOS", logo: NHL("bos"), primaryColor: "#FFB81C", record: "43-19-8" },
      venue: "PNC Arena · Raleigh, NC",
      commentators: [
        { name: "Ron Francis", title: "Canes Legend · HoF 2007", avatar: C("ron-francis") },
        { name: "Ray Bourque", title: "Bruins Legend · HoF 2004", avatar: C("ray-bourque") },
      ],
      hasChat: true,
      hasInPerson: true,
      watchPartyEvents: [
        {
          id: "wp-car-2-a",
          venueName: "Bonefish Grill Cary",
          address: "1540 Piney Plains Rd, Cary, NC",
          lat: 35.7927,
          lng: -78.7992,
          image: lounge1,
          description: "Canes vs Bruins watch party at Bonefish Grill. Great food and drinks, big screen TVs, and a welcoming crowd of Caniacs. Come hungry!",
          dateTime: "Tonight · 7:00 PM",
          attendeeCount: 58,
          attendees: [
            { name: "Rachel B.", avatar: "https://i.pravatar.cc/40?img=20" },
            { name: "Tom N.", avatar: "https://i.pravatar.cc/40?img=21" },
            { name: "Lisa C.", avatar: "https://i.pravatar.cc/40?img=22" },
          ],
        },
        {
          id: "wp-car-2-tg",
          venueName: "PNC Arena Parking Lot Tailgate",
          address: "1400 Edwards Mill Rd, Raleigh, NC",
          lat: 35.8034,
          lng: -78.7220,
          image: tailgateSouthern1,
          description: "Pre-game tailgate before Canes vs Bruins! Burgers, brats, and brews in the parking lot. Lot opens at 4 PM.",
          dateTime: "Tonight · 4:00 PM",
          attendeeCount: 195,
          attendees: [
            { name: "Nick H.", avatar: "https://i.pravatar.cc/40?img=53" },
            { name: "Emily S.", avatar: "https://i.pravatar.cc/40?img=54" },
          ],
        },
      ],
    },
    {
      id: "car-3",
      status: "UPCOMING",
      statusDetail: "SAT · 7:30 PM ET",
      homeTeam: { name: "Lightning", abbreviation: "TB", logo: NHL("tb"), primaryColor: "#002868", record: "36-26-8" },
      awayTeam: { name: "Hurricanes", abbreviation: "CAR", logo: NHL("car"), primaryColor: "#CE1126", record: "38-24-8" },
      venue: "Amalie Arena · Tampa, FL",
      commentators: [
        { name: "Martin St. Louis", title: "Lightning Legend · HoF 2018", avatar: NHL_HS(883) },
        { name: "Glen Wesley", title: "Canes Legend · '99 Cup Run", avatar: C("glen-wesley") },
      ],
      hasChat: true,
    },
    {
      id: "car-4",
      status: "FINAL",
      statusDetail: "FINAL · W 4–2",
      homeTeam: { name: "Hurricanes", abbreviation: "CAR", logo: NHL("car"), primaryColor: "#CE1126", record: "38-24-8", score: 4 },
      awayTeam: { name: "Penguins", abbreviation: "PIT", logo: NHL("pit"), primaryColor: "#FCB514", record: "29-32-9", score: 2 },
      venue: "PNC Arena · Raleigh, NC",
      commentators: [
        { name: "Ron Francis", title: "Canes Legend · HoF 2007", avatar: C("ron-francis") },
        { name: "Mario Lemieux", title: "Penguins Legend · HoF 1997", avatar: C("mario-lemieux") },
      ],
      hasChat: true,
    },
  ],

  "wolfpack-football-nation": [
    {
      id: "ncs-1",
      status: "FINAL",
      statusDetail: "FINAL · W 24–17",
      homeTeam: { name: "Wolfpack", abbreviation: "NCST", logo: NCAA("152"), primaryColor: "#CC0000", record: "8-4", score: 24 },
      awayTeam: { name: "Tigers", abbreviation: "CLEM", logo: NCAA("228"), primaryColor: "#F66733", record: "9-3", score: 17 },
      venue: "Carter-Finley Stadium · Raleigh, NC",
      commentators: [
        { name: "Philip Rivers", title: "Wolfpack Legend · NFL HoF 2023", avatar: NFL_HS(5529) },
        { name: "Brian Dawkins", title: "Clemson Alumni · NFL HoF 2018", avatar: NFL_HS(978) },
      ],
      hasChat: true,
    },
    {
      id: "ncs-2",
      status: "TODAY",
      statusDetail: "3:30 PM ET",
      homeTeam: { name: "Wolfpack", abbreviation: "NCST", logo: NCAA("152"), primaryColor: "#CC0000", record: "8-4" },
      awayTeam: { name: "Tar Heels", abbreviation: "UNC", logo: NCAA("153"), primaryColor: "#4B9CD3", record: "7-5" },
      venue: "Carter-Finley Stadium · Raleigh, NC",
      commentators: [
        { name: "Torry Holt", title: "Wolfpack Legend · NFL HoF 2019", avatar: NFL_HS(1757) },
        { name: "Lawrence Taylor", title: "UNC Legend · NFL HoF 1999", avatar: C("lawrence-taylor") },
      ],
      hasChat: true,
      hasInPerson: true,
      watchPartyEvents: [
        {
          id: "wp-ncs-2-a",
          venueName: "Players' Retreat",
          address: "105 Oberlin Rd, Raleigh, NC",
          lat: 35.7863,
          lng: -78.6628,
          image: barFootball1,
          description: "The classic Wolfpack game day spot! Watch NCST vs UNC at Players' Retreat with fellow Pack fans. Burgers and cold beers all game long.",
          dateTime: "Today · 12:30 PM",
          attendeeCount: 112,
          attendees: [
            { name: "Tyler G.", avatar: "https://i.pravatar.cc/40?img=55" },
            { name: "Jen M.", avatar: "https://i.pravatar.cc/40?img=56" },
            { name: "Mark B.", avatar: "https://i.pravatar.cc/40?img=57" },
          ],
        },
        {
          id: "wp-ncs-2-tg",
          venueName: "Carter-Finley Stadium Parking Tailgate",
          address: "4600 Trinity Rd, Raleigh, NC",
          lat: 35.8018,
          lng: -78.7189,
          image: tailgateFootball1,
          description: "THE rivalry game tailgate! Grills, cornhole, and red everywhere. Lot opens at 10 AM for the 3:30 kickoff. Go Pack!",
          dateTime: "Today · 10:00 AM",
          attendeeCount: 542,
          attendees: [
            { name: "Brandon S.", avatar: "https://i.pravatar.cc/40?img=58" },
            { name: "Katie W.", avatar: "https://i.pravatar.cc/40?img=59" },
            { name: "Derek L.", avatar: "https://i.pravatar.cc/40?img=60" },
            { name: "Sam T.", avatar: "https://i.pravatar.cc/40?img=61" },
          ],
        },
      ],
    },
    {
      id: "ncs-3",
      status: "UPCOMING",
      statusDetail: "SAT · 8:00 PM ET",
      homeTeam: { name: "Wolfpack", abbreviation: "NCST", logo: NCAA("152"), primaryColor: "#CC0000", record: "8-4" },
      awayTeam: { name: "Hurricanes", abbreviation: "MIA", logo: NCAA("97"), primaryColor: "#F47321", record: "6-6" },
      venue: "Carter-Finley Stadium · Raleigh, NC",
      commentators: [
        { name: "Philip Rivers", title: "Wolfpack Legend · NFL HoF 2023", avatar: NFL_HS(5529) },
        { name: "Jim Kelly", title: "Miami Alumni · NFL HoF 2002", avatar: C("jim-kelly") },
      ],
      hasChat: true,
    },
    {
      id: "ncs-4",
      status: "FINAL",
      statusDetail: "FINAL · L 21–28",
      homeTeam: { name: "Orange", abbreviation: "SYR", logo: NCAA("183"), primaryColor: "#F76900", record: "6-6", score: 28 },
      awayTeam: { name: "Wolfpack", abbreviation: "NCST", logo: NCAA("152"), primaryColor: "#CC0000", record: "8-4", score: 21 },
      venue: "JMA Wireless Dome · Syracuse, NY",
      commentators: [
        { name: "Floyd Little", title: "Syracuse Legend · NFL HoF 2010", avatar: C("floyd-little") },
        { name: "Torry Holt", title: "Wolfpack Legend · NFL HoF 2019", avatar: NFL_HS(1757) },
      ],
      hasChat: true,
    },
  ],

  "duke-basketball-nation": [
    {
      id: "duk-1",
      status: "LIVE",
      statusDetail: "2H · 14:32",
      homeTeam: { name: "Blue Devils", abbreviation: "DUKE", logo: NCAA("150"), primaryColor: "#003087", record: "22-8", score: 67 },
      awayTeam: { name: "Tar Heels", abbreviation: "UNC", logo: NCAA("153"), primaryColor: "#4B9CD3", record: "21-9", score: 61 },
      venue: "Cameron Indoor Stadium · Durham, NC",
      commentators: [
        { name: "Grant Hill", title: "Blue Devils Legend · HoF 2018", avatar: NBA_HS(336) },
        { name: "James Worthy", title: "Tar Heels Legend · HoF 2003", avatar: NBA_HS(3547) },
      ],
      hasChat: true,
      hasInPerson: true,
      watchPartyEvents: [
        {
          id: "wp-duk-1-a",
          venueName: "Bull City Ciderworks",
          address: "1517 E Main St, Durham, NC",
          lat: 35.9998,
          lng: -78.8852,
          image: brewery1,
          description: "Duke vs UNC watch party at Bull City Ciderworks! The most anticipated game of the year. Craft ciders on tap, big screens everywhere, and plenty of Blue Devil fans.",
          dateTime: "Today · 6:00 PM",
          attendeeCount: 176,
          attendees: [
            { name: "Grant H.", avatar: "https://i.pravatar.cc/40?img=40" },
            { name: "Shane B.", avatar: "https://i.pravatar.cc/40?img=41" },
            { name: "JJ R.", avatar: "https://i.pravatar.cc/40?img=42" },
          ],
        },
        {
          id: "wp-duk-1-b",
          venueName: "The Federal Bar Durham",
          address: "914 W Main St, Durham, NC",
          lat: 35.9964,
          lng: -78.9137,
          image: lounge1,
          description: "Blue Devils fan zone at The Federal. Great cocktails, huge outdoor screens, and live commentary before tip-off.",
          dateTime: "Today · 5:30 PM",
          attendeeCount: 68,
          attendees: [
            { name: "Mason P.", avatar: "https://i.pravatar.cc/40?img=43" },
            { name: "Elise T.", avatar: "https://i.pravatar.cc/40?img=44" },
          ],
        },
        {
          id: "wp-duk-1-tg",
          venueName: "Cameron Indoor Parking Lot Tailgate",
          address: "Cameron Blvd, Durham, NC",
          lat: 36.0019,
          lng: -78.9425,
          image: tailgateBasketball1,
          description: "Duke-UNC tailgate in the Cameron lot! Grill out with fellow Dukies before the biggest game of the year. Blue Devil face paint station included.",
          dateTime: "Today · 3:00 PM",
          attendeeCount: 325,
          attendees: [
            { name: "Jay W.", avatar: "https://i.pravatar.cc/40?img=45" },
            { name: "Quinn L.", avatar: "https://i.pravatar.cc/40?img=46" },
            { name: "Olivia K.", avatar: "https://i.pravatar.cc/40?img=47" },
          ],
        },
      ],
    },
    {
      id: "duk-2",
      status: "TODAY",
      statusDetail: "6:00 PM ET",
      homeTeam: { name: "Blue Devils", abbreviation: "DUKE", logo: NCAA("150"), primaryColor: "#003087", record: "22-8" },
      awayTeam: { name: "Orange", abbreviation: "SYR", logo: NCAA("183"), primaryColor: "#F76900", record: "15-14" },
      venue: "Cameron Indoor Stadium · Durham, NC",
      commentators: [
        { name: "Grant Hill", title: "Blue Devils Legend · HoF 2018", avatar: NBA_HS(336) },
        { name: "Dave Bing", title: "Syracuse Legend · HoF 1990", avatar: NBA_HS(4146) },
      ],
      hasChat: true,
    },
    {
      id: "duk-3",
      status: "UPCOMING",
      statusDetail: "SAT · 4:00 PM ET",
      homeTeam: { name: "Cavaliers", abbreviation: "UVA", logo: NCAA("258"), primaryColor: "#232D4B", record: "18-12" },
      awayTeam: { name: "Blue Devils", abbreviation: "DUKE", logo: NCAA("150"), primaryColor: "#003087", record: "22-8" },
      venue: "John Paul Jones Arena · Charlottesville, VA",
      commentators: [
        { name: "Ralph Sampson", title: "Cavaliers Legend · HoF 2012", avatar: NBA_HS(5964) },
        { name: "Grant Hill", title: "Blue Devils Legend · HoF 2018", avatar: NBA_HS(336) },
      ],
      hasChat: true,
    },
    {
      id: "duk-4",
      status: "FINAL",
      statusDetail: "FINAL · W 84–71",
      homeTeam: { name: "Blue Devils", abbreviation: "DUKE", logo: NCAA("150"), primaryColor: "#003087", record: "22-8", score: 84 },
      awayTeam: { name: "Wolfpack", abbreviation: "NCST", logo: NCAA("152"), primaryColor: "#CC0000", record: "14-16", score: 71 },
      venue: "Cameron Indoor Stadium · Durham, NC",
      commentators: [
        { name: "Grant Hill", title: "Blue Devils Legend · HoF 2018", avatar: NBA_HS(336) },
        { name: "Torry Holt", title: "Wolfpack All-Time Legend", avatar: NFL_HS(1757) },
      ],
      hasChat: true,
    },
  ],

  "clemson-nation": [
    {
      id: "cle-1",
      status: "LIVE",
      statusDetail: "Q3 · 7:12",
      homeTeam: { name: "Tigers", abbreviation: "CLEM", logo: NCAA("228"), primaryColor: "#F66733", record: "9-3", score: 24 },
      awayTeam: { name: "Seminoles", abbreviation: "FSU", logo: NCAA("52"), primaryColor: "#782F40", record: "8-4", score: 17 },
      venue: "Memorial Stadium · Clemson, SC",
      commentators: [
        { name: "Brian Dawkins", title: "Tigers Legend · NFL HoF 2018", avatar: NFL_HS(978) },
        { name: "Deion Sanders", title: "Seminoles Legend · NFL HoF 2011", avatar: C("deion-sanders") },
      ],
      hasChat: true,
      hasInPerson: true,
      watchPartyEvents: [
        {
          id: "wp-cle-1-a",
          venueName: "Tiger Town Tavern",
          address: "368 College Ave, Clemson, SC",
          lat: 34.6834,
          lng: -82.8374,
          image: barFootball1,
          description: "The heart of Clemson game day! Watch Tigers vs Seminoles at Tiger Town Tavern. Drink specials and orange everywhere.",
          dateTime: "Today · 6:00 PM",
          attendeeCount: 198,
          attendees: [
            { name: "Dabo S.", avatar: "https://i.pravatar.cc/40?img=62" },
            { name: "Trevor L.", avatar: "https://i.pravatar.cc/40?img=63" },
          ],
        },
        {
          id: "wp-cle-1-tg",
          venueName: "Memorial Stadium Parking Tailgate",
          address: "1 Avenue of Champions, Clemson, SC",
          lat: 34.6804,
          lng: -82.8432,
          image: tailgateSouthern1,
          description: "Death Valley tailgate! Smokers, grills, and the best southern tailgate food in the ACC. Howard's Rock awaits!",
          dateTime: "Today · 2:00 PM",
          attendeeCount: 678,
          attendees: [
            { name: "CJ S.", avatar: "https://i.pravatar.cc/40?img=64" },
            { name: "Sammy W.", avatar: "https://i.pravatar.cc/40?img=65" },
            { name: "Hunter R.", avatar: "https://i.pravatar.cc/40?img=66" },
          ],
        },
      ],
    },
    {
      id: "cle-2",
      status: "TODAY",
      statusDetail: "3:30 PM ET",
      homeTeam: { name: "Tigers", abbreviation: "CLEM", logo: NCAA("228"), primaryColor: "#F66733", record: "9-3" },
      awayTeam: { name: "Yellow Jackets", abbreviation: "GT", logo: NCAA("59"), primaryColor: "#B3A369", record: "5-7" },
      venue: "Memorial Stadium · Clemson, SC",
      commentators: [
        { name: "Brian Dawkins", title: "Tigers Legend · NFL HoF 2018", avatar: NFL_HS(978) },
        { name: "Calvin Johnson", title: "Yellow Jackets Legend · NFL HoF 2021", avatar: NFL_HS(10447) },
      ],
      hasChat: true,
    },
    {
      id: "cle-3",
      status: "UPCOMING",
      statusDetail: "SAT · 8:00 PM ET",
      homeTeam: { name: "Tigers", abbreviation: "CLEM", logo: NCAA("228"), primaryColor: "#F66733", record: "9-3" },
      awayTeam: { name: "Fighting Irish", abbreviation: "ND", logo: NCAA("87"), primaryColor: "#0C2340", record: "10-2" },
      venue: "Memorial Stadium · Clemson, SC",
      commentators: [
        { name: "Brian Dawkins", title: "Tigers Legend · NFL HoF 2018", avatar: NFL_HS(978) },
        { name: "Tim Brown", title: "Notre Dame Legend · NFL HoF 2015", avatar: C("tim-brown") },
      ],
      hasChat: true,
    },
    {
      id: "cle-4",
      status: "FINAL",
      statusDetail: "FINAL · W 31–14",
      homeTeam: { name: "Tigers", abbreviation: "CLEM", logo: NCAA("228"), primaryColor: "#F66733", record: "9-3", score: 31 },
      awayTeam: { name: "Panthers", abbreviation: "PITT", logo: NCAA("221"), primaryColor: "#003594", record: "5-7", score: 14 },
      venue: "Memorial Stadium · Clemson, SC",
      commentators: [
        { name: "CJ Spiller", title: "Tigers Legend · 2010 Heisman Finalist", avatar: NFL_HS(13203) },
        { name: "Mike Ditka", title: "Pittsburgh Legend · NFL HoF 1988", avatar: C("mike-ditka") },
      ],
      hasChat: true,
    },
  ],

  "hokie-nation": [
    {
      id: "vt-1",
      status: "LIVE",
      statusDetail: "Q4 · 4:20",
      homeTeam: { name: "Hokies", abbreviation: "VT", logo: NCAA("259"), primaryColor: "#CF4420", record: "7-5", score: 17 },
      awayTeam: { name: "Hurricanes", abbreviation: "MIA", logo: NCAA("97"), primaryColor: "#F47321", record: "6-6", score: 14 },
      venue: "Lane Stadium · Blacksburg, VA",
      commentators: [
        { name: "Bruce Smith", title: "Hokies Legend · NFL HoF 2009", avatar: C("bruce-smith") },
        { name: "Ray Lewis", title: "Miami Alumni · NFL HoF 2018", avatar: NFL_HS(964) },
      ],
      hasChat: true,
    },
    {
      id: "vt-2",
      status: "TODAY",
      statusDetail: "7:30 PM ET",
      homeTeam: { name: "Hokies", abbreviation: "VT", logo: NCAA("259"), primaryColor: "#CF4420", record: "7-5" },
      awayTeam: { name: "Tigers", abbreviation: "CLEM", logo: NCAA("228"), primaryColor: "#F66733", record: "9-3" },
      venue: "Lane Stadium · Blacksburg, VA",
      commentators: [
        { name: "Bruce Smith", title: "Hokies Legend · NFL HoF 2009", avatar: C("bruce-smith") },
        { name: "Brian Dawkins", title: "Clemson Alumni · NFL HoF 2018", avatar: NFL_HS(978) },
      ],
      hasChat: true,
    },
    {
      id: "vt-3",
      status: "UPCOMING",
      statusDetail: "SUN · 3:30 PM ET",
      homeTeam: { name: "Hokies", abbreviation: "VT", logo: NCAA("259"), primaryColor: "#CF4420", record: "7-5" },
      awayTeam: { name: "Panthers", abbreviation: "PITT", logo: NCAA("221"), primaryColor: "#003594", record: "5-7" },
      venue: "Lane Stadium · Blacksburg, VA",
      commentators: [
        { name: "Michael Vick", title: "Hokies Legend · Pro Bowl 2002", avatar: NFL_HS(2549) },
        { name: "Mike Ditka", title: "Pitt Alumni · NFL HoF 1988", avatar: C("mike-ditka") },
      ],
      hasChat: true,
    },
    {
      id: "vt-4",
      status: "FINAL",
      statusDetail: "FINAL · W 24–13",
      homeTeam: { name: "Hokies", abbreviation: "VT", logo: NCAA("259"), primaryColor: "#CF4420", record: "7-5", score: 24 },
      awayTeam: { name: "Blue Devils", abbreviation: "DUKE", logo: NCAA("150"), primaryColor: "#003087", record: "4-8", score: 13 },
      venue: "Lane Stadium · Blacksburg, VA",
      commentators: [
        { name: "Bruce Smith", title: "Hokies Legend · NFL HoF 2009", avatar: C("bruce-smith") },
        { name: "Grant Hill", title: "Duke All-Time Great · HoF 2018", avatar: NBA_HS(336) },
      ],
      hasChat: true,
    },
  ],

  "tarheel-nation": [
    {
      id: "unc-1",
      status: "LIVE",
      statusDetail: "2H · 14:32",
      homeTeam: { name: "Blue Devils", abbreviation: "DUKE", logo: NCAA("150"), primaryColor: "#003087", record: "22-8", score: 67 },
      awayTeam: { name: "Tar Heels", abbreviation: "UNC", logo: NCAA("153"), primaryColor: "#4B9CD3", record: "21-9", score: 61 },
      venue: "Cameron Indoor Stadium · Durham, NC",
      commentators: [
        { name: "Grant Hill", title: "Blue Devils Legend · HoF 2018", avatar: NBA_HS(336) },
        { name: "James Worthy", title: "Tar Heels Legend · HoF 2003", avatar: NBA_HS(3547) },
      ],
      hasChat: true,
    },
    {
      id: "unc-2",
      status: "TODAY",
      statusDetail: "8:00 PM ET",
      homeTeam: { name: "Tar Heels", abbreviation: "UNC", logo: NCAA("153"), primaryColor: "#4B9CD3", record: "21-9" },
      awayTeam: { name: "Cavaliers", abbreviation: "UVA", logo: NCAA("258"), primaryColor: "#232D4B", record: "18-12" },
      venue: "Dean E. Smith Center · Chapel Hill, NC",
      commentators: [
        { name: "Michael Jordan", title: "Tar Heels Legend · HoF 2009", avatar: NBA_HS(1035) },
        { name: "Ralph Sampson", title: "Cavaliers Legend · HoF 2012", avatar: NBA_HS(5964) },
      ],
      hasChat: true,
    },
    {
      id: "unc-3",
      status: "UPCOMING",
      statusDetail: "SAT · 2:00 PM ET",
      homeTeam: { name: "Wolfpack", abbreviation: "NCST", logo: NCAA("152"), primaryColor: "#CC0000", record: "14-16" },
      awayTeam: { name: "Tar Heels", abbreviation: "UNC", logo: NCAA("153"), primaryColor: "#4B9CD3", record: "21-9" },
      venue: "PNC Arena · Raleigh, NC",
      commentators: [
        { name: "Philip Rivers", title: "NC State All-Time Great · HoF 2023", avatar: NFL_HS(5529) },
        { name: "James Worthy", title: "Tar Heels Legend · HoF 2003", avatar: NBA_HS(3547) },
      ],
      hasChat: true,
    },
    {
      id: "unc-4",
      status: "FINAL",
      statusDetail: "FINAL · W 82–71",
      homeTeam: { name: "Tar Heels", abbreviation: "UNC", logo: NCAA("153"), primaryColor: "#4B9CD3", record: "21-9", score: 82 },
      awayTeam: { name: "Orange", abbreviation: "SYR", logo: NCAA("183"), primaryColor: "#F76900", record: "15-14", score: 71 },
      venue: "Dean E. Smith Center · Chapel Hill, NC",
      commentators: [
        { name: "Phil Ford", title: "Tar Heels Legend · HoF 2021", avatar: NBA_HS(4950) },
        { name: "Dave Bing", title: "Syracuse Legend · HoF 1990", avatar: NBA_HS(4146) },
      ],
      hasChat: true,
    },
  ],

  "warrior-nation": [
    {
      id: "gsw-1",
      status: "LIVE",
      statusDetail: "Q3 · 7:42",
      homeTeam: { name: "Warriors", abbreviation: "GSW", logo: NBA("gs"), primaryColor: "#1D428A", record: "35-26", score: 89 },
      awayTeam: { name: "Lakers", abbreviation: "LAL", logo: NBA("lal"), primaryColor: "#552583", record: "34-27", score: 84 },
      venue: "Chase Center · San Francisco, CA",
      commentators: [
        { name: "Rick Barry", title: "Warriors Legend · HoF 1987", avatar: NBA_HS(4122) },
        { name: "Magic Johnson", title: "Lakers Legend · HoF 2002", avatar: NBA_HS(2334) },
      ],
      hasChat: true,
      hasInPerson: true,
      watchPartyEvents: [
        {
          id: "wp-gsw-1-a",
          venueName: "The Cheesecake Factory Mission Bay",
          address: "251 S Airport Blvd, South San Francisco, CA",
          lat: 37.6540,
          lng: -122.4042,
          image: restaurantSports1,
          description: "Warriors vs Lakers watch party! Join us for the biggest game of the week. Half-off apps during the first half, and prize giveaways if the Dubs win!",
          dateTime: "Tonight · 7:30 PM",
          attendeeCount: 211,
          attendees: [
            { name: "Kevin L.", avatar: "https://i.pravatar.cc/40?img=1" },
            { name: "Steph F.", avatar: "https://i.pravatar.cc/40?img=2" },
            { name: "Dray G.", avatar: "https://i.pravatar.cc/40?img=3" },
            { name: "Klay T.", avatar: "https://i.pravatar.cc/40?img=4" },
          ],
        },
        {
          id: "wp-gsw-1-b",
          venueName: "SFO Sports Bar & Grill",
          address: "8 The Embarcadero, San Francisco, CA",
          lat: 37.7955,
          lng: -122.3937,
          image: rooftopBar1,
          description: "Embarcadero Warriors fans meetup. Great views, cold beers, and fellow Warrior Nation members. We show every game.",
          dateTime: "Tonight · 7:30 PM",
          attendeeCount: 74,
          attendees: [
            { name: "Chris W.", avatar: "https://i.pravatar.cc/40?img=5" },
            { name: "Jordan B.", avatar: "https://i.pravatar.cc/40?img=6" },
          ],
        },
        {
          id: "wp-gsw-1-tg",
          venueName: "Chase Center Parking Lot Tailgate",
          address: "1 Warriors Way, San Francisco, CA",
          lat: 37.7680,
          lng: -122.3879,
          image: tailgateCalifornia1,
          description: "Pre-game tailgate at Chase Center! Bay Area BBQ, Dub Nation flags, and the best energy in the parking lot. Arrive early for the best spots.",
          dateTime: "Tonight · 5:00 PM",
          attendeeCount: 389,
          attendees: [
            { name: "Andre I.", avatar: "https://i.pravatar.cc/40?img=7" },
            { name: "Shaun L.", avatar: "https://i.pravatar.cc/40?img=8" },
            { name: "Dray M.", avatar: "https://i.pravatar.cc/40?img=9" },
          ],
        },
      ],
    },
    {
      id: "gsw-2",
      status: "TODAY",
      statusDetail: "7:30 PM ET",
      homeTeam: { name: "Celtics", abbreviation: "BOS", logo: NBA("bos"), primaryColor: "#007A33", record: "46-14" },
      awayTeam: { name: "Warriors", abbreviation: "GSW", logo: NBA("gs"), primaryColor: "#1D428A", record: "35-26" },
      venue: "TD Garden · Boston, MA",
      commentators: [
        { name: "Bill Russell", title: "Celtics Legend · HoF 1975", avatar: NBA_HS(43113) },
        { name: "Chris Mullin", title: "Warriors Legend · HoF 2011", avatar: NBA_HS(582) },
      ],
      hasChat: true,
    },
    {
      id: "gsw-3",
      status: "UPCOMING",
      statusDetail: "SUN · 8:30 PM ET",
      homeTeam: { name: "Warriors", abbreviation: "GSW", logo: NBA("gs"), primaryColor: "#1D428A", record: "35-26" },
      awayTeam: { name: "Suns", abbreviation: "PHX", logo: NBA("phx"), primaryColor: "#1D1160", record: "28-33" },
      venue: "Chase Center · San Francisco, CA",
      commentators: [
        { name: "Nate Thurmond", title: "Warriors Legend · HoF 1984", avatar: NBA_HS(4139) },
        { name: "Charles Barkley", title: "Suns Legend · HoF 2006", avatar: NBA_HS(37) },
      ],
      hasChat: true,
      hasInPerson: true,
      watchPartyEvents: [
        {
          id: "wp-gsw-3-a",
          venueName: "Thirsty Bear Brewing Co.",
          address: "661 Howard St, San Francisco, CA",
          lat: 37.7845,
          lng: -122.3994,
          image: brewery1,
          description: "Warriors vs Suns pre-game watch party starting at 7PM. Craft beers, organic tapas, and great company. Book your spot early!",
          dateTime: "SUN · 8:00 PM",
          attendeeCount: 93,
          attendees: [
            { name: "Alex R.", avatar: "https://i.pravatar.cc/40?img=7" },
            { name: "Mia P.", avatar: "https://i.pravatar.cc/40?img=8" },
            { name: "Sam H.", avatar: "https://i.pravatar.cc/40?img=9" },
          ],
        },
        {
          id: "wp-gsw-3-tg",
          venueName: "Chase Center Parking Lot Tailgate",
          address: "1 Warriors Way, San Francisco, CA",
          lat: 37.7680,
          lng: -122.3879,
          image: tailgatePregame1,
          description: "Sunday tailgate before Warriors vs Suns! Burgers on the grill, cold ones in the cooler, and Dub Nation pride on display.",
          dateTime: "SUN · 5:30 PM",
          attendeeCount: 256,
          attendees: [
            { name: "Gary P.", avatar: "https://i.pravatar.cc/40?img=10" },
            { name: "Liz C.", avatar: "https://i.pravatar.cc/40?img=11" },
          ],
        },
      ],
    },
    {
      id: "gsw-4",
      status: "FINAL",
      statusDetail: "FINAL · L 108–115",
      homeTeam: { name: "Nuggets", abbreviation: "DEN", logo: NBA("den"), primaryColor: "#0E2240", record: "40-21", score: 115 },
      awayTeam: { name: "Warriors", abbreviation: "GSW", logo: NBA("gs"), primaryColor: "#1D428A", record: "35-26", score: 108 },
      venue: "Ball Arena · Denver, CO",
      commentators: [
        { name: "Alex English", title: "Nuggets Legend · HoF 1997", avatar: NBA_HS(4900) },
        { name: "Rick Barry", title: "Warriors Legend · HoF 1987", avatar: NBA_HS(4122) },
      ],
      hasChat: true,
    },
  ],

  "laker-nation": [
    {
      id: "lal-1",
      status: "LIVE",
      statusDetail: "Q3 · 7:42",
      homeTeam: { name: "Warriors", abbreviation: "GSW", logo: NBA("gs"), primaryColor: "#1D428A", record: "35-26", score: 89 },
      awayTeam: { name: "Lakers", abbreviation: "LAL", logo: NBA("lal"), primaryColor: "#552583", record: "34-27", score: 84 },
      venue: "Chase Center · San Francisco, CA",
      commentators: [
        { name: "Rick Barry", title: "Warriors Legend · HoF 1987", avatar: NBA_HS(4122) },
        { name: "Magic Johnson", title: "Lakers Legend · HoF 2002", avatar: NBA_HS(2334) },
      ],
      hasChat: true,
      hasInPerson: true,
      watchPartyEvents: [
        {
          id: "wp-lal-1-a",
          venueName: "Dave & Buster's Hollywood",
          address: "6801 Hollywood Blvd, Los Angeles, CA",
          lat: 34.1016,
          lng: -118.3386,
          image: restaurantSports1,
          description: "Laker Nation at D&B Hollywood! Watch the game on massive screens while enjoying food and arcade games. Rep your purple and gold!",
          dateTime: "Tonight · 7:30 PM",
          attendeeCount: 189,
          attendees: [
            { name: "LJ F.", avatar: "https://i.pravatar.cc/40?img=30" },
            { name: "AD D.", avatar: "https://i.pravatar.cc/40?img=31" },
            { name: "Russ W.", avatar: "https://i.pravatar.cc/40?img=32" },
          ],
        },
        {
          id: "wp-lal-1-tg",
          venueName: "Chase Center Parking Lot Tailgate",
          address: "1 Warriors Way, San Francisco, CA",
          lat: 37.7680,
          lng: -122.3879,
          image: tailgateCalifornia1,
          description: "Away game tailgate for Laker Nation! Find the purple & gold tents in Lot A. Cold drinks, good vibes, and Showtime energy.",
          dateTime: "Tonight · 5:00 PM",
          attendeeCount: 145,
          attendees: [
            { name: "Phil J.", avatar: "https://i.pravatar.cc/40?img=33" },
            { name: "Byron S.", avatar: "https://i.pravatar.cc/40?img=34" },
          ],
        },
      ],
    },
    {
      id: "lal-2",
      status: "TODAY",
      statusDetail: "8:00 PM ET",
      homeTeam: { name: "Lakers", abbreviation: "LAL", logo: NBA("lal"), primaryColor: "#552583", record: "34-27" },
      awayTeam: { name: "Celtics", abbreviation: "BOS", logo: NBA("bos"), primaryColor: "#007A33", record: "46-14" },
      venue: "Crypto.com Arena · Los Angeles, CA",
      commentators: [
        { name: "Kareem Abdul-Jabbar", title: "Lakers Legend · HoF 1995", avatar: NBA_HS(4145) },
        { name: "Bill Russell", title: "Celtics Legend · HoF 1975", avatar: NBA_HS(43113) },
      ],
      hasChat: true,
      hasInPerson: true,
      watchPartyEvents: [
        {
          id: "wp-lal-2-a",
          venueName: "The Rooftop at The Standard",
          address: "550 S Flower St, Los Angeles, CA",
          lat: 34.0494,
          lng: -118.2617,
          image: rooftopBar1,
          description: "Lakers vs Celtics watch party at The Standard Rooftop. Downtown LA views, celebrity sightings, and Laker Nation energy. No cover with a player jersey!",
          dateTime: "Tonight · 8:00 PM",
          attendeeCount: 310,
          attendees: [
            { name: "Shaq O.", avatar: "https://i.pravatar.cc/40?img=33" },
            { name: "Magic J.", avatar: "https://i.pravatar.cc/40?img=34" },
            { name: "Kobe F.", avatar: "https://i.pravatar.cc/40?img=35" },
            { name: "Jerry W.", avatar: "https://i.pravatar.cc/40?img=36" },
          ],
        },
        {
          id: "wp-lal-2-b",
          venueName: "StubHub Sports Bar",
          address: "1001 W Olympic Blvd, Los Angeles, CA",
          lat: 34.0431,
          lng: -118.2679,
          image: barBasketball1,
          description: "Purple and gold night at StubHub Sports Bar! This is the biggest Lakers vs Celtics of the year. We have reservations — first come, first served. 21+.",
          dateTime: "Tonight · 8:00 PM",
          attendeeCount: 128,
          attendees: [
            { name: "Pau G.", avatar: "https://i.pravatar.cc/40?img=37" },
            { name: "Derek F.", avatar: "https://i.pravatar.cc/40?img=38" },
          ],
        },
        {
          id: "wp-lal-2-tg",
          venueName: "Crypto.com Arena Parking Tailgate",
          address: "1111 S Figueroa St, Los Angeles, CA",
          lat: 34.0430,
          lng: -118.2673,
          image: tailgateBasketball1,
          description: "Lakers vs Celtics tailgate in the Crypto.com Arena lot! Purple & gold grills, music, and the biggest game of the year. Get here early!",
          dateTime: "Tonight · 5:00 PM",
          attendeeCount: 412,
          attendees: [
            { name: "Earvin J.", avatar: "https://i.pravatar.cc/40?img=39" },
            { name: "Kareem A.", avatar: "https://i.pravatar.cc/40?img=40" },
            { name: "Wilt C.", avatar: "https://i.pravatar.cc/40?img=41" },
          ],
        },
      ],
    },
    {
      id: "lal-3",
      status: "UPCOMING",
      statusDetail: "SAT · 7:30 PM ET",
      homeTeam: { name: "Heat", abbreviation: "MIA", logo: NBA("mia"), primaryColor: "#98002E", record: "32-29" },
      awayTeam: { name: "Lakers", abbreviation: "LAL", logo: NBA("lal"), primaryColor: "#552583", record: "34-27" },
      venue: "Kaseya Center · Miami, FL",
      commentators: [
        { name: "Alonzo Mourning", title: "Heat Legend · HoF 2014", avatar: NBA_HS(580) },
        { name: "Shaquille O'Neal", title: "Lakers Legend · HoF 2016", avatar: NBA_HS(614) },
      ],
      hasChat: true,
    },
    {
      id: "lal-4",
      status: "FINAL",
      statusDetail: "FINAL · W 112–98",
      homeTeam: { name: "Lakers", abbreviation: "LAL", logo: NBA("lal"), primaryColor: "#552583", record: "34-27", score: 112 },
      awayTeam: { name: "Grizzlies", abbreviation: "MEM", logo: NBA("mem"), primaryColor: "#5D76A9", record: "24-37", score: 98 },
      venue: "Crypto.com Arena · Los Angeles, CA",
      commentators: [
        { name: "Jerry West", title: "Lakers Legend · HoF 1980", avatar: NBA_HS(4151) },
        { name: "James Worthy", title: "Lakers Legend · HoF 2003", avatar: NBA_HS(3547) },
      ],
      hasChat: true,
    },
  ],

  "calgary-flames": [
    {
      id: "cgy-1",
      status: "LIVE",
      statusDetail: "2ND · 8:44",
      homeTeam: { name: "Oilers", abbreviation: "EDM", logo: NHL("edm"), primaryColor: "#FF4C00", record: "42-20-8", score: 3 },
      awayTeam: { name: "Flames", abbreviation: "CGY", logo: NHL("cgy"), primaryColor: "#C8102E", record: "34-27-9", score: 2 },
      venue: "Rogers Place · Edmonton, AB",
      commentators: [
        { name: "Wayne Gretzky", title: "Oilers Legend · HoF 1999", avatar: C("wayne-gretzky") },
        { name: "Lanny McDonald", title: "Flames Legend · HoF 1992", avatar: C("lanny-mcdonald") },
      ],
      hasChat: true,
      hasInPerson: true,
      watchPartyEvents: [
        {
          id: "wp-cgy-1-a",
          venueName: "National on 10th",
          address: "341 10 Ave SW, Calgary, AB",
          lat: 51.0427,
          lng: -114.0719,
          image: barHockey1,
          description: "Battle of Alberta watch party! Join Flames fans at National on 10th for the biggest rivalry in hockey. Drink specials and prizes.",
          dateTime: "Tonight · 8:00 PM",
          attendeeCount: 167,
          attendees: [
            { name: "Lanny M.", avatar: "https://i.pravatar.cc/40?img=70" },
            { name: "Jarome I.", avatar: "https://i.pravatar.cc/40?img=71" },
          ],
        },
        {
          id: "wp-cgy-1-tg",
          venueName: "Rogers Place Parking Lot Tailgate",
          address: "10220 104 Ave NW, Edmonton, AB",
          lat: 53.5469,
          lng: -113.4981,
          image: tailgateCanada1,
          description: "Battle of Alberta tailgate! Flames fans takeover the Rogers Place lot. Hot chocolate, burgers, and C of Red spirit in the cold!",
          dateTime: "Tonight · 5:30 PM",
          attendeeCount: 198,
          attendees: [
            { name: "Theo F.", avatar: "https://i.pravatar.cc/40?img=72" },
            { name: "Mike G.", avatar: "https://i.pravatar.cc/40?img=73" },
            { name: "Al M.", avatar: "https://i.pravatar.cc/40?img=74" },
          ],
        },
      ],
    },
    {
      id: "cgy-2",
      status: "TODAY",
      statusDetail: "9:00 PM ET",
      homeTeam: { name: "Flames", abbreviation: "CGY", logo: NHL("cgy"), primaryColor: "#C8102E", record: "34-27-9" },
      awayTeam: { name: "Canucks", abbreviation: "VAN", logo: NHL("van"), primaryColor: "#00843D", record: "38-23-9" },
      venue: "Scotiabank Saddledome · Calgary, AB",
      commentators: [
        { name: "Al MacInnis", title: "Flames Legend · HoF 2007", avatar: C("al-macinnis") },
        { name: "Trevor Linden", title: "Canucks Legend · HoF 2016", avatar: C("trevor-linden") },
      ],
      hasChat: true,
    },
    {
      id: "cgy-3",
      status: "UPCOMING",
      statusDetail: "SAT · 7:00 PM ET",
      homeTeam: { name: "Maple Leafs", abbreviation: "TOR", logo: NHL("tor"), primaryColor: "#00205B", record: "36-26-8" },
      awayTeam: { name: "Flames", abbreviation: "CGY", logo: NHL("cgy"), primaryColor: "#C8102E", record: "34-27-9" },
      venue: "Scotiabank Arena · Toronto, ON",
      commentators: [
        { name: "Borje Salming", title: "Maple Leafs Legend · HoF 1996", avatar: C("borje-salming") },
        { name: "Joe Nieuwendyk", title: "Flames Legend · HoF 2011", avatar: C("joe-nieuwendyk") },
      ],
      hasChat: true,
    },
    {
      id: "cgy-4",
      status: "FINAL",
      statusDetail: "FINAL · W 3–1",
      homeTeam: { name: "Flames", abbreviation: "CGY", logo: NHL("cgy"), primaryColor: "#C8102E", record: "34-27-9", score: 3 },
      awayTeam: { name: "Jets", abbreviation: "WPG", logo: NHL("wpg"), primaryColor: "#004C97", record: "40-21-9", score: 1 },
      venue: "Scotiabank Saddledome · Calgary, AB",
      commentators: [
        { name: "Lanny McDonald", title: "Flames Legend · HoF 1992", avatar: C("lanny-mcdonald") },
        { name: "Dale Hawerchuk", title: "Jets Legend · HoF 2001", avatar: C("dale-hawerchuk") },
      ],
      hasChat: true,
    },
    {
      id: "cgy-5",
      status: "UPCOMING",
      statusDetail: "WED · 9:30 PM ET",
      homeTeam: { name: "Flames", abbreviation: "CGY", logo: NHL("cgy"), primaryColor: "#C8102E", record: "34-27-9" },
      awayTeam: { name: "Wild", abbreviation: "MIN", logo: NHL("min"), primaryColor: "#154734", record: "37-24-9" },
      venue: "Scotiabank Saddledome · Calgary, AB",
      commentators: [
        { name: "Al MacInnis", title: "Flames Legend · HoF 2007", avatar: C("al-macinnis") },
        { name: "Neal Broten", title: "Wild Legend · HoF 2000", avatar: NHL_HS(3764) },
      ],
      hasChat: true,
    },
  ],

  "caniac-nation-extra": [
    {
      id: "car-5",
      status: "FINAL",
      statusDetail: "FINAL · W 5–2",
      homeTeam: { name: "Hurricanes", abbreviation: "CAR", logo: NHL("car"), primaryColor: "#CE1126", record: "39-24-8", score: 5 },
      awayTeam: { name: "Lightning", abbreviation: "TB", logo: NHL("tb"), primaryColor: "#002868", record: "36-27-8", score: 2 },
      venue: "PNC Arena · Raleigh, NC",
      commentators: [
        { name: "Ron Francis", title: "Canes Legend · HoF 2007", avatar: C("ron-francis") },
        { name: "Martin St. Louis", title: "Lightning Legend · HoF 2018", avatar: NHL_HS(883) },
      ],
      hasChat: true,
    },
    {
      id: "car-6",
      status: "UPCOMING",
      statusDetail: "THU · 7:00 PM ET",
      homeTeam: { name: "Panthers", abbreviation: "FLA", logo: NHL("fla"), primaryColor: "#041E42", record: "44-17-9" },
      awayTeam: { name: "Hurricanes", abbreviation: "CAR", logo: NHL("car"), primaryColor: "#CE1126", record: "39-24-8" },
      venue: "Amerant Bank Arena · Sunrise, FL",
      commentators: [
        { name: "Bill Lindsay", title: "Panthers Legend · '96 Finals", avatar: NHL_HS(4145) },
        { name: "Glen Wesley", title: "Canes Legend · '99 Cup Run", avatar: C("glen-wesley") },
      ],
      hasChat: true,
    },
  ],

  "laker-nation-extra": [
    {
      id: "lal-5",
      status: "FINAL",
      statusDetail: "FINAL · W 118–104",
      homeTeam: { name: "Lakers", abbreviation: "LAL", logo: NBA("lal"), primaryColor: "#552583", record: "35-27", score: 118 },
      awayTeam: { name: "Nets", abbreviation: "BKN", logo: NBA("bkn"), primaryColor: "#000000", record: "18-43", score: 104 },
      venue: "Crypto.com Arena · Los Angeles, CA",
      commentators: [
        { name: "Jerry West", title: "Lakers Legend · HoF 1980", avatar: NBA_HS(4151) },
        { name: "Julius Erving", title: "Nets Legend · HoF 1993", avatar: NBA_HS(4149) },
      ],
      hasChat: true,
    },
    {
      id: "lal-6",
      status: "UPCOMING",
      statusDetail: "FRI · 10:00 PM ET",
      homeTeam: { name: "Lakers", abbreviation: "LAL", logo: NBA("lal"), primaryColor: "#552583", record: "35-27" },
      awayTeam: { name: "Thunder", abbreviation: "OKC", logo: NBA("okc"), primaryColor: "#007AC1", record: "52-9" },
      venue: "Crypto.com Arena · Los Angeles, CA",
      commentators: [
        { name: "Shaquille O'Neal", title: "Lakers Legend · HoF 2016", avatar: NBA_HS(614) },
        { name: "Kevin Durant", title: "Thunder Legend · MVP 2014", avatar: NBA_HS(201142) },
      ],
      hasChat: true,
    },
  ],

  "duke-extra": [
    {
      id: "duk-5",
      status: "FINAL",
      statusDetail: "FINAL · W 91–78",
      homeTeam: { name: "Blue Devils", abbreviation: "DUKE", logo: NCAA("150"), primaryColor: "#003087", record: "23-8", score: 91 },
      awayTeam: { name: "Demon Deacons", abbreviation: "WAKE", logo: NCAA("154"), primaryColor: "#9E7E38", record: "12-18", score: 78 },
      venue: "Cameron Indoor Stadium · Durham, NC",
      commentators: [
        { name: "Grant Hill", title: "Blue Devils Legend · HoF 2018", avatar: NBA_HS(336) },
        { name: "Muggsy Bogues", title: "Demon Deacons Legend", avatar: NBA_HS(434) },
      ],
      hasChat: true,
    },
    {
      id: "duk-6",
      status: "UPCOMING",
      statusDetail: "SUN · 6:00 PM ET",
      homeTeam: { name: "Blue Devils", abbreviation: "DUKE", logo: NCAA("150"), primaryColor: "#003087", record: "23-8" },
      awayTeam: { name: "Fighting Irish", abbreviation: "ND", logo: NCAA("87"), primaryColor: "#0C2340", record: "17-14" },
      venue: "Cameron Indoor Stadium · Durham, NC",
      commentators: [
        { name: "Shane Battier", title: "Blue Devils Legend · 2001 Champ", avatar: NBA_HS(9508) },
        { name: "Austin Carr", title: "Notre Dame Legend · HoF 1984", avatar: NBA_HS(4137) },
      ],
      hasChat: true,
    },
  ],

  "clemson-extra": [
    {
      id: "cle-5",
      status: "FINAL",
      statusDetail: "FINAL · W 38–21",
      homeTeam: { name: "Tigers", abbreviation: "CLEM", logo: NCAA("228"), primaryColor: "#F66733", record: "10-3", score: 38 },
      awayTeam: { name: "Tar Heels", abbreviation: "UNC", logo: NCAA("153"), primaryColor: "#4B9CD3", record: "7-6", score: 21 },
      venue: "Memorial Stadium · Clemson, SC",
      commentators: [
        { name: "CJ Spiller", title: "Tigers Legend · 2010 Heisman Finalist", avatar: NFL_HS(13203) },
        { name: "Lawrence Taylor", title: "UNC Legend · NFL HoF 1999", avatar: C("lawrence-taylor") },
      ],
      hasChat: true,
    },
    {
      id: "cle-6",
      status: "UPCOMING",
      statusDetail: "SAT · 3:30 PM ET",
      homeTeam: { name: "Tigers", abbreviation: "CLEM", logo: NCAA("228"), primaryColor: "#F66733", record: "10-3" },
      awayTeam: { name: "Volunteers", abbreviation: "TENN", logo: NCAA("2633"), primaryColor: "#FF8200", record: "9-3" },
      venue: "Memorial Stadium · Clemson, SC",
      commentators: [
        { name: "Brian Dawkins", title: "Tigers Legend · NFL HoF 2018", avatar: NFL_HS(978) },
        { name: "Peyton Manning", title: "Volunteers Legend · NFL HoF 2021", avatar: NFL_HS(1784) },
      ],
      hasChat: true,
    },
  ],
};

export const nationLeague: Record<string, string> = {
  "caniac-nation": "NHL",
  "calgary-flames": "NHL",
  "caniac-nation-extra": "NHL",
  "warrior-nation": "NBA",
  "laker-nation": "NBA",
  "laker-nation-extra": "NBA",
  "duke-basketball-nation": "ACC",
  "tarheel-nation": "ACC",
  "duke-extra": "ACC",
  "wolfpack-football-nation": "ACC",
  "clemson-nation": "ACC",
  "hokie-nation": "ACC",
  "clemson-extra": "ACC",
};

export interface FlatGame extends NationGame {
  league: string;
  nationId: string;
}

export function getAllGames(): FlatGame[] {
  const seen = new Set<string>();
  const result: FlatGame[] = [];
  for (const [nationId, games] of Object.entries(nationGames)) {
    for (const game of games) {
      if (!seen.has(game.id)) {
        seen.add(game.id);
        result.push({ ...game, league: nationLeague[nationId] ?? "Other", nationId });
      }
    }
  }
  return result.sort((a, b) => {
    const order: Record<GameStatus, number> = { LIVE: 0, TODAY: 1, UPCOMING: 2, FINAL: 3 };
    return order[a.status] - order[b.status];
  });
}

export function getGameById(id: string): FlatGame | undefined {
  return getAllGames().find((g) => g.id === id);
}
