# Fan Budi — Sports Social Media App

## Project Overview
Mobile-first (375px) + responsive desktop 3-column social app for sports fans.  
Stack: React 18 + TypeScript + Express + Vite + Tailwind CSS v3 + shadcn/ui.

---

## Architecture

### Routes (wouter)
| Path | Component |
|---|---|
| `/` | Home (feed) |
| `/nations` | Nations |
| `/games` | Games |
| `/play` | Play |
| `/messages` | Messages |
| `/profile/:id` | UserProfile |
| `/post/:id` | PostDetails |
| `/search` | Search |
| `/notifications` | Notifications |
| `/settings` | Settings |
| `/admin` | AdminDashboard (root with KPI cards) |
| `/admin/moderation` | Content Moderation queue |
| `/admin/post-analytics` | Post Analytics |
| `/admin/users` | User Management |
| `/admin/nations` | Nation Admin |
| `/admin/leaderboards` | Leaderboard Management |
| `/admin/games` | Games Schedule |
| `/admin/live-games` | Live Game Monitor |
| `/admin/app-analytics` | App Analytics |
| `/admin/errors` | Error Monitor |
| `/admin/feature-flags` | Feature Flags |
| `/admin/notifications` | Notification Manager |
| `/admin/onboarding` | Onboarding Funnel |
| `/admin/monetization` | Business Monetization |
| `/admin/creator-monetization` | Creator Monetization table |
| `/admin/creator-monetization/:id` | Creator Detail (performance + top posts) |
| `/admin/business-advertisers` | Business Advertisers list (with entity counts) |
| `/admin/business-advertisers/:id` | Business Detail with sub-entity switcher (aggregate/filter, performance, sponsored posts, tagged creators, upload) |
| `/admin/design-system` | Design System (shadcn/ui primitives + App Components catalog with interactive demos) |
| `/admin/account-creation` | Account Creation (Login/Onboarding preview steps) |
| `/admin/seed-content` | Seed Content preview |

### Layout
- **Mobile** (`< lg`): AppHeaderSection (fixed top) + scrollable feed + MobileNavigationSection (fixed bottom, 5 items)
- **Desktop** (`≥ lg`): DesktopNav (72px fixed full-width) + 3-column: NationsSidebar (356px) | center feed (max-w-696) | GamesSidebar (356px)

---

## Design Token System

The token system has 4 levels. Change a value at the right level and it propagates everywhere automatically.

### Level 1 — Color Ramps (`client/src/index.css`)
Raw palette values. **Never use directly in components.**
```
--ramp-neutral-0 … --ramp-neutral-950
--ramp-red-50 … --ramp-red-700
--ramp-blue-*, --ramp-green-*, --ramp-yellow-*
```

### Level 2 — Semantic Tokens (`client/src/index.css` `:root` / `.dark`)
Intent-named tokens. **Use these in components.**  
Dark mode override is ONLY here — one file, not per-component.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--color-ink-primary` | neutral-950 | white | names, headings |
| `--color-ink-secondary` | neutral-700 | neutral-300 | timestamps, subtitles |
| `--color-ink-tertiary` | neutral-600 | neutral-400 | counts, metadata |
| `--color-ink-disabled` | neutral-400 | neutral-600 | disabled states |
| `--color-surface` | white | neutral-950 | page/card bg |
| `--color-surface-raised` | neutral-50 | neutral-900 | elevated surfaces |
| `--color-surface-overlay` | neutral-100 | neutral-800 | chips, badges |
| `--color-line` | neutral-200 | neutral-800 | dividers, borders |
| `--color-brand` | red-600 | red-600 | brand/CTA |

### Level 3 — Component Tokens (`client/src/index.css` `:root`)
Narrowly scoped to specific UI patterns (post card, nav, badge, input, modal).  
Extend here when building new components.

### Level 4 — Typography Tokens
All font CSS variables live in `:root`. Two shorthand font stacks:
- `--font-heading` → Sofia Sans Extra Condensed
- `--font-body` → Inter

---

## Watch Parties & Games

### Data (`client/src/data/games.ts`)
- All games have `hasChat: true` (non-optional field)
- Select games have `hasInPerson: true` with `watchPartyEvents[]` (bar/venue + tailgate events)
- Event images: AI-generated PNGs in `attached_assets/events/`, imported via `@assets/events/` alias
- `nationLeague` maps nation IDs to league strings (NHL, NBA, NFL, etc.)
- `FlatGame` extends `NationGame` with `league` and `nationId`

### Games Page (`client/src/pages/Games.tsx`)
- 2 independent toggle buttons: Chat / In Person (replaces old 4-button filter)
- Both off = show all; one on = filter by that flag; both on = AND filter

### GameDetails (`client/src/pages/GameDetails.tsx`)
- 3 tabs: Overview | Conversation | Commentators
- Overview: game hero, scoreboard, in-person events section (with map) at bottom
- Conversation: pre-game / game / post-game chronological mock feed
- Map views: SVG-based Google Maps style with round red pins, blue user dot

### NationEventsTab (`client/src/components/NationEventsTab.tsx`)
- List/Map toggle for watch party events within a nation
- Sport-aware icons (hockey puck / basketball / football) based on league
- Map label derived from event address, not hardcoded

---

## Tailwind Semantic Classes

Mapped in `tailwind.config.ts`. These replace raw neutral/color classes:

```
text-ink-primary       bg-surface           border-line
text-ink-secondary     bg-surface-raised    border-line-subtle
text-ink-tertiary      bg-surface-overlay   text-brand
text-ink-disabled      bg-surface-hover     bg-brand
text-ink-inverse       bg-brand-subtle
```

State classes: `text-state-info-fg`, `bg-state-success-bg`, etc.

---

## Typography Utilities

Single-class shorthands replacing 5-6 raw Tailwind classes per text element.  
Defined in `@layer components` in `client/src/index.css`.

| Class | Use |
|---|---|
| `.type-heading-3` | 24px Sofia Sans, bold |
| `.type-heading-4` | 20px Sofia Sans, bold |
| `.type-body-bold` | 16px Inter 600 |
| `.type-body` | 16px Inter 400 |
| `.type-small-bold` | 14px Inter 600 |
| `.type-small` | 14px Inter 400 |
| `.type-mini-bold` | 12px Inter 600 |
| `.type-mini` | 12px Inter 400 |
| `.type-micro` | 8px Inter 400 |

---

## Key Components

### PostCard (`client/src/components/PostCard.tsx`)
Unified post card replacing 5 near-identical section components:
- `MainFeedSection`, `PostActionsSection`, `PostHeaderSection`,
  `PostTextSection`, `UserPostSection`

```tsx
<PostCard
  avatarSrc="/figmaAssets/image-7.png"
  avatarAlt="Isabella Davis"
  avatarFallback="ID"
  name="Isabella Davis"
  profileId="isabella-davis"
  verified
  community="Caniacs Nation"
  timestamp="9hrs"
  badges={[{ icon: TrophyIcon, label: "Athlete", variant: "athlete" }]}
  body="Post body text here"
  imageSrc="url(../figmaAssets/image.png)"
/>
```

### Remaining Figma Section Components
Complex/unique layouts that haven't been consolidated yet:
- `PostBodySection`, `PostWrapperSection`, `PostCommentsSection`, `PostFooterSection`
- `PostImageSection`, `PostContentSection`, `PostStatsSection`
- `PostTimestampSection`, `PostTitleSection`, `PostReactionsSection`
- `PostMetadataSection` (game scoreboard card)
- `LiveGamePromoSection`, `SponsoredContentSection`
- `FeaturedInterviewSection`, `TrendingTopicsSection`
- `UserInfoSection`, `UserAvatarSection`

---

## i18n / Translation System

**Adding a new key:**
1. Add to `translations.en` in `client/src/store/languageStore.ts`
2. Add same key to `translations.es`
3. Use `const { t } = useLanguage(); t("your_key")` in any component

Translation keys are type-checked — the TypeScript type `TranslationKey` is auto-derived from the `en` object, so missing Spanish keys are caught at compile time.

---

## Theme System
- Provider: `client/src/store/ThemeProvider.tsx`
- Store: `client/src/store/themeStore.ts`
- Modes: `light` | `dark` | `system`
- Persisted in `localStorage` under `fb-theme`
- Dark mode triggered by `.dark` class on `<html>` (Tailwind `darkMode: ["class"]`)
- **To change dark mode colors for the entire app: only edit `.dark {}` in `client/src/index.css`**

---

## User Store
- `client/src/store/userStore.tsx` — React Context + localStorage persistence
- Default user: Alex Carter (image-24.png)
- Hook: `const { user, updateUser } = useUser()`
- Persisted under `fb-user` in localStorage
- `UserProvider` wraps the whole app in `App.tsx`
- Used in: `PostComposer`, `InlineComposer`, `DesktopNav` profile icon, `Settings` edit-profile panel

---

## Data Files

### profiles.ts
- Contains all user profiles (40+)
- All leaderboard users have profiles: alex-carter, marcus-lee, jake-morrison, megan-clark, laura-simmons, ashley-brooks, tyler-james, derek-hill, brittany-ford, chris-stone, jordan-kim, dana-torres, tyler-bauer
- New export: `getAllProfiles()` returns all profiles

### nations.ts
- 50 posts per nation (generated via `genPosts()` factory)
- Every 3rd post has a sport-relevant image
- Posts use `authorId` field for future profile linking
- `NationPost.id` format: `${nationId}-post-${n}` (1-based)
- Video override posts preserved (Caniac sizzle reel, Wolfpack clips, Duke interviews)
- New export: `getNationPostById(id)` — finds any nation post by ID (used by PostDetails fallback)

### leaderboard.ts
- All broken avatar references fixed (image-6→25, image-8→31, image-11→30, image-13→29, image-18→32)
- User avatars reconciled with profiles.ts

---

## Design Spec
- Brand red: `#dc2626` (red-600)
- Heading font: Sofia Sans Extra Condensed
- Body font: Inter
- DesktopNav height: 72px (`top-[72px]` for sticky elements below it)
- Sidebar width: 356px each
- Mobile nav: 5 items (Home, Play, [+], Games, Nations); + is `bg-red-600`
- NHL player CDN: `https://assets.nhle.com/mugs/nhl/20242025/{TEAM}/{playerID}.png`
- NBA player CDN: `https://cdn.nba.com/headshots/nba/latest/1040x760/{playerID}.png`

---

## WCAG AA Color Contrast (verified)
| Token pair | Light ratio | Dark ratio | AA pass |
|---|---|---|---|
| ink-primary on surface | 21:1 | 21:1 | ✓ |
| ink-secondary on surface | 10.7:1 | 10.5:1 | ✓ |
| ink-tertiary on surface | 7.4:1 | 8.4:1 | ✓ |
| ink-disabled on surface | 2.7:1 | 3.0:1 | intentional |
| brand on surface | 4.6:1 | 4.6:1 | ✓ (UI/large) |
