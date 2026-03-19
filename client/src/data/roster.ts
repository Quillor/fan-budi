export interface Player {
  id: string;
  name: string;
  number: string;
  position: string;
  height: string;
  weight: string;
  avatar: string;
  status?: "starter" | "bench" | "injured";
}

/* ─── CDN helpers ─── */
// NBA official CDN — confirmed working for all active NBA players
const NBA = (id: string) =>
  `https://cdn.nba.com/headshots/nba/latest/1040x760/${id}.png`;

// NHL official CDN — verified player IDs from nhl.com roster pages
const NHL = (team: string, id: string) =>
  `https://assets.nhle.com/mugs/nhl/20242025/${team}/${id}.png`;

// ESPN College Football CDN
const ESPNCFB = (id: string) =>
  `https://a.espncdn.com/i/headshots/college-football/players/full/${id}.png`;

// Duke Basketball — official goduke.com Sidearm CDN (2025-26 season photos)
const DUKE_CDN = "https://dxbhsrqyrr690.cloudfront.net/sidearm.nextgen.sites/goduke.com/images/2025/9/15";

// UNC Basketball — official goheels.com Sidearm CDN (2024-25 season photos)
const UNC_CDN = "https://dxbhsrqyrr690.cloudfront.net/sidearm.nextgen.sites/unc.sidearmsports.com/images/2024/10/2";

export const rosterByNation: Record<string, Player[]> = {

  /* ── Carolina Hurricanes ── */
  "caniac-nation": [
    { id: "aho",        name: "Sebastian Aho",    number: "20", position: "C",    height: "6'0\"",  weight: "189 lbs", avatar: NHL("CAR","8478427"), status: "starter" },
    { id: "svech",      name: "Andrei Svechnikov", number: "37", position: "RW",   height: "6'3\"",  weight: "200 lbs", avatar: NHL("CAR","8480830"), status: "starter" },
    { id: "jarvis",     name: "Seth Jarvis",       number: "24", position: "C",    height: "5'10\"", weight: "180 lbs", avatar: NHL("CAR","8482093"), status: "starter" },
    { id: "staal",      name: "Jordan Staal",      number: "11", position: "C",    height: "6'4\"",  weight: "220 lbs", avatar: NHL("CAR","8473533"), status: "starter" },
    { id: "ehlers",     name: "Nikolaj Ehlers",    number: "27", position: "LW",   height: "6'0\"",  weight: "168 lbs", avatar: NHL("CAR","8477940"), status: "starter" },
    { id: "slavin",     name: "Jaccob Slavin",     number: "74", position: "D",    height: "6'3\"",  weight: "207 lbs", avatar: NHL("CAR","8476958"), status: "starter" },
    { id: "miller",     name: "K'Andre Miller",    number: "19", position: "D",    height: "6'5\"",  weight: "210 lbs", avatar: NHL("CAR","8480817"), status: "starter" },
    { id: "kochetkov",  name: "Pyotr Kochetkov",  number: "52", position: "G",    height: "6'3\"",  weight: "196 lbs", avatar: NHL("CAR","8481611"), status: "starter" },
    { id: "andersen",   name: "Frederik Andersen", number: "31", position: "G",    height: "6'4\"",  weight: "229 lbs", avatar: NHL("CAR","8475883"), status: "bench"   },
    { id: "stankoven",  name: "Logan Stankoven",   number: "22", position: "C",    height: "5'8\"",  weight: "165 lbs", avatar: NHL("CAR","8482702"), status: "bench"   },
    { id: "martinook",  name: "Jordan Martinook",  number: "48", position: "LW",   height: "6'1\"",  weight: "208 lbs", avatar: NHL("CAR","8476921"), status: "bench"   },
    { id: "blake",      name: "Jackson Blake",     number: "53", position: "RW",   height: "5'11\"", weight: "185 lbs", avatar: NHL("CAR","8482809"), status: "bench"   },
  ],

  /* ── Calgary Flames ── */
  "calgary-flames": [
    { id: "backlund",   name: "Mikael Backlund",     number: "11", position: "C",  height: "6'0\"", weight: "206 lbs", avatar: NHL("CGY","8474150"), status: "starter" },
    { id: "huberdeau",  name: "Jonathan Huberdeau",  number: "10", position: "LW", height: "6'1\"", weight: "200 lbs", avatar: NHL("CGY","8476456"), status: "starter" },
    { id: "sharangs",   name: "Yegor Sharangovich",  number: "17", position: "C",  height: "6'2\"", weight: "196 lbs", avatar: NHL("CGY","8481068"), status: "starter" },
    { id: "strome",     name: "Ryan Strome",          number: "22", position: "C",  height: "6'1\"", weight: "192 lbs", avatar: NHL("CGY","8476458"), status: "starter" },
    { id: "parekh",     name: "Zayne Parekh",         number: "19", position: "D",  height: "6'0\"", weight: "179 lbs", avatar: NHL("CGY","8484768"), status: "starter" },
    { id: "bahl",       name: "Kevin Bahl",            number: "7",  position: "D",  height: "6'6\"", weight: "230 lbs", avatar: NHL("CGY","8480860"), status: "starter" },
    { id: "coleman",    name: "Blake Coleman",         number: "20", position: "LW", height: "5'11\"",weight: "199 lbs", avatar: NHL("CGY","8476399"), status: "starter" },
    { id: "zary",       name: "Connor Zary",           number: "47", position: "C",  height: "6'0\"", weight: "178 lbs", avatar: NHL("CGY","8482074"), status: "bench"   },
    { id: "farabee",    name: "Joel Farabee",          number: "86", position: "LW", height: "6'0\"", weight: "186 lbs", avatar: NHL("CGY","8480797"), status: "bench"   },
    { id: "coronato",   name: "Matt Coronato",         number: "27", position: "RW", height: "5'10\"",weight: "183 lbs", avatar: NHL("CGY","8482679"), status: "bench"   },
  ],

  /* ── Golden State Warriors ── */
  "warrior-nation": [
    { id: "curry",   name: "Stephen Curry",      number: "30", position: "PG", height: "6'2\"",  weight: "185 lbs", avatar: NBA("201939"), status: "starter" },
    { id: "green",   name: "Draymond Green",     number: "23", position: "PF", height: "6'6\"",  weight: "230 lbs", avatar: NBA("203110"), status: "starter" },
    { id: "butler",  name: "Jimmy Butler",       number: "10", position: "SF", height: "6'6\"",  weight: "230 lbs", avatar: NBA("202710"), status: "starter" },
    { id: "podz",    name: "Brandin Podziemski", number: "2",  position: "SG", height: "6'4\"",  weight: "205 lbs", avatar: NBA("1641764"), status: "starter" },
    { id: "moody",   name: "Moses Moody",        number: "4",  position: "SG", height: "6'5\"",  weight: "211 lbs", avatar: NBA("1630541"), status: "starter" },
    { id: "gp2",     name: "Gary Payton II",     number: "0",  position: "PG", height: "6'2\"",  weight: "195 lbs", avatar: NBA("1627780"), status: "bench"   },
    { id: "post",    name: "Quinten Post",        number: "21", position: "C",  height: "7'0\"",  weight: "238 lbs", avatar: NBA("1642366"), status: "bench"   },
    { id: "richard", name: "Will Richard",       number: "3",  position: "SG", height: "6'3\"",  weight: "206 lbs", avatar: NBA("1642954"), status: "bench"   },
  ],

  /* ── LA Lakers ── */
  "laker-nation": [
    { id: "lebron",    name: "LeBron James",    number: "23", position: "SF", height: "6'9\"",  weight: "250 lbs", avatar: NBA("2544"),    status: "starter" },
    { id: "luka",      name: "Luka Dončić",     number: "77", position: "PG", height: "6'8\"",  weight: "230 lbs", avatar: NBA("1629029"), status: "starter" },
    { id: "reaves",    name: "Austin Reaves",   number: "15", position: "SG", height: "6'5\"",  weight: "197 lbs", avatar: NBA("1630559"), status: "starter" },
    { id: "hachimura", name: "Rui Hachimura",   number: "28", position: "PF", height: "6'8\"",  weight: "230 lbs", avatar: NBA("1629060"), status: "starter" },
    { id: "knecht",    name: "Dalton Knecht",   number: "4",  position: "SF", height: "6'6\"",  weight: "215 lbs", avatar: NBA("1642261"), status: "starter" },
    { id: "bronny",    name: "Bronny James",    number: "9",  position: "PG", height: "6'2\"",  weight: "210 lbs", avatar: NBA("1642355"), status: "bench"   },
    { id: "hayes",     name: "Jaxson Hayes",    number: "11", position: "C",  height: "7'0\"",  weight: "220 lbs", avatar: NBA("1629637"), status: "bench"   },
  ],

  /* ── Duke Men's Basketball (2025-26) ── */
  "duke-basketball-nation": [
    { id: "foster",    name: "Caleb Foster",    number: "1",  position: "G",   height: "6'5\"",  weight: "205 lbs", avatar: `${DUKE_CDN}/Headshots_4x6_Foster__tybzs.jpg`,           status: "starter" },
    { id: "cboozer",   name: "Cayden Boozer",   number: "2",  position: "G",   height: "6'4\"",  weight: "205 lbs", avatar: `${DUKE_CDN}/Headshots_4x6_Boozer__Cayden_NETUq.jpg`,    status: "starter" },
    { id: "evans",     name: "Isaiah Evans",    number: "3",  position: "G/F", height: "6'6\"",  weight: "180 lbs", avatar: `${DUKE_CDN}/Headshots_4x6_Evans__Isaiah_xGUD0.jpg`,     status: "starter" },
    { id: "wilkins",   name: "Sebastian Wilkins",number: "5", position: "G/F", height: "6'8\"",  weight: "220 lbs", avatar: `${DUKE_CDN}/Headshots_4x6_Wilkins__Sebastian_GLIDO.jpg`,status: "starter" },
    { id: "mbrown",    name: "Maliq Brown",     number: "6",  position: "F",   height: "6'9\"",  weight: "225 lbs", avatar: `${DUKE_CDN}/Headshots_4x6_Brown__Q1bFg.jpg`,             status: "starter" },
    { id: "sarr",      name: "Dame Sarr",       number: "7",  position: "G/F", height: "6'8\"",  weight: "190 lbs", avatar: `${DUKE_CDN}/Headshots_4x6_Sarr__Dame_81eWD.jpg`,         status: "starter" },
    { id: "harris",    name: "Darren Harris",   number: "8",  position: "G/F", height: "6'5\"",  weight: "195 lbs", avatar: `${DUKE_CDN}/Headshots_4x6_Harris__Darren_URppu.jpg`,    status: "bench"   },
    { id: "cmboozer",  name: "Cameron Boozer",  number: "12", position: "F",   height: "6'9\"",  weight: "250 lbs", avatar: `${DUKE_CDN}/Headshots_4x6_Boozer__Cameron_bCXS6.jpg`,   status: "bench"   },
    { id: "sheffield", name: "Cameron Sheffield",number: "13",position: "G/F", height: "6'6\"",  weight: "205 lbs", avatar: `${DUKE_CDN}/Headshots_4x6_Sheffield__Cameron_UieN7.jpg`,status: "bench"   },
  ],

  /* ── UNC Men's Basketball (2024-25) ── */
  "tarheel-nation": [
    { id: "claude",    name: "Ty Claude",       number: "0",  position: "F",   height: "6'7\"",  weight: "230 lbs", avatar: `${UNC_CDN}/Claude_Ty.mb.22_Z8zz9.JPG`,               status: "starter" },
    { id: "jbrown",    name: "James Brown",     number: "2",  position: "F",   height: "6'10\"", weight: "215 lbs", avatar: `${UNC_CDN}/Brown_James.mb.26_1HjeG.JPG`,              status: "starter" },
    { id: "cadeau",    name: "Elliot Cadeau",   number: "3",  position: "G",   height: "6'1\"",  weight: "180 lbs", avatar: `${UNC_CDN}/Cadeau_Elliot.mb.21_5bsCH.JPG`,            status: "starter" },
    { id: "rjdavis",   name: "RJ Davis",        number: "4",  position: "G",   height: "6'0\"",  weight: "180 lbs", avatar: `${UNC_CDN}/Davis_RJ.mb.18_PjZAX.JPG`,                 status: "starter" },
    { id: "tyson",     name: "Cade Tyson",      number: "5",  position: "G/F", height: "6'7\"",  weight: "200 lbs", avatar: `${UNC_CDN}/Tyson_Cade.mb.17_nrdTr.JPG`,               status: "starter" },
    { id: "trimble",   name: "Seth Trimble",    number: "7",  position: "G",   height: "6'3\"",  weight: "195 lbs", avatar: `${UNC_CDN}/Trimble_Seth.mb.19_80h8J.JPG`,             status: "starter" },
    { id: "powell",    name: "Drake Powell",    number: "9",  position: "G/F", height: "6'6\"",  weight: "195 lbs", avatar: `${UNC_CDN}/Powell_Drake.mb.25_oaQV2.JPG`,              status: "bench"   },
    { id: "jackson",   name: "Ian Jackson",     number: "11", position: "G",   height: "6'4\"",  weight: "190 lbs", avatar: `${UNC_CDN}/Jackson_Ian.mb.24_mL3O6.JPG`,              status: "bench"   },
    { id: "washington",name: "Jalen Washington",number: "13", position: "F",   height: "6'10\"", weight: "235 lbs", avatar: `${UNC_CDN}/Washington_Jalen.mb.20_D2EoH.JPG`,         status: "bench"   },
    { id: "edavis",    name: "Elijah Davis",    number: "6",  position: "G/F", height: "6'3\"",  weight: "215 lbs", avatar: `${UNC_CDN}/Davis_Elijah.mb.14_dAnSa.JPG`,             status: "bench"   },
  ],

  /* ── NC State Wolfpack Football (2025) ── */
  "wolfpack-football-nation": [
    { id: "bailey",    name: "CJ Bailey",       number: "11", position: "QB", height: "6'6\"",  weight: "210 lbs", avatar: ESPNCFB("5079301"), status: "starter" },
    { id: "sumo",      name: "Demie Sumo-Karngbaye", number: "4", position: "RB", height: "5'11\"",weight: "215 lbs", avatar: ESPNCFB("4568614"), status: "starter" },
    { id: "fields",    name: "Coleson Fields",  number: "31", position: "RB", height: "5'9\"",  weight: "183 lbs", avatar: ESPNCFB("5151811"), status: "bench"   },
    { id: "acker",     name: "Amiri Acker",     number: "83", position: "WR", height: "6'2\"",  weight: "190 lbs", avatar: ESPNCFB("5219168"), status: "bench"   },
    { id: "adedire",   name: "Joseph Adedire",  number: "13", position: "DE", height: "6'3\"",  weight: "260 lbs", avatar: ESPNCFB("5151813"), status: "starter" },
    { id: "aguirre",   name: "Popo Aguirre",    number: "0",  position: "LB", height: "6'1\"",  weight: "235 lbs", avatar: ESPNCFB("4871002"), status: "starter" },
  ],

  /* ── Clemson Tigers Football (2025) ── */
  "clemson-nation": [
    { id: "klubnik",   name: "Cade Klubnik",    number: "2",  position: "QB", height: "6'2\"",  weight: "220 lbs", avatar: ESPNCFB("4685413"), status: "starter" },
    { id: "mafah",     name: "Phil Mafah",      number: "26", position: "RB", height: "6'1\"",  weight: "225 lbs", avatar: ESPNCFB("4431562"), status: "starter" },
    { id: "parker",    name: "T.J. Parker",     number: "11", position: "DE", height: "6'4\"",  weight: "255 lbs", avatar: ESPNCFB("4870886"), status: "starter" },
    { id: "briningstool",name:"Jake Briningstool",number:"9", position: "TE", height: "6'6\"",  weight: "240 lbs", avatar: ESPNCFB("4432801"), status: "starter" },
    { id: "terrell",   name: "Avieon Terrell",  number: "14", position: "CB", height: "6'1\"",  weight: "190 lbs", avatar: ESPNCFB("4870994"), status: "starter" },
    { id: "williams",  name: "Antonio Williams",number: "31", position: "RB", height: "5'11\"", weight: "200 lbs", avatar: ESPNCFB("4432819"), status: "bench"   },
    { id: "lewis",     name: "Shelton Lewis",   number: "5",  position: "CB", height: "6'1\"",  weight: "190 lbs", avatar: ESPNCFB("4432828"), status: "bench"   },
  ],

  /* ── Virginia Tech Hokies Football (2025) ── */
  "hokie-nation": [
    { id: "drones",    name: "Kyron Drones",    number: "1",  position: "QB", height: "6'2\"",  weight: "222 lbs", avatar: ESPNCFB("4678010"), status: "starter" },
    { id: "tuten",     name: "Bhayshul Tuten",  number: "33", position: "RB", height: "5'10\"", weight: "200 lbs", avatar: ESPNCFB("4882093"), status: "starter" },
    { id: "felton",    name: "Da'Quan Felton",  number: "4",  position: "WR", height: "6'1\"",  weight: "190 lbs", avatar: ESPNCFB("4575348"), status: "starter" },
    { id: "strong",    name: "Dorian Strong",   number: "21", position: "CB", height: "6'1\"",  weight: "185 lbs", avatar: ESPNCFB("4568703"), status: "starter" },
    { id: "hollins",   name: "Jaylen Hollins",  number: "11", position: "WR", height: "6'1\"",  weight: "185 lbs", avatar: ESPNCFB("4874054"), status: "bench"   },
    { id: "dzansi",    name: "Silas Dzansi",    number: "72", position: "OL", height: "6'5\"",  weight: "325 lbs", avatar: ESPNCFB("4573785"), status: "starter" },
    { id: "fuga",      name: "Josh Fuga",       number: "7",  position: "DE", height: "6'3\"",  weight: "255 lbs", avatar: ESPNCFB("4872039"), status: "bench"   },
  ],
};

export function getRosterByNationId(nationId: string): Player[] {
  return rosterByNation[nationId] ?? [];
}

export function getPositionGroup(position: string): string {
  const pos = position.toUpperCase().split("/")[0].trim();
  if (["QB", "RB", "WR", "TE", "OL", "FB"].includes(pos)) return "Offense";
  if (["DE", "DT", "LB", "CB", "S", "DB", "NG"].includes(pos)) return "Defense";
  if (["PG", "SG", "SF", "PF", "C"].includes(pos)) return "Players";
  if (pos === "G") return "Goalies";
  if (pos === "D") return "Defense";
  return "Skaters";
}
