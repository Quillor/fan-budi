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

export interface NationGame {
  id: string;
  status: GameStatus;
  statusDetail: string;
  homeTeam: GameTeam;
  awayTeam: GameTeam;
  venue: string;
  commentators: [Commentator, Commentator];
}

const NHL = (s: string) => `https://a.espncdn.com/i/teamlogos/nhl/500/${s}.png`;
const NBA = (s: string) => `https://a.espncdn.com/i/teamlogos/nba/500/${s}.png`;
const NCAA = (id: string) => `https://a.espncdn.com/i/teamlogos/ncaa/500/${id}.png`;
const C = (name: string) => `/figmaAssets/commentators/${name}.png`;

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
    },
    {
      id: "car-3",
      status: "UPCOMING",
      statusDetail: "SAT · 7:30 PM ET",
      homeTeam: { name: "Lightning", abbreviation: "TB", logo: NHL("tb"), primaryColor: "#002868", record: "36-26-8" },
      awayTeam: { name: "Hurricanes", abbreviation: "CAR", logo: NHL("car"), primaryColor: "#CE1126", record: "38-24-8" },
      venue: "Amalie Arena · Tampa, FL",
      commentators: [
        { name: "Glen Wesley", title: "Canes Legend · '99 Cup Run", avatar: C("glen-wesley") },
        { name: "Martin St. Louis", title: "Lightning Legend · HoF 2018", avatar: C("martin-st-louis") },
      ],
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
        { name: "Philip Rivers", title: "Wolfpack Legend · NFL HoF 2023", avatar: C("philip-rivers") },
        { name: "Brian Dawkins", title: "Clemson Alumni · NFL HoF 2018", avatar: C("brian-dawkins") },
      ],
    },
    {
      id: "ncs-2",
      status: "TODAY",
      statusDetail: "3:30 PM ET",
      homeTeam: { name: "Wolfpack", abbreviation: "NCST", logo: NCAA("152"), primaryColor: "#CC0000", record: "8-4" },
      awayTeam: { name: "Tar Heels", abbreviation: "UNC", logo: NCAA("153"), primaryColor: "#4B9CD3", record: "7-5" },
      venue: "Carter-Finley Stadium · Raleigh, NC",
      commentators: [
        { name: "Torry Holt", title: "Wolfpack Legend · NFL HoF 2019", avatar: C("torry-holt") },
        { name: "Lawrence Taylor", title: "UNC Legend · NFL HoF 1999", avatar: C("lawrence-taylor") },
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
        { name: "Philip Rivers", title: "Wolfpack Legend · NFL HoF 2023", avatar: C("philip-rivers") },
        { name: "Jim Kelly", title: "Miami Alumni · NFL HoF 2002", avatar: C("jim-kelly") },
      ],
    },
    {
      id: "ncs-4",
      status: "FINAL",
      statusDetail: "FINAL · L 21–28",
      homeTeam: { name: "Orange", abbreviation: "SYR", logo: NCAA("183"), primaryColor: "#F76900", record: "6-6", score: 28 },
      awayTeam: { name: "Wolfpack", abbreviation: "NCST", logo: NCAA("152"), primaryColor: "#CC0000", record: "8-4", score: 21 },
      venue: "JMA Wireless Dome · Syracuse, NY",
      commentators: [
        { name: "Torry Holt", title: "Wolfpack Legend · NFL HoF 2019", avatar: C("torry-holt") },
        { name: "Floyd Little", title: "Syracuse Legend · NFL HoF 2010", avatar: C("floyd-little") },
      ],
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
        { name: "Grant Hill", title: "Blue Devils Legend · HoF 2018", avatar: C("grant-hill") },
        { name: "James Worthy", title: "Tar Heels Legend · HoF 2003", avatar: C("james-worthy") },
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
        { name: "Grant Hill", title: "Blue Devils Legend · HoF 2018", avatar: C("grant-hill") },
        { name: "Dave Bing", title: "Syracuse Legend · HoF 1990", avatar: C("dave-bing") },
      ],
    },
    {
      id: "duk-3",
      status: "UPCOMING",
      statusDetail: "SAT · 4:00 PM ET",
      homeTeam: { name: "Cavaliers", abbreviation: "UVA", logo: NCAA("258"), primaryColor: "#232D4B", record: "18-12" },
      awayTeam: { name: "Blue Devils", abbreviation: "DUKE", logo: NCAA("150"), primaryColor: "#003087", record: "22-8" },
      venue: "John Paul Jones Arena · Charlottesville, VA",
      commentators: [
        { name: "Grant Hill", title: "Blue Devils Legend · HoF 2018", avatar: C("grant-hill") },
        { name: "Ralph Sampson", title: "Cavaliers Legend · HoF 2012", avatar: C("ralph-sampson") },
      ],
    },
    {
      id: "duk-4",
      status: "FINAL",
      statusDetail: "FINAL · W 84–71",
      homeTeam: { name: "Blue Devils", abbreviation: "DUKE", logo: NCAA("150"), primaryColor: "#003087", record: "22-8", score: 84 },
      awayTeam: { name: "Wolfpack", abbreviation: "NCST", logo: NCAA("152"), primaryColor: "#CC0000", record: "14-16", score: 71 },
      venue: "Cameron Indoor Stadium · Durham, NC",
      commentators: [
        { name: "Grant Hill", title: "Blue Devils Legend · HoF 2018", avatar: C("grant-hill") },
        { name: "Torry Holt", title: "Wolfpack All-Time Legend", avatar: C("torry-holt") },
      ],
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
        { name: "Brian Dawkins", title: "Tigers Legend · NFL HoF 2018", avatar: C("brian-dawkins") },
        { name: "Deion Sanders", title: "Seminoles Legend · NFL HoF 2011", avatar: C("deion-sanders") },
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
        { name: "Brian Dawkins", title: "Tigers Legend · NFL HoF 2018", avatar: C("brian-dawkins") },
        { name: "Calvin Johnson", title: "Yellow Jackets Legend · NFL HoF 2021", avatar: C("calvin-johnson") },
      ],
    },
    {
      id: "cle-3",
      status: "UPCOMING",
      statusDetail: "SAT · 8:00 PM ET",
      homeTeam: { name: "Tigers", abbreviation: "CLEM", logo: NCAA("228"), primaryColor: "#F66733", record: "9-3" },
      awayTeam: { name: "Fighting Irish", abbreviation: "ND", logo: NCAA("87"), primaryColor: "#0C2340", record: "10-2" },
      venue: "Memorial Stadium · Clemson, SC",
      commentators: [
        { name: "Brian Dawkins", title: "Tigers Legend · NFL HoF 2018", avatar: C("brian-dawkins") },
        { name: "Tim Brown", title: "Notre Dame Legend · NFL HoF 2015", avatar: C("tim-brown") },
      ],
    },
    {
      id: "cle-4",
      status: "FINAL",
      statusDetail: "FINAL · W 31–14",
      homeTeam: { name: "Tigers", abbreviation: "CLEM", logo: NCAA("228"), primaryColor: "#F66733", record: "9-3", score: 31 },
      awayTeam: { name: "Panthers", abbreviation: "PITT", logo: NCAA("221"), primaryColor: "#003594", record: "5-7", score: 14 },
      venue: "Memorial Stadium · Clemson, SC",
      commentators: [
        { name: "CJ Spiller", title: "Tigers Legend · 2010 Heisman Finalist", avatar: C("cj-spiller") },
        { name: "Mike Ditka", title: "Pittsburgh Legend · NFL HoF 1988", avatar: C("mike-ditka") },
      ],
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
        { name: "Ray Lewis", title: "Miami Alumni · NFL HoF 2018", avatar: C("ray-lewis") },
      ],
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
        { name: "Brian Dawkins", title: "Clemson Alumni · NFL HoF 2018", avatar: C("brian-dawkins") },
      ],
    },
    {
      id: "vt-3",
      status: "UPCOMING",
      statusDetail: "SUN · 3:30 PM ET",
      homeTeam: { name: "Hokies", abbreviation: "VT", logo: NCAA("259"), primaryColor: "#CF4420", record: "7-5" },
      awayTeam: { name: "Panthers", abbreviation: "PITT", logo: NCAA("221"), primaryColor: "#003594", record: "5-7" },
      venue: "Lane Stadium · Blacksburg, VA",
      commentators: [
        { name: "Michael Vick", title: "Hokies Legend · Pro Bowl 2002", avatar: C("michael-vick") },
        { name: "Mike Ditka", title: "Pitt Alumni · NFL HoF 1988", avatar: C("mike-ditka") },
      ],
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
        { name: "Grant Hill", title: "Duke All-Time Great · HoF 2018", avatar: C("grant-hill") },
      ],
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
        { name: "James Worthy", title: "Tar Heels Legend · HoF 2003", avatar: C("james-worthy") },
        { name: "Grant Hill", title: "Blue Devils Legend · HoF 2018", avatar: C("grant-hill") },
      ],
    },
    {
      id: "unc-2",
      status: "TODAY",
      statusDetail: "8:00 PM ET",
      homeTeam: { name: "Tar Heels", abbreviation: "UNC", logo: NCAA("153"), primaryColor: "#4B9CD3", record: "21-9" },
      awayTeam: { name: "Cavaliers", abbreviation: "UVA", logo: NCAA("258"), primaryColor: "#232D4B", record: "18-12" },
      venue: "Dean E. Smith Center · Chapel Hill, NC",
      commentators: [
        { name: "Michael Jordan", title: "Tar Heels Legend · HoF 2009", avatar: C("michael-jordan") },
        { name: "Ralph Sampson", title: "Cavaliers Legend · HoF 2012", avatar: C("ralph-sampson") },
      ],
    },
    {
      id: "unc-3",
      status: "UPCOMING",
      statusDetail: "SAT · 2:00 PM ET",
      homeTeam: { name: "Wolfpack", abbreviation: "NCST", logo: NCAA("152"), primaryColor: "#CC0000", record: "14-16" },
      awayTeam: { name: "Tar Heels", abbreviation: "UNC", logo: NCAA("153"), primaryColor: "#4B9CD3", record: "21-9" },
      venue: "PNC Arena · Raleigh, NC",
      commentators: [
        { name: "James Worthy", title: "Tar Heels Legend · HoF 2003", avatar: C("james-worthy") },
        { name: "Philip Rivers", title: "NC State All-Time Great · HoF 2023", avatar: C("philip-rivers") },
      ],
    },
    {
      id: "unc-4",
      status: "FINAL",
      statusDetail: "FINAL · W 82–71",
      homeTeam: { name: "Tar Heels", abbreviation: "UNC", logo: NCAA("153"), primaryColor: "#4B9CD3", record: "21-9", score: 82 },
      awayTeam: { name: "Orange", abbreviation: "SYR", logo: NCAA("183"), primaryColor: "#F76900", record: "15-14", score: 71 },
      venue: "Dean E. Smith Center · Chapel Hill, NC",
      commentators: [
        { name: "Phil Ford", title: "Tar Heels Legend · HoF 2021", avatar: C("phil-ford") },
        { name: "Dave Bing", title: "Syracuse Legend · HoF 1990", avatar: C("dave-bing") },
      ],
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
        { name: "Rick Barry", title: "Warriors Legend · HoF 1987", avatar: C("rick-barry") },
        { name: "Magic Johnson", title: "Lakers Legend · HoF 2002", avatar: C("magic-johnson") },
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
        { name: "Chris Mullin", title: "Warriors Legend · HoF 2011", avatar: C("chris-mullin") },
        { name: "Bill Russell", title: "Celtics Legend · HoF 1975", avatar: C("bill-russell") },
      ],
    },
    {
      id: "gsw-3",
      status: "UPCOMING",
      statusDetail: "SUN · 8:30 PM ET",
      homeTeam: { name: "Warriors", abbreviation: "GSW", logo: NBA("gs"), primaryColor: "#1D428A", record: "35-26" },
      awayTeam: { name: "Suns", abbreviation: "PHX", logo: NBA("phx"), primaryColor: "#1D1160", record: "28-33" },
      venue: "Chase Center · San Francisco, CA",
      commentators: [
        { name: "Nate Thurmond", title: "Warriors Legend · HoF 1984", avatar: C("nate-thurmond") },
        { name: "Charles Barkley", title: "Suns Legend · HoF 2006", avatar: C("charles-barkley") },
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
        { name: "Rick Barry", title: "Warriors Legend · HoF 1987", avatar: C("rick-barry") },
        { name: "Alex English", title: "Nuggets Legend · HoF 1997", avatar: C("alex-english") },
      ],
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
        { name: "Magic Johnson", title: "Lakers Legend · HoF 2002", avatar: C("magic-johnson") },
        { name: "Rick Barry", title: "Warriors Legend · HoF 1987", avatar: C("rick-barry") },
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
        { name: "Kareem Abdul-Jabbar", title: "Lakers Legend · HoF 1995", avatar: C("kareem-abdul-jabbar") },
        { name: "Bill Russell", title: "Celtics Legend · HoF 1975", avatar: C("bill-russell") },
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
        { name: "Shaquille O'Neal", title: "Lakers Legend · HoF 2016", avatar: C("shaquille-oneal") },
        { name: "Alonzo Mourning", title: "Heat Legend · HoF 2014", avatar: C("alonzo-mourning") },
      ],
    },
    {
      id: "lal-4",
      status: "FINAL",
      statusDetail: "FINAL · W 112–98",
      homeTeam: { name: "Lakers", abbreviation: "LAL", logo: NBA("lal"), primaryColor: "#552583", record: "34-27", score: 112 },
      awayTeam: { name: "Grizzlies", abbreviation: "MEM", logo: NBA("mem"), primaryColor: "#5D76A9", record: "24-37", score: 98 },
      venue: "Crypto.com Arena · Los Angeles, CA",
      commentators: [
        { name: "Jerry West", title: "Lakers Legend · HoF 1980", avatar: C("jerry-west") },
        { name: "James Worthy", title: "Lakers Legend · HoF 2003", avatar: C("james-worthy") },
      ],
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
        { name: "Lanny McDonald", title: "Flames Legend · HoF 1992", avatar: C("lanny-mcdonald") },
        { name: "Wayne Gretzky", title: "Oilers Legend · HoF 1999", avatar: C("wayne-gretzky") },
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
    },
    {
      id: "cgy-3",
      status: "UPCOMING",
      statusDetail: "SAT · 7:00 PM ET",
      homeTeam: { name: "Maple Leafs", abbreviation: "TOR", logo: NHL("tor"), primaryColor: "#00205B", record: "36-26-8" },
      awayTeam: { name: "Flames", abbreviation: "CGY", logo: NHL("cgy"), primaryColor: "#C8102E", record: "34-27-9" },
      venue: "Scotiabank Arena · Toronto, ON",
      commentators: [
        { name: "Joe Nieuwendyk", title: "Flames Legend · HoF 2011", avatar: C("joe-nieuwendyk") },
        { name: "Borje Salming", title: "Maple Leafs Legend · HoF 1996", avatar: C("borje-salming") },
      ],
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
    },
  ],
};

const nationLeague: Record<string, string> = {
  "caniac-nation": "NHL",
  "calgary-flames": "NHL",
  "warrior-nation": "NBA",
  "laker-nation": "NBA",
  "duke-basketball-nation": "CBB",
  "tarheel-nation": "CBB",
  "wolfpack-football-nation": "CFB",
  "clemson-nation": "CFB",
  "hokie-nation": "CFB",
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
