# ChatGPT Prompt: Generate Fan Budi Content as TSV

Copy everything below the line into ChatGPT:

---

I'm building a sports social media app called **Fan Budi** with 9 fan communities ("Nations"). I need you to generate all the text content, image URLs, and short-form video URLs as a downloadable `.tsv` file.

Every image URL must be a **real, working, publicly accessible URL** — no made-up URLs. For social media sources, use the actual direct media URL format for each platform (details below).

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

## Image & Video Source Guidelines

Use a MIX of the following sources for images and videos. Each sheet should pull from multiple platforms — don't use only one source.

### X.com (Twitter) Images
- Format: `https://pbs.twimg.com/media/{MEDIA_ID}?format=jpg&name=large`
- Find real posts from official team accounts and sports reporters. The MEDIA_ID is the alphanumeric string in the image URL when you open an image on X.
- Official team accounts to search: @Caborehockey, @NHLCanes, @ClemsonFB, @HokiesFB, @DukeMBB, @UNC_Basketball, @PackFootball, @warriors, @Lakers, @NHLFlames
- Sports media: @espn, @SportsCenter, @BleacherReport, @TheAthletic, @NHL, @NBA, @NCAAFB, @NCAABasketball

### Instagram Images
- Format: Find the post URL (e.g., https://www.instagram.com/p/{SHORTCODE}/) and provide the direct CDN image URL
- Instagram CDN format: `https://scontent-{region}.cdninstagram.com/...`
- If you cannot get a direct CDN URL, provide the post URL in format: `https://www.instagram.com/p/{SHORTCODE}/media/?size=l`
- Accounts: @nhlcanes, @nhlflamesnation, @dukembb, @goheels, @packfootball, @clemsontigers, @hokiesfb, @warriors, @lakers

### Reddit Images
- Format: `https://i.redd.it/{IMAGE_ID}.jpg` or `https://preview.redd.it/{IMAGE_ID}.jpg?width=1080&format=pjpg`
- Subreddits: r/canes, r/CalgaryFlames, r/DukeBluePlanet, r/tarheels, r/NCState, r/Clemson, r/VirginiaTech, r/warriors, r/lakers
- Find popular image posts from these subreddits

### YouTube Shorts (for Play/video section only)
- Format: `https://www.youtube.com/shorts/{VIDEO_ID}`
- The VIDEO_ID is the 11-character string from the YouTube URL
- Search for real team highlight shorts, fan reactions, player mic'd up moments
- Channels: NHL, NBA, ESPN, ACC Digital Network, SEC Network, team official channels

### Official Team / League CDN (still valid)
- NHL: `https://media.d3.nhle.com/image/private/...`
- NBA: `https://cdn.nba.com/teams/uploads/sites/...`
- NCAA: `https://images.sidearmdev.com/...`, `https://clemsontigers.com/imgproxy/...`, `https://hokiesports.com/imgproxy/...`
- ESPN: `https://a.espncdn.com/...`

**Priority order for images:** X.com > Instagram > Reddit > Official CDN. Aim for roughly 40% X.com, 25% Instagram, 15% Reddit, 20% official CDN across all sheets.

## What I Need — 5 TSV Sheets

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
nation_id	image_number	image_url	source_platform	description
```

`source_platform` should be one of: `x.com`, `instagram`, `reddit`, `official_cdn`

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
- Each nation's image pool should use at least 3 different source platforms.
- NO Getty watermarked, NO paywalled images.
- Each image should show game action, celebrations, stadium atmosphere, or team moments.

### SHEET 3: "feed_posts" — Main Home Feed Posts (14 rows)

These are the featured posts on the app's home feed from specific users/creators.

Columns:
```
post_id	community	author_name	time	text	image_url	source_platform	tags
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

For posts 3-9, provide a real image URL, its source platform, and the post text. For posts 1-2 and 10-14, just provide the text (they use local assets or videos).

### SHEET 4: "profile_posts" — User Profile Grid Posts (168 rows)

28 user profiles each need **6 posts** with image URLs and captions for their profile grid.

Columns:
```
profile_id	post_number	image_url	source_platform	caption	nation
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
- Use a mix of X.com, Instagram, Reddit, and official CDN images.
- Captions should match the person's team/nation voice.
- For real athletes (LeBron, Curry, Aho, Svechnikov, Jaccob Slavin, Seth Jarvis), use action shots or official team photos.
- For fan profiles, use general sports/stadium/gameday photos related to their team.

### SHEET 5: "play_clips" — Short-Form Video Clips (39 rows)

The app has a TikTok-style vertical video feed. I need **39 video clips** sourced from YouTube Shorts across all 9 nations.

Columns:
```
clip_id	nation_id	creator_name	creator_handle	sport	caption	youtube_shorts_url	likes	comments	shares	comment_1_author	comment_1_text	comment_2_author	comment_2_text	comment_3_author	comment_3_text
```

Distribution per nation:
- Caniac Nation: 8 clips
- Calgary Flames: 4 clips
- Duke Basketball: 5 clips
- Tar Heel Nation: 4 clips
- Wolfpack Football: 5 clips
- Clemson Nation: 3 clips
- Hokie Nation: 3 clips
- Warrior Nation: 4 clips
- Laker Nation: 3 clips

Rules:
- Each `youtube_shorts_url` must be a real YouTube Shorts URL (`https://www.youtube.com/shorts/{VIDEO_ID}`) featuring that team.
- `creator_name` and `creator_handle` should be realistic fan/creator names (not the actual YouTube channel).
- `caption` should be a catchy TikTok-style caption with emojis and hashtags.
- `likes`, `comments`, `shares` should be realistic engagement numbers (likes: 1K-500K range, comments: 50-5000, shares: 10-2000).
- Each clip needs 3 fan comments with author name and text. Comments should feel authentic — reactions, jokes, fan banter.
- `sport` should be one of: `hockey`, `basketball`, `football`.
- Search for real YouTube Shorts from these types of content: game highlights, player celebrations, crowd reactions, mic'd up moments, tunnel walks, pregame rituals, trick shots, fan reactions.

## Output Format

Generate a single `.tsv` file with 5 clearly labeled sections separated by a blank row and a header row starting with `## SHEET_NAME`. Each section has its own column headers.

Total rows across all sheets: **507 content rows**.

Summary:
- Sheet 1: 225 rows (9 nations x 25 texts)
- Sheet 2: 61 rows (image pool URLs)
- Sheet 3: 14 rows (home feed posts)
- Sheet 4: 168 rows (28 profiles x 6 posts)
- Sheet 5: 39 rows (play clips with YouTube Shorts URLs)

**CRITICAL:** Every image and video URL must be REAL and WORKING. Go to the actual X.com, Instagram, Reddit, and YouTube pages for these teams and find real posts. If you're unsure a URL exists, use an official CDN URL you're confident about instead. Do not fabricate any URL.
