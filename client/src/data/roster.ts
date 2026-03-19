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

const NHL = (id: string) =>
  `https://a.espncdn.com/i/headshots/nhl/players/full/${id}.png`;
const NBA = (id: string) =>
  `https://a.espncdn.com/i/headshots/nba/players/full/${id}.png`;
const CBB = (id: string) =>
  `https://a.espncdn.com/i/headshots/mens-college-basketball/players/full/${id}.png`;
const CFB = (id: string) =>
  `https://a.espncdn.com/i/headshots/college-football/players/full/${id}.png`;

export const rosterByNation: Record<string, Player[]> = {
  "caniac-nation": [
    { id: "aho", name: "Sebastian Aho", number: "20", position: "C", height: "6'0\"", weight: "176 lbs", avatar: NHL("3900175"), status: "starter" },
    { id: "svech", name: "Andrei Svechnikov", number: "37", position: "RW", height: "6'2\"", weight: "195 lbs", avatar: NHL("4271854"), status: "starter" },
    { id: "jarvis", name: "Seth Jarvis", number: "24", position: "C", height: "5'10\"", weight: "185 lbs", avatar: NHL("4697397"), status: "starter" },
    { id: "necas", name: "Martin Necas", number: "88", position: "C/RW", height: "6'1\"", weight: "180 lbs", avatar: NHL("4352776"), status: "starter" },
    { id: "slavin", name: "Jaccob Slavin", number: "74", position: "D", height: "6'3\"", weight: "210 lbs", avatar: NHL("3015794"), status: "starter" },
    { id: "skjei", name: "Brady Skjei", number: "76", position: "D", height: "6'3\"", weight: "215 lbs", avatar: NHL("3027694"), status: "starter" },
    { id: "staal", name: "Jordan Staal", number: "11", position: "C", height: "6'4\"", weight: "220 lbs", avatar: NHL("3007"), status: "starter" },
    { id: "kochetkov", name: "Pyotr Kochetkov", number: "52", position: "G", height: "6'3\"", weight: "200 lbs", avatar: NHL("4697390"), status: "starter" },
    { id: "noesen", name: "Stefan Noesen", number: "23", position: "RW", height: "6'2\"", weight: "210 lbs", avatar: NHL("3042012"), status: "bench" },
    { id: "martinook", name: "Jordan Martinook", number: "48", position: "LW", height: "6'1\"", weight: "205 lbs", avatar: NHL("3043532"), status: "bench" },
    { id: "burns", name: "Brent Burns", number: "8", position: "D", height: "6'5\"", weight: "230 lbs", avatar: NHL("3531"), status: "starter" },
    { id: "chatfield", name: "Jalen Chatfield", number: "61", position: "D", height: "6'1\"", weight: "202 lbs", avatar: NHL("4062700"), status: "bench" },
  ],

  "calgary-flames": [
    { id: "kadri", name: "Nazem Kadri", number: "91", position: "C", height: "6'0\"", weight: "192 lbs", avatar: NHL("5461"), status: "starter" },
    { id: "huberdeau", name: "Jonathan Huberdeau", number: "10", position: "LW", height: "6'1\"", weight: "188 lbs", avatar: NHL("5605"), status: "starter" },
    { id: "backlund", name: "Mikael Backlund", number: "11", position: "C", height: "6'1\"", weight: "198 lbs", avatar: NHL("4162"), status: "starter" },
    { id: "weegar", name: "MacKenzie Weegar", number: "52", position: "D", height: "6'0\"", weight: "208 lbs", avatar: NHL("3647976"), status: "starter" },
    { id: "andersson", name: "Rasmus Andersson", number: "4", position: "D", height: "6'1\"", weight: "218 lbs", avatar: NHL("4064679"), status: "starter" },
    { id: "vladar", name: "Dan Vladar", number: "80", position: "G", height: "6'5\"", weight: "192 lbs", avatar: NHL("4697279"), status: "starter" },
    { id: "zary", name: "Connor Zary", number: "47", position: "C", height: "6'1\"", weight: "185 lbs", avatar: NHL("4871984"), status: "starter" },
    { id: "coleman", name: "Blake Coleman", number: "20", position: "RW", height: "5'11\"", weight: "202 lbs", avatar: NHL("3067752"), status: "starter" },
    { id: "toffoli", name: "Tyler Toffoli", number: "73", position: "RW", height: "6'0\"", weight: "204 lbs", avatar: NHL("5455"), status: "bench" },
    { id: "hanifin", name: "Noah Hanifin", number: "55", position: "D", height: "6'3\"", weight: "214 lbs", avatar: NHL("3899937"), status: "bench" },
  ],

  "warrior-nation": [
    { id: "curry", name: "Stephen Curry", number: "30", position: "PG", height: "6'2\"", weight: "185 lbs", avatar: NBA("3975"), status: "starter" },
    { id: "green", name: "Draymond Green", number: "23", position: "PF", height: "6'6\"", weight: "230 lbs", avatar: NBA("6589"), status: "starter" },
    { id: "wiggins", name: "Andrew Wiggins", number: "22", position: "SF", height: "6'7\"", weight: "197 lbs", avatar: NBA("3059318"), status: "starter" },
    { id: "kuminga", name: "Jonathan Kuminga", number: "00", position: "SF", height: "6'6\"", weight: "210 lbs", avatar: NBA("4432174"), status: "starter" },
    { id: "moody", name: "Moses Moody", number: "4", position: "SG", height: "6'6\"", weight: "205 lbs", avatar: NBA("4432588"), status: "starter" },
    { id: "podz", name: "Brandin Podziemski", number: "2", position: "SG", height: "6'4\"", weight: "200 lbs", avatar: NBA("4686769"), status: "starter" },
    { id: "looney", name: "Kevon Looney", number: "5", position: "C", height: "6'9\"", weight: "222 lbs", avatar: NBA("3134906"), status: "bench" },
    { id: "gp2", name: "Gary Payton II", number: "8", position: "PG", height: "6'3\"", weight: "189 lbs", avatar: NBA("3102531"), status: "bench" },
    { id: "cp3", name: "Chris Paul", number: "3", position: "PG", height: "6'0\"", weight: "175 lbs", avatar: NBA("1906"), status: "bench" },
    { id: "butler", name: "Pat Spencer", number: "19", position: "G", height: "6'3\"", weight: "195 lbs", avatar: NBA("4397030"), status: "bench" },
  ],

  "laker-nation": [
    { id: "lebron", name: "LeBron James", number: "23", position: "SF", height: "6'9\"", weight: "250 lbs", avatar: NBA("1966"), status: "starter" },
    { id: "ad", name: "Anthony Davis", number: "3", position: "C", height: "6'10\"", weight: "253 lbs", avatar: NBA("6583"), status: "starter" },
    { id: "reaves", name: "Austin Reaves", number: "15", position: "SG", height: "6'5\"", weight: "197 lbs", avatar: NBA("4277905"), status: "starter" },
    { id: "russell", name: "D'Angelo Russell", number: "1", position: "PG", height: "6'4\"", weight: "193 lbs", avatar: NBA("3059319"), status: "starter" },
    { id: "hachimura", name: "Rui Hachimura", number: "28", position: "PF", height: "6'8\"", weight: "230 lbs", avatar: NBA("4066443"), status: "starter" },
    { id: "bronny", name: "Bronny James", number: "9", position: "PG", height: "6'2\"", weight: "190 lbs", avatar: NBA("5322222"), status: "bench" },
    { id: "dfs", name: "Dorian Finney-Smith", number: "17", position: "SF", height: "6'7\"", weight: "220 lbs", avatar: NBA("3064514"), status: "bench" },
    { id: "christies", name: "Max Christie", number: "10", position: "SG", height: "6'6\"", weight: "190 lbs", avatar: NBA("4594138"), status: "bench" },
    { id: "hayes", name: "Jaxson Hayes", number: "11", position: "C", height: "6'11\"", weight: "220 lbs", avatar: NBA("4278073"), status: "bench" },
    { id: "vincent", name: "Gabe Vincent", number: "7", position: "PG", height: "6'3\"", weight: "200 lbs", avatar: NBA("4395645"), status: "bench" },
  ],

  "duke-basketball-nation": [
    { id: "flagg", name: "Cooper Flagg", number: "2", position: "PF", height: "6'9\"", weight: "205 lbs", avatar: CBB("5105726"), status: "starter" },
    { id: "maluach", name: "Khaman Maluach", number: "23", position: "C", height: "7'2\"", weight: "245 lbs", avatar: CBB("5106068"), status: "starter" },
    { id: "evans", name: "Isaiah Evans", number: "12", position: "SG", height: "6'6\"", weight: "185 lbs", avatar: CBB("5105731"), status: "starter" },
    { id: "foster", name: "Caleb Foster", number: "1", position: "PG", height: "6'3\"", weight: "185 lbs", avatar: CBB("4850930"), status: "starter" },
    { id: "proctor", name: "Tyrese Proctor", number: "5", position: "PG", height: "6'5\"", weight: "175 lbs", avatar: CBB("4850935"), status: "starter" },
    { id: "gillis", name: "Mason Gillis", number: "0", position: "SF", height: "6'7\"", weight: "225 lbs", avatar: CBB("4594274"), status: "bench" },
    { id: "brown", name: "Maliq Brown", number: "6", position: "SF", height: "6'7\"", weight: "225 lbs", avatar: CBB("4850936"), status: "bench" },
    { id: "cardwell", name: "Aidan Mahaney", number: "20", position: "PG", height: "6'4\"", weight: "190 lbs", avatar: CBB("4432826"), status: "bench" },
  ],

  "tarheel-nation": [
    { id: "rjdavis", name: "RJ Davis", number: "4", position: "PG", height: "6'1\"", weight: "175 lbs", avatar: CBB("4683040"), status: "starter" },
    { id: "cadeau", name: "Elliot Cadeau", number: "2", position: "PG", height: "6'2\"", weight: "190 lbs", avatar: CBB("5105724"), status: "starter" },
    { id: "tyson", name: "Cade Tyson", number: "3", position: "SG", height: "6'5\"", weight: "195 lbs", avatar: CBB("4870986"), status: "starter" },
    { id: "trimble", name: "Seth Trimble", number: "7", position: "SG", height: "6'3\"", weight: "190 lbs", avatar: CBB("4431671"), status: "starter" },
    { id: "lubin", name: "Ven-Allen Lubin", number: "11", position: "SF", height: "6'8\"", weight: "210 lbs", avatar: CBB("4432843"), status: "starter" },
    { id: "washington", name: "Jalen Washington", number: "21", position: "C", height: "6'11\"", weight: "245 lbs", avatar: CBB("5105728"), status: "bench" },
    { id: "tart", name: "Ian Tart", number: "13", position: "G", height: "6'4\"", weight: "190 lbs", avatar: CBB("4683379"), status: "bench" },
    { id: "de", name: "Drake Powell", number: "10", position: "SF", height: "6'6\"", weight: "205 lbs", avatar: CBB("5105729"), status: "bench" },
  ],

  "wolfpack-football-nation": [
    { id: "mccall", name: "Grayson McCall", number: "8", position: "QB", height: "6'3\"", weight: "220 lbs", avatar: CFB("4362028"), status: "starter" },
    { id: "sumo", name: "Demie Sumo-Karngbaye", number: "4", position: "RB", height: "5'11\"", weight: "215 lbs", avatar: CFB("4432803"), status: "starter" },
    { id: "concepcion", name: "Kevin Concepcion", number: "1", position: "WR", height: "6'2\"", weight: "190 lbs", avatar: CFB("4686625"), status: "starter" },
    { id: "collins", name: "Dacari Collins", number: "10", position: "WR", height: "6'3\"", weight: "195 lbs", avatar: CFB("4870990"), status: "starter" },
    { id: "price", name: "Travali Price", number: "21", position: "CB", height: "6'0\"", weight: "190 lbs", avatar: CFB("4870989"), status: "starter" },
    { id: "laboy", name: "Caden Fordham", number: "59", position: "OL", height: "6'5\"", weight: "315 lbs", avatar: CFB("4871002"), status: "bench" },
    { id: "byrd", name: "Jakeen Harris", number: "25", position: "S", height: "6'1\"", weight: "200 lbs", avatar: CFB("4432811"), status: "bench" },
    { id: "tabor", name: "Javion Cohen", number: "77", position: "OL", height: "6'4\"", weight: "320 lbs", avatar: CFB("4871005"), status: "bench" },
  ],

  "clemson-nation": [
    { id: "klubnik", name: "Cade Klubnik", number: "2", position: "QB", height: "6'2\"", weight: "220 lbs", avatar: CFB("4432800"), status: "starter" },
    { id: "mafah", name: "Phil Mafah", number: "26", position: "RB", height: "6'1\"", weight: "225 lbs", avatar: CFB("4432815"), status: "starter" },
    { id: "parker", name: "T.J. Parker", number: "11", position: "DE", height: "6'4\"", weight: "255 lbs", avatar: CFB("4686637"), status: "starter" },
    { id: "terrell", name: "Avieon Terrell", number: "14", position: "CB", height: "6'1\"", weight: "190 lbs", avatar: CFB("4870994"), status: "starter" },
    { id: "woodaz", name: "Wade Woodaz", number: "45", position: "LB", height: "6'2\"", weight: "235 lbs", avatar: CFB("4871001"), status: "starter" },
    { id: "spector", name: "Jake Briningstool", number: "9", position: "TE", height: "6'6\"", weight: "240 lbs", avatar: CFB("4432801"), status: "starter" },
    { id: "rudolph", name: "Antonio Williams", number: "31", position: "RB", height: "5'11\"", weight: "200 lbs", avatar: CFB("4432819"), status: "bench" },
    { id: "hubbard", name: "Shelton Lewis", number: "5", position: "CB", height: "6'1\"", weight: "190 lbs", avatar: CFB("4432828"), status: "bench" },
  ],

  "hokie-nation": [
    { id: "drones", name: "Kyron Drones", number: "1", position: "QB", height: "6'3\"", weight: "220 lbs", avatar: CFB("4428988"), status: "starter" },
    { id: "tuten", name: "Bhayshul Tuten", number: "33", position: "RB", height: "5'10\"", weight: "200 lbs", avatar: CFB("4871012"), status: "starter" },
    { id: "felton", name: "Da'Quan Felton", number: "4", position: "WR", height: "6'1\"", weight: "190 lbs", avatar: CFB("4871013"), status: "starter" },
    { id: "strong", name: "Dorian Strong", number: "21", position: "CB", height: "6'1\"", weight: "185 lbs", avatar: CFB("4432840"), status: "starter" },
    { id: "fuga", name: "Josh Fuga", number: "7", position: "DE", height: "6'3\"", weight: "255 lbs", avatar: CFB("4871015"), status: "starter" },
    { id: "peoples", name: "Dae'Shun Ruffin", number: "10", position: "LB", height: "6'2\"", weight: "225 lbs", avatar: CFB("4432847"), status: "bench" },
    { id: "lewis", name: "Silas Dzansi", number: "72", position: "OL", height: "6'5\"", weight: "330 lbs", avatar: CFB("4871020"), status: "bench" },
    { id: "harris", name: "Keli Lawson", number: "88", position: "TE", height: "6'4\"", weight: "240 lbs", avatar: CFB("4871019"), status: "bench" },
  ],
};

export function getRosterByNationId(nationId: string): Player[] {
  return rosterByNation[nationId] ?? [];
}

export function getPositionGroup(position: string): string {
  const pos = position.toUpperCase();
  if (["QB", "RB", "WR", "TE", "OL", "FB"].some((p) => pos.includes(p))) return "Offense";
  if (["DE", "DT", "LB", "CB", "S", "DB"].some((p) => pos.includes(p))) return "Defense";
  if (["PG", "SG", "SF", "PF", "C"].some((p) => pos.includes(p))) return "Players";
  if (["G", "D"].some((p) => pos === p)) return pos === "G" ? "Goalie" : "Defense";
  return "Team";
}
