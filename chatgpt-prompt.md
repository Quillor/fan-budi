# ChatGPT Prompt: Generate Fan Budi Content as TSV

Copy everything below the line into ChatGPT:

---

I'm building a sports social media app called **Fan Budi** with 9 fan communities ("Nations"). I need you to generate all the text content and image URLs as a downloadable `.tsv` file. Every image URL must be a **real, working, publicly accessible URL** from an official source (team website, league CDN, ESPN, AP, etc.) — no made-up URLs.

## The 9 Nations

| Nation ID | Name | Sport | League |
|-----------|------|-------|--------|
| caniac-nation | Caniac Nation | Hockey | NHL |
| calgary-flames | Calgary Flames | Hockey | NHL |
| duke-basketball-nation | Duke Basketball Nation | Basketball | NCAA |
| tarheel-nation | Tar Heel Nation | Basketball | NCAA |
| wolfpack-football-nation | Wolfpack Football Nation | Football | NCAA |
| clemson-nation | Clemson Nation | Football | NCAA |
| hokie-nation | Hokie Nation | Football | NCAA |
| warrior-nation | Warrior Nation | Basketball | NBA |
| laker-nation | Laker Nation | Basketball | NBA |

## What I Need — 4 TSV Sheets

### SHEET 1: "nation_posts" — Nation Feed Text (225 rows)

Each nation needs **25 unique fan post texts** (225 total). These rotate across 50 generated posts per nation.

Columns:
```
nation_id	post_number	text
```

Rules:
- Write as passionate fans, not journalists. Use emojis, slang, ALL CAPS moments.
- Reference real players, coaches, venues, and rivalries for each team.
- Mix of: game reactions, player hype, trash talk, stadium atmosphere, hot takes, memes, stats arguments.
- No two posts should feel the same across all 225 rows.

### SHEET 2: "nation_images" — Nation Image Pool (61 rows)

Each nation needs a pool of **6-8 unique image URLs** that cycle through image posts. Every 3rd post in each nation's feed gets an image.

Columns:
```
nation_id	image_number	image_url	description
```

Target per nation:
- Caniac Nation: 8 images
- Calgary Flames: 8 images
- Duke Basketball: 7 images
- Tar Heel Nation: 5 images
- Wolfpack Football: 6 images
- Clemson Nation: 6 images
- Hokie Nation: 6 images
- Warrior Nation: 8 images
- Laker Nation: 7 images

Rules:
- URLs must be real and publicly loadable (test them). Use official team sites, NHL/NBA/NCAA CDN, ESPN, AP, Reuters sports photo pages.
- Good sources: media.d3.nhle.com (NHL), cdn.nba.com (NBA), images.sidearmdev.com (NCAA), espncdn.com, clemsontigers.com, hokiesports.com, goduke.com, goheels.com, gopack.com
- NO pbs.twimg.com, NO Getty watermarked, NO paywalled images.
- Each image should show game action, celebrations, stadium atmosphere, or team moments.

### SHEET 3: "feed_posts" — Main Home Feed Posts (14 rows)

These are the featured posts on the app's home feed from specific users/creators.

Columns:
```
post_id	community	author_name	time	text	image_url	tags
```

The 14 posts needed (keep these IDs):
1. `fanbudi-live-game` — FanBudi official, live game template (local image, no URL needed)
2. `jaccob-slavin-suggested` — Jaccob Slavin (Canes player) post (local image, no URL needed)
3. `marcus-thompson-sleigh` — Fan reacting to Hurricanes game
4. `curry-49-warriors` — Fan reacting to Warriors/Curry game
5. `unc-sdsu-blowout` — Fan reacting to UNC blowout win
6. `clemson-mascot-meme` — Clemson fan meme/reaction post
7. `terrence-mitchell-duke` — Duke basketball fan post
8. `seth-jarvis-thanks` — Seth Jarvis (Canes player) appreciation
9. `lebron-second-decision` — LeBron/Lakers fan post
10. `caniacs-sizzle-reel` — Caniacs video post (video, no image needed)
11. `duke-interview-full` — Duke interview video (video, no image needed)
12. `duke-interview-clip1` — Duke interview clip (video, no image needed)
13. `wolfpack-touchdown` — NC State football highlight (video, no image needed)
14. `wolfpack-goat-moments` — NC State football greatest moments (video, no image needed)

For posts 3-9, provide a real image URL and the post text. For posts 1-2 and 10-14, just provide the text (they use local assets or videos).

### SHEET 4: "profile_posts" — User Profile Grid Posts (168 rows)

28 user profiles each need **6 posts** with image URLs and captions for their profile grid.

Columns:
```
profile_id	post_number	image_url	caption	nation
```

The 28 profiles and their nations:
| Profile ID | Name | Nation |
|-----------|------|--------|
| fanbudi-media | FanBudi Media | caniac-nation |
| jaccob-slavin | Jaccob Slavin | caniac-nation |
| emma-roberts | Emma Roberts | caniac-nation |
| isabella-davis | Isabella Davis | caniac-nation |
| ryan-walker | Ryan Walker | caniac-nation |
| samuel-parker | Samuel Parker | caniac-nation |
| isaiah-johnson | Isaiah Johnson | duke-basketball-nation |
| seth-jarvis | Seth Jarvis | caniac-nation |
| aiden-garcia | Aiden Garcia | caniac-nation |
| liam-johnson | Liam Johnson | wolfpack-football-nation |
| ava-anderson | Ava Anderson | caniac-nation |
| lebron | LeBron James | laker-nation |
| curry | Stephen Curry | warrior-nation |
| aho | Sebastian Aho | caniac-nation |
| svech | Andrei Svechnikov | caniac-nation |
| alex-carter | Alex Carter | caniac-nation |
| marcus-lee | Marcus Lee | caniac-nation |
| jake-morrison | Jake Morrison | wolfpack-football-nation |
| ashley-brooks | Ashley Brooks | tarheel-nation |
| tyler-james | Tyler James | duke-basketball-nation |
| megan-clark | Megan Clark | clemson-nation |
| derek-hill | Derek Hill | hokie-nation |
| brittany-ford | Brittany Ford | warrior-nation |
| chris-stone | Chris Stone | laker-nation |
| laura-simmons | Laura Simmons | calgary-flames |
| jordan-kim | Jordan Kim | caniac-nation |
| dana-torres | Dana Torres | caniac-nation |
| tyler-bauer | Tyler Bauer | caniac-nation |

Rules:
- Image URLs must be real and publicly loadable.
- Captions should match the person's team/nation voice.
- For real athletes (LeBron, Curry, Aho, Svechnikov, Jaccob Slavin, Seth Jarvis), use action shots or official team photos.
- For fan profiles, use general sports/stadium/gameday photos related to their team.

## Output Format

Generate a single `.tsv` file with 4 clearly labeled sections separated by a blank row and a header row starting with `## SHEET_NAME`. Each section has its own column headers. Total rows across all sheets: **468 content rows**.

Summary:
- Sheet 1: 225 rows (9 nations x 25 texts)
- Sheet 2: 61 rows (image pool URLs)
- Sheet 3: 14 rows (home feed posts)
- Sheet 4: 168 rows (28 profiles x 6 posts)

Make every image URL real and working. Test each one mentally — if you're unsure it exists, find one you're confident about from the team's official media page instead.
