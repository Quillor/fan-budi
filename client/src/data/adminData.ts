export interface KpiCard {
  id: string;
  title: string;
  value: string;
  change: string;
  changeType: "up" | "down" | "neutral";
  icon: string;
  route: string;
  color: string;
}

export interface ModerationItem {
  id: string;
  type: "post" | "comment" | "media";
  author: string;
  avatar: string;
  content: string;
  reportCount: number;
  reason: string;
  nation: string;
  timestamp: string;
  status: "pending" | "approved" | "rejected";
}

export interface PostAnalytic {
  id: string;
  title: string;
  author: string;
  nation: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  engagementRate: number;
  timestamp: string;
}

export interface AdminUser {
  id: string;
  name: string;
  username: string;
  avatar: string;
  email: string;
  nations: string[];
  joinDate: string;
  lastActive: string;
  status: "active" | "suspended" | "banned";
  postsCount: number;
  reportsCount: number;
}

export interface NationStat {
  id: string;
  name: string;
  logo: string;
  members: number;
  memberChange: number;
  activePct: number;
  postsToday: number;
  engagementScore: number;
  topContributor: string;
  league: string;
}

export interface ScheduledGame {
  id: string;
  homeTeam: string;
  awayTeam: string;
  league: string;
  date: string;
  time: string;
  venue: string;
  status: "scheduled" | "live" | "final" | "postponed";
  homeScore?: number;
  awayScore?: number;
  broadcast: string;
}

export interface LiveGameStat {
  id: string;
  matchup: string;
  league: string;
  activeFans: number;
  postsPerMin: number;
  peakViewers: number;
  sentiment: number;
  status: "pre-game" | "live" | "halftime" | "final";
  elapsed: string;
}

export interface AppMetric {
  label: string;
  value: string;
  change: string;
  changeType: "up" | "down" | "neutral";
  sparkline: number[];
}

export interface ErrorEntry {
  id: string;
  message: string;
  count: number;
  lastSeen: string;
  severity: "critical" | "warning" | "info";
  source: string;
  status: "open" | "resolved" | "ignored";
}

export interface FeatureFlag {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  scope: "global" | "nation" | "beta";
  nations?: string[];
  updatedAt: string;
}

export interface ScheduledNotification {
  id: string;
  title: string;
  body: string;
  target: "all" | "nation" | "segment";
  targetValue?: string;
  scheduledFor: string;
  status: "draft" | "scheduled" | "sent" | "failed";
  deliveredCount?: number;
  openRate?: number;
}

export interface FunnelStep {
  name: string;
  users: number;
  dropoff: number;
}

export interface RevenueMetric {
  label: string;
  value: string;
  change: string;
  changeType: "up" | "down" | "neutral";
}

export interface RevenueStream {
  name: string;
  amount: number;
  pct: number;
  color: string;
}

export const adminKpiCards: KpiCard[] = [
  { id: "moderation", title: "Moderation Queue", value: "23", change: "+5 today", changeType: "up", icon: "fa-solid fa-shield-halved", route: "/admin/moderation", color: "#EF4444" },
  { id: "post-analytics", title: "Post Analytics", value: "12.4K", change: "+18% engagement", changeType: "up", icon: "fa-solid fa-chart-line", route: "/admin/post-analytics", color: "#3B82F6" },
  { id: "users", title: "User Management", value: "84.2K", change: "+1.2K this week", changeType: "up", icon: "fa-solid fa-users", route: "/admin/users", color: "#8B5CF6" },
  { id: "nations", title: "Nation Admin", value: "9", change: "3 high activity", changeType: "neutral", icon: "fa-solid fa-flag", route: "/admin/nations", color: "#F59E0B" },
  { id: "leaderboards", title: "Leaderboards", value: "9", change: "Season 3 active", changeType: "neutral", icon: "fa-solid fa-trophy", route: "/admin/leaderboards", color: "#10B981" },
  { id: "games", title: "Games Schedule", value: "47", change: "12 this week", changeType: "neutral", icon: "fa-solid fa-calendar", route: "/admin/games", color: "#06B6D4" },
  { id: "live-games", title: "Live Monitor", value: "3", change: "2.1K active fans", changeType: "up", icon: "fa-solid fa-tower-broadcast", route: "/admin/live-games", color: "#EC4899" },
  { id: "app-analytics", title: "App Analytics", value: "28.1K", change: "DAU +12%", changeType: "up", icon: "fa-solid fa-chart-pie", route: "/admin/app-analytics", color: "#6366F1" },
  { id: "errors", title: "Error Monitor", value: "7", change: "2 critical", changeType: "down", icon: "fa-solid fa-triangle-exclamation", route: "/admin/errors", color: "#F97316" },
  { id: "feature-flags", title: "Feature Flags", value: "14", change: "3 in beta", changeType: "neutral", icon: "fa-solid fa-toggle-on", route: "/admin/feature-flags", color: "#14B8A6" },
  { id: "notifications", title: "Notifications", value: "5", change: "2 scheduled", changeType: "neutral", icon: "fa-solid fa-bell", route: "/admin/notifications", color: "#A855F7" },
  { id: "onboarding", title: "Onboarding Funnel", value: "67%", change: "+3% completion", changeType: "up", icon: "fa-solid fa-user-plus", route: "/admin/onboarding", color: "#0EA5E9" },
  { id: "monetization", title: "Monetization", value: "$42.8K", change: "+22% MRR", changeType: "up", icon: "fa-solid fa-dollar-sign", route: "/admin/monetization", color: "#22C55E" },
  { id: "creator-monetization", title: "Creator Revenue", value: "$338K", change: "11 creators", changeType: "up", icon: "fa-solid fa-hand-holding-dollar", route: "/admin/creator-monetization", color: "#059669" },
  { id: "business-advertisers", title: "Ad Revenue", value: "$1.1M", change: "10 advertisers", changeType: "up", icon: "fa-solid fa-building", route: "/admin/business-advertisers", color: "#3B82F6" },
];

export const moderationItems: ModerationItem[] = [
  { id: "mod-1", type: "post", author: "ToxicFan99", avatar: "https://i.pravatar.cc/150?u=toxic1", content: "Inappropriate language targeting opposing fans after last night's game...", reportCount: 12, reason: "Hate speech", nation: "Caniac Nation", timestamp: "2 hours ago", status: "pending" },
  { id: "mod-2", type: "comment", author: "SpamBot_342", avatar: "https://i.pravatar.cc/150?u=spam1", content: "Check out this amazing deal on sports gear! Click here for 90% off...", reportCount: 8, reason: "Spam", nation: "Laker Nation", timestamp: "3 hours ago", status: "pending" },
  { id: "mod-3", type: "media", author: "AnonymousFan", avatar: "https://i.pravatar.cc/150?u=anon1", content: "Uploaded image flagged for potential copyrighted broadcast footage", reportCount: 5, reason: "Copyright", nation: "Duke Basketball", timestamp: "5 hours ago", status: "pending" },
  { id: "mod-4", type: "post", author: "AngryHokie", avatar: "https://i.pravatar.cc/150?u=hokie1", content: "Personal attack against another user in game thread...", reportCount: 7, reason: "Harassment", nation: "Hokie Nation", timestamp: "6 hours ago", status: "pending" },
  { id: "mod-5", type: "comment", author: "FakeNews_Guy", avatar: "https://i.pravatar.cc/150?u=fake1", content: "Spreading unverified trade rumors as confirmed facts...", reportCount: 4, reason: "Misinformation", nation: "Warrior Nation", timestamp: "8 hours ago", status: "pending" },
  { id: "mod-6", type: "post", author: "TrollMaster", avatar: "https://i.pravatar.cc/150?u=troll1", content: "Repeated baiting and inflammatory posts in game thread", reportCount: 15, reason: "Trolling", nation: "Wolfpack Football", timestamp: "1 hour ago", status: "pending" },
  { id: "mod-7", type: "media", author: "SneakyPoster", avatar: "https://i.pravatar.cc/150?u=sneak1", content: "Graphic/violent image posted in family-friendly nation feed", reportCount: 20, reason: "Graphic content", nation: "Tarheel Nation", timestamp: "30 min ago", status: "pending" },
];

export const postAnalytics: PostAnalytic[] = [
  { id: "pa-1", title: "Svechnikov's OT Winner!", author: "Brandon Hayes", nation: "Caniac Nation", views: 45200, likes: 3200, comments: 890, shares: 1200, engagementRate: 11.7, timestamp: "2 hours ago" },
  { id: "pa-2", title: "Steph's 3-Point Record", author: "DeAndre Brooks", nation: "Warrior Nation", views: 38700, likes: 2800, comments: 650, shares: 980, engagementRate: 11.4, timestamp: "4 hours ago" },
  { id: "pa-3", title: "Game Day Thread: Duke vs UNC", author: "Nicole Chen", nation: "Duke Basketball", views: 32100, likes: 2100, comments: 1540, shares: 430, engagementRate: 12.7, timestamp: "6 hours ago" },
  { id: "pa-4", title: "Pack vs Clemson Recap", author: "Travis Sullivan", nation: "Wolfpack Football", views: 28400, likes: 1900, comments: 720, shares: 350, engagementRate: 10.5, timestamp: "8 hours ago" },
  { id: "pa-5", title: "LeBron's Legacy Game", author: "Miguel Vargas", nation: "Laker Nation", views: 52300, likes: 4100, comments: 2100, shares: 1800, engagementRate: 15.3, timestamp: "1 day ago" },
  { id: "pa-6", title: "Flames Rally from 3 Down", author: "Brooke Larson", nation: "Calgary Flames", views: 18200, likes: 1200, comments: 380, shares: 290, engagementRate: 10.3, timestamp: "1 day ago" },
  { id: "pa-7", title: "Clemson's Championship Run", author: "Andre Washington", nation: "Clemson Nation", views: 24600, likes: 1700, comments: 590, shares: 410, engagementRate: 11.0, timestamp: "2 days ago" },
  { id: "pa-8", title: "Hokies Stun #5 Seed", author: "Diego Ramirez", nation: "Hokie Nation", views: 21300, likes: 1500, comments: 480, shares: 320, engagementRate: 10.8, timestamp: "2 days ago" },
];

export const adminUsers: AdminUser[] = [
  { id: "brandon-hayes", name: "Brandon Hayes", username: "@brandonh", avatar: "https://i.pravatar.cc/150?u=brandon", email: "brandon@email.com", nations: ["Caniac Nation", "Wolfpack Football"], joinDate: "Jan 2024", lastActive: "2 min ago", status: "active", postsCount: 342, reportsCount: 0 },
  { id: "sofia-rodriguez", name: "Sofia Rodriguez", username: "@sofiarodriguez", avatar: "https://i.pravatar.cc/150?u=sofia", email: "sofia@email.com", nations: ["Caniac Nation", "Duke Basketball", "Tarheel Nation"], joinDate: "Mar 2024", lastActive: "15 min ago", status: "active", postsCount: 287, reportsCount: 1 },
  { id: "deandre-brooks", name: "DeAndre Brooks", username: "@deandreb", avatar: "https://i.pravatar.cc/150?u=deandre", email: "deandre@email.com", nations: ["Warrior Nation", "Laker Nation"], joinDate: "Feb 2024", lastActive: "1 hour ago", status: "active", postsCount: 198, reportsCount: 0 },
  { id: "toxic-fan-99", name: "ToxicFan99", username: "@toxicfan99", avatar: "https://i.pravatar.cc/150?u=toxic1", email: "toxic@email.com", nations: ["Caniac Nation"], joinDate: "Dec 2024", lastActive: "3 hours ago", status: "suspended", postsCount: 45, reportsCount: 12 },
  { id: "spam-bot", name: "SpamBot_342", username: "@spambot342", avatar: "https://i.pravatar.cc/150?u=spam1", email: "spam@email.com", nations: ["Laker Nation"], joinDate: "Jan 2025", lastActive: "5 hours ago", status: "banned", postsCount: 230, reportsCount: 28 },
  { id: "nicole-chen", name: "Nicole Chen", username: "@nicolechen", avatar: "https://i.pravatar.cc/150?u=nicole", email: "nicole@email.com", nations: ["Duke Basketball", "Tarheel Nation"], joinDate: "Apr 2024", lastActive: "30 min ago", status: "active", postsCount: 156, reportsCount: 0 },
  { id: "travis-sullivan", name: "Travis Sullivan", username: "@traviss", avatar: "https://i.pravatar.cc/150?u=travis", email: "travis@email.com", nations: ["Wolfpack Football", "Clemson Nation"], joinDate: "May 2024", lastActive: "45 min ago", status: "active", postsCount: 421, reportsCount: 2 },
  { id: "miguel-vargas", name: "Miguel Vargas", username: "@miguelv", avatar: "https://i.pravatar.cc/150?u=miguel", email: "miguel@email.com", nations: ["Laker Nation"], joinDate: "Jun 2024", lastActive: "2 hours ago", status: "active", postsCount: 89, reportsCount: 0 },
];

export const nationStats: NationStat[] = [
  { id: "caniac-nation", name: "Caniac Nation", logo: "/figmaAssets/logo-caniac-nation.png", members: 12400, memberChange: 340, activePct: 68, postsToday: 234, engagementScore: 87, topContributor: "Brandon Hayes", league: "NHL" },
  { id: "wolfpack-football-nation", name: "Wolfpack Football", logo: "/figmaAssets/logo-wolfpack-football.png", members: 9800, memberChange: 210, activePct: 72, postsToday: 189, engagementScore: 91, topContributor: "Travis Sullivan", league: "ACC" },
  { id: "duke-basketball-nation", name: "Duke Basketball", logo: "/figmaAssets/logo-duke-basketball.png", members: 15200, memberChange: 520, activePct: 74, postsToday: 312, engagementScore: 94, topContributor: "Nicole Chen", league: "ACC" },
  { id: "clemson-nation", name: "Clemson Nation", logo: "/figmaAssets/logo-clemson.png", members: 8700, memberChange: 180, activePct: 61, postsToday: 145, engagementScore: 78, topContributor: "Andre Washington", league: "ACC" },
  { id: "hokie-nation", name: "Hokie Nation", logo: "/figmaAssets/logo-hokie.png", members: 7300, memberChange: 120, activePct: 58, postsToday: 98, engagementScore: 72, topContributor: "Diego Ramirez", league: "ACC" },
  { id: "tarheel-nation", name: "Tarheel Nation", logo: "/figmaAssets/logo-tarheel.png", members: 14100, memberChange: 430, activePct: 70, postsToday: 276, engagementScore: 89, topContributor: "Sarah Edwards", league: "ACC" },
  { id: "warrior-nation", name: "Warrior Nation", logo: "/figmaAssets/logo-kentucky.png", members: 18900, memberChange: 680, activePct: 76, postsToday: 398, engagementScore: 95, topContributor: "DeAndre Brooks", league: "NBA" },
  { id: "laker-nation", name: "Laker Nation", logo: "/figmaAssets/logo-wake-forest.png", members: 22300, memberChange: 890, activePct: 79, postsToday: 456, engagementScore: 96, topContributor: "Miguel Vargas", league: "NBA" },
  { id: "calgary-flames", name: "Calgary Flames", logo: "/figmaAssets/logo-georgia-tech.png", members: 6200, memberChange: 95, activePct: 55, postsToday: 67, engagementScore: 65, topContributor: "Brooke Larson", league: "NHL" },
];

export const scheduledGames: ScheduledGame[] = [
  { id: "g-1", homeTeam: "Carolina Hurricanes", awayTeam: "Tampa Bay Lightning", league: "NHL", date: "Mar 21", time: "7:00 PM", venue: "PNC Arena", status: "scheduled", broadcast: "ESPN+" },
  { id: "g-2", homeTeam: "Golden State Warriors", awayTeam: "LA Lakers", league: "NBA", date: "Mar 21", time: "10:00 PM", venue: "Chase Center", status: "live", homeScore: 87, awayScore: 82, broadcast: "TNT" },
  { id: "g-3", homeTeam: "Duke", awayTeam: "UNC", league: "ACC", date: "Mar 22", time: "6:00 PM", venue: "Cameron Indoor", status: "scheduled", broadcast: "ESPN" },
  { id: "g-4", homeTeam: "Calgary Flames", awayTeam: "Edmonton Oilers", league: "NHL", date: "Mar 22", time: "9:00 PM", venue: "Scotiabank Saddledome", status: "scheduled", broadcast: "Sportsnet" },
  { id: "g-5", homeTeam: "NC State", awayTeam: "Clemson", league: "ACC", date: "Mar 23", time: "3:30 PM", venue: "Carter-Finley Stadium", status: "scheduled", broadcast: "ACC Network" },
  { id: "g-6", homeTeam: "Virginia Tech", awayTeam: "Wake Forest", league: "ACC", date: "Mar 23", time: "7:00 PM", venue: "Lane Stadium", status: "postponed", broadcast: "ACCN" },
  { id: "g-7", homeTeam: "LA Lakers", awayTeam: "Phoenix Suns", league: "NBA", date: "Mar 24", time: "9:30 PM", venue: "Crypto.com Arena", status: "scheduled", broadcast: "NBA TV" },
];

export const liveGameStats: LiveGameStat[] = [
  { id: "lg-1", matchup: "Warriors vs Lakers", league: "NBA", activeFans: 1240, postsPerMin: 18.5, peakViewers: 3200, sentiment: 78, status: "live", elapsed: "Q3 4:22" },
  { id: "lg-2", matchup: "Hurricanes vs Lightning", league: "NHL", activeFans: 680, postsPerMin: 12.3, peakViewers: 1800, sentiment: 85, status: "pre-game", elapsed: "Starts in 45m" },
  { id: "lg-3", matchup: "Duke vs UNC", league: "ACC", activeFans: 890, postsPerMin: 22.1, peakViewers: 2400, sentiment: 62, status: "halftime", elapsed: "Halftime" },
];

export const appMetrics: AppMetric[] = [
  { label: "Daily Active Users", value: "28.1K", change: "+12%", changeType: "up", sparkline: [18, 20, 19, 22, 24, 23, 26, 28] },
  { label: "Monthly Active Users", value: "142K", change: "+8%", changeType: "up", sparkline: [110, 115, 120, 125, 130, 135, 138, 142] },
  { label: "Avg. Session Duration", value: "8m 42s", change: "+1m 12s", changeType: "up", sparkline: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.7] },
  { label: "Posts Created", value: "4,823", change: "+340 today", changeType: "up", sparkline: [3200, 3500, 3800, 4100, 4300, 4500, 4600, 4823] },
  { label: "Retention (D7)", value: "43%", change: "+2%", changeType: "up", sparkline: [35, 36, 38, 39, 40, 41, 42, 43] },
  { label: "Push Opt-In", value: "61%", change: "-1%", changeType: "down", sparkline: [65, 64, 63, 63, 62, 62, 61, 61] },
  { label: "Crash-Free Rate", value: "99.7%", change: "+0.1%", changeType: "up", sparkline: [99.2, 99.3, 99.4, 99.5, 99.5, 99.6, 99.6, 99.7] },
  { label: "API Latency (p95)", value: "142ms", change: "-18ms", changeType: "up", sparkline: [180, 175, 168, 160, 155, 150, 145, 142] },
];

export const errorEntries: ErrorEntry[] = [
  { id: "err-1", message: "TypeError: Cannot read property 'avatar' of undefined", count: 342, lastSeen: "5 min ago", severity: "critical", source: "PostCard.tsx:89", status: "open" },
  { id: "err-2", message: "NetworkError: Failed to fetch /api/feed", count: 128, lastSeen: "12 min ago", severity: "critical", source: "feedStore.ts:45", status: "open" },
  { id: "err-3", message: "Image CDN timeout: media.d3.nhle.com", count: 89, lastSeen: "1 hour ago", severity: "warning", source: "PostImage.tsx:23", status: "open" },
  { id: "err-4", message: "WebSocket disconnected: chat service", count: 45, lastSeen: "2 hours ago", severity: "warning", source: "ChatService.ts:112", status: "open" },
  { id: "err-5", message: "Video playback failed: HLS stream error", count: 23, lastSeen: "3 hours ago", severity: "warning", source: "VideoPlayer.tsx:67", status: "resolved" },
  { id: "err-6", message: "localStorage quota exceeded", count: 12, lastSeen: "6 hours ago", severity: "info", source: "cacheManager.ts:34", status: "ignored" },
  { id: "err-7", message: "Unhandled promise rejection in notification service", count: 8, lastSeen: "1 day ago", severity: "info", source: "NotificationService.ts:89", status: "resolved" },
];

export const featureFlags: FeatureFlag[] = [
  { id: "ff-1", name: "Live Game Chat", description: "Real-time chat during live games", enabled: true, scope: "global", updatedAt: "2 days ago" },
  { id: "ff-2", name: "Video Stories", description: "Short-form video stories on profiles", enabled: false, scope: "beta", nations: ["Caniac Nation", "Warrior Nation"], updatedAt: "1 week ago" },
  { id: "ff-3", name: "AI Content Moderation", description: "Automated content flagging using ML", enabled: true, scope: "global", updatedAt: "3 days ago" },
  { id: "ff-4", name: "Dark Mode V2", description: "Enhanced dark mode with OLED black option", enabled: false, scope: "beta", nations: ["Laker Nation"], updatedAt: "5 days ago" },
  { id: "ff-5", name: "Nation Polls", description: "In-feed polls for nation communities", enabled: true, scope: "nation", nations: ["Duke Basketball", "Tarheel Nation", "Wolfpack Football"], updatedAt: "1 day ago" },
  { id: "ff-6", name: "Premium Badges", description: "Purchasable custom profile badges", enabled: false, scope: "global", updatedAt: "2 weeks ago" },
  { id: "ff-7", name: "Push Notifications V2", description: "Rich push notifications with media", enabled: true, scope: "global", updatedAt: "4 days ago" },
  { id: "ff-8", name: "Player Stats Integration", description: "Real-time player stats in posts", enabled: false, scope: "beta", nations: ["Caniac Nation", "Calgary Flames"], updatedAt: "1 week ago" },
  { id: "ff-9", name: "Social Login", description: "Login with Google/Apple/X accounts", enabled: true, scope: "global", updatedAt: "3 weeks ago" },
  { id: "ff-10", name: "Game Predictions", description: "Score prediction contests per game", enabled: true, scope: "nation", nations: ["Warrior Nation", "Laker Nation", "Caniac Nation", "Calgary Flames"], updatedAt: "6 days ago" },
  { id: "ff-11", name: "Emoji Reactions", description: "Extended emoji reaction set on posts", enabled: false, scope: "beta", nations: ["Duke Basketball"], updatedAt: "2 days ago" },
  { id: "ff-12", name: "Auto-Highlight Clips", description: "AI-generated highlight clips from game feeds", enabled: false, scope: "beta", nations: ["Wolfpack Football"], updatedAt: "1 week ago" },
  { id: "ff-13", name: "Cross-Nation Threads", description: "Rivalry threads between nations", enabled: true, scope: "global", updatedAt: "5 days ago" },
  { id: "ff-14", name: "Ad-Free Premium", description: "Premium tier removes all advertisements", enabled: true, scope: "global", updatedAt: "1 month ago" },
];

export const scheduledNotifications: ScheduledNotification[] = [
  { id: "notif-1", title: "Game Day! Warriors vs Lakers", body: "The Bay Bridge rivalry continues tonight at 10 PM ET. Join the live thread!", target: "nation", targetValue: "Warrior Nation", scheduledFor: "Mar 21, 6:00 PM", status: "scheduled", deliveredCount: 0, openRate: 0 },
  { id: "notif-2", title: "Duke vs UNC - Rivalry Week", body: "The biggest rivalry in college basketball is BACK. Get your predictions in!", target: "nation", targetValue: "Duke Basketball", scheduledFor: "Mar 22, 12:00 PM", status: "scheduled", deliveredCount: 0, openRate: 0 },
  { id: "notif-3", title: "New Feature: Nation Polls!", body: "Vote on game predictions and hot takes in your nation feed.", target: "all", scheduledFor: "Mar 20, 9:00 AM", status: "sent", deliveredCount: 68400, openRate: 34.2 },
  { id: "notif-4", title: "Welcome to FanBudi!", body: "Complete your profile to earn 500 bonus points in your first nation.", target: "segment", targetValue: "New Users (7d)", scheduledFor: "Daily 10:00 AM", status: "sent", deliveredCount: 1240, openRate: 52.1 },
  { id: "notif-5", title: "Season Leaderboard Reset", body: "Season 3 starts Monday! All points reset — time to climb the ranks.", target: "all", scheduledFor: "Mar 25, 8:00 AM", status: "draft", deliveredCount: 0, openRate: 0 },
];

export const onboardingFunnel: FunnelStep[] = [
  { name: "App Download", users: 24800, dropoff: 0 },
  { name: "Account Created", users: 18600, dropoff: 25 },
  { name: "Profile Setup", users: 14200, dropoff: 24 },
  { name: "First Nation Joined", users: 11800, dropoff: 17 },
  { name: "First Post/Comment", users: 8900, dropoff: 25 },
  { name: "Day 7 Return", users: 6200, dropoff: 30 },
];

export const revenueMetrics: RevenueMetric[] = [
  { label: "Monthly Recurring Revenue", value: "$42,800", change: "+22%", changeType: "up" },
  { label: "Annual Run Rate", value: "$513,600", change: "+22%", changeType: "up" },
  { label: "Average Revenue Per User", value: "$0.51", change: "+8%", changeType: "up" },
  { label: "Paying Users", value: "3,420", change: "+18%", changeType: "up" },
  { label: "Conversion Rate", value: "4.1%", change: "+0.3%", changeType: "up" },
  { label: "Churn Rate", value: "5.2%", change: "-0.8%", changeType: "up" },
  { label: "Lifetime Value", value: "$28.40", change: "+12%", changeType: "up" },
  { label: "Customer Acq. Cost", value: "$3.20", change: "-15%", changeType: "up" },
];

export const revenueStreams: RevenueStream[] = [
  { name: "Premium Subscriptions", amount: 18200, pct: 42.5, color: "#6366F1" },
  { name: "In-App Ads", amount: 12400, pct: 29.0, color: "#3B82F6" },
  { name: "Badge & Cosmetics", amount: 5800, pct: 13.5, color: "#10B981" },
  { name: "Sponsored Content", amount: 4200, pct: 9.8, color: "#F59E0B" },
  { name: "Affiliate/Merch", amount: 2200, pct: 5.2, color: "#EC4899" },
];

export interface AdminNavGroup {
  label: string;
  items: { label: string; route: string; icon: string }[];
}

export const ADMIN_NAV_GROUPS: AdminNavGroup[] = [
  {
    label: "Overview",
    items: [
      { label: "Dashboard", route: "/admin", icon: "fa-solid fa-gauge-high" },
      { label: "Seed Preview", route: "/preview-seed", icon: "fa-solid fa-seedling" },
    ],
  },
  {
    label: "Content & Community",
    items: [
      { label: "Content Moderation", route: "/admin/moderation", icon: "fa-solid fa-shield-halved" },
      { label: "Post Analytics", route: "/admin/post-analytics", icon: "fa-solid fa-chart-line" },
      { label: "User Management", route: "/admin/users", icon: "fa-solid fa-users" },
      { label: "Nation Admin", route: "/admin/nations", icon: "fa-solid fa-flag" },
      { label: "Leaderboard Mgmt", route: "/admin/leaderboards", icon: "fa-solid fa-trophy" },
    ],
  },
  {
    label: "Games & Live",
    items: [
      { label: "Games Schedule", route: "/admin/games", icon: "fa-solid fa-calendar" },
      { label: "Live Game Monitor", route: "/admin/live-games", icon: "fa-solid fa-tower-broadcast" },
    ],
  },
  {
    label: "Analytics & Platform",
    items: [
      { label: "App Analytics", route: "/admin/app-analytics", icon: "fa-solid fa-chart-pie" },
      { label: "Error Monitor", route: "/admin/errors", icon: "fa-solid fa-triangle-exclamation" },
      { label: "Feature Flags", route: "/admin/feature-flags", icon: "fa-solid fa-toggle-on" },
      { label: "Notifications", route: "/admin/notifications", icon: "fa-solid fa-bell" },
      { label: "Onboarding Funnel", route: "/admin/onboarding", icon: "fa-solid fa-user-plus" },
    ],
  },
  {
    label: "Revenue",
    items: [
      { label: "Business Monetization", route: "/admin/monetization", icon: "fa-solid fa-dollar-sign" },
      { label: "Creator Monetization", route: "/admin/creator-monetization", icon: "fa-solid fa-hand-holding-dollar" },
      { label: "Business Advertisers", route: "/admin/business-advertisers", icon: "fa-solid fa-building" },
    ],
  },
  {
    label: "User System Pages",
    items: [
      { label: "Account Creation", route: "/admin/account-creation", icon: "fa-solid fa-user-plus" },
    ],
  },
  {
    label: "Build",
    items: [
      { label: "Design System", route: "/admin/design-system", icon: "fa-solid fa-palette" },
    ],
  },
];

export const ADMIN_NAV_ITEMS = ADMIN_NAV_GROUPS.flatMap((g) => g.items);

export type CreatorType = "athlete" | "unverified";

export interface CreatorAccount {
  id: string;
  name: string;
  username: string;
  avatar: string;
  type: CreatorType;
  nation: string;
  joinDate: string;
  joinDateRaw: string;
  accountAge: string;
  totalRevenue: number;
  monthlyRevenue: number;
  revenueChange: number;
  postsCount: number;
  postsLast30d: number;
  avgEngagementRate: number;
  followers: string;
  topPosts: CreatorTopPost[];
  performanceHistory: CreatorPerformancePoint[];
}

export interface CreatorTopPost {
  id: string;
  title: string;
  image?: string;
  views: number;
  likes: number;
  comments: number;
  revenue: number;
  date: string;
}

export interface CreatorPerformancePoint {
  date: string;
  revenue: number;
  views: number;
  posts: number;
  engagement: number;
}

function genPerformance(baseRev: number, months: number): CreatorPerformancePoint[] {
  const pts: CreatorPerformancePoint[] = [];
  const now = new Date(2026, 2, 20);
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setMonth(d.getMonth() - i);
    const noise = 0.7 + Math.random() * 0.6;
    const growth = 1 + (months - i) * 0.04;
    pts.push({
      date: d.toISOString().slice(0, 10),
      revenue: Math.round(baseRev * noise * growth),
      views: Math.round(baseRev * 12 * noise * growth),
      posts: Math.round(5 + Math.random() * 20),
      engagement: parseFloat((4 + Math.random() * 10).toFixed(1)),
    });
  }
  return pts;
}

function genTopPosts(prefix: string, count: number, revBase: number): CreatorTopPost[] {
  const titles = [
    "Game Day Highlights", "Training Day Vlog", "Fan Q&A Session",
    "Pre-Game Ritual", "Celebration Moment", "Behind the Scenes",
    "Reaction to Big Win", "Practice Drills Breakdown", "Meet & Greet Recap",
    "Postgame Thoughts", "My Favorite Plays", "Off-Season Update",
  ];
  return Array.from({ length: count }, (_, i) => ({
    id: `${prefix}-post-${i}`,
    title: titles[i % titles.length],
    views: Math.round(10000 + Math.random() * 90000),
    likes: Math.round(500 + Math.random() * 8000),
    comments: Math.round(50 + Math.random() * 800),
    revenue: Math.round(revBase * (0.3 + Math.random() * 0.7) * 100) / 100,
    date: `${Math.floor(Math.random() * 28) + 1} days ago`,
  }));
}

export const creatorAccounts: CreatorAccount[] = [
  {
    id: "jaccob-slavin", name: "Jaccob Slavin", username: "@jaccobslavin", avatar: "/figmaAssets/image-4.png",
    type: "athlete", nation: "Caniac Nation", joinDate: "Aug 2024", joinDateRaw: "2024-08-15", accountAge: "1y 7m",
    totalRevenue: 34200, monthlyRevenue: 4800, revenueChange: 14,
    postsCount: 312, postsLast30d: 18, avgEngagementRate: 8.4, followers: "5.2M",
    topPosts: genTopPosts("slavin", 8, 680),
    performanceHistory: genPerformance(4200, 18),
  },
  {
    id: "lebron-james", name: "LeBron James", username: "@kingjames", avatar: "https://cdn.nba.com/headshots/nba/latest/1040x760/2544.png",
    type: "athlete", nation: "Laker Nation", joinDate: "Jan 2025", joinDateRaw: "2025-01-10", accountAge: "1y 2m",
    totalRevenue: 128500, monthlyRevenue: 18200, revenueChange: 22,
    postsCount: 189, postsLast30d: 12, avgEngagementRate: 14.2, followers: "12.8M",
    topPosts: genTopPosts("lebron", 8, 2400),
    performanceHistory: genPerformance(16000, 14),
  },
  {
    id: "stephen-curry", name: "Stephen Curry", username: "@stephencurry30", avatar: "https://cdn.nba.com/headshots/nba/latest/1040x760/201939.png",
    type: "athlete", nation: "Warrior Nation", joinDate: "Feb 2025", joinDateRaw: "2025-02-01", accountAge: "1y 1m",
    totalRevenue: 98700, monthlyRevenue: 14300, revenueChange: 18,
    postsCount: 156, postsLast30d: 9, avgEngagementRate: 12.8, followers: "9.4M",
    topPosts: genTopPosts("curry", 8, 1900),
    performanceHistory: genPerformance(13000, 13),
  },
  {
    id: "seth-jarvis", name: "Seth Jarvis", username: "@seabo20", avatar: "https://assets.nhle.com/mugs/nhl/20242025/CAR/8478427.png",
    type: "athlete", nation: "Caniac Nation", joinDate: "Sep 2024", joinDateRaw: "2024-09-20", accountAge: "1y 6m",
    totalRevenue: 21800, monthlyRevenue: 2900, revenueChange: 8,
    postsCount: 245, postsLast30d: 22, avgEngagementRate: 7.6, followers: "2.1M",
    topPosts: genTopPosts("jarvis", 8, 420),
    performanceHistory: genPerformance(2600, 17),
  },
  {
    id: "andrei-svechnikov", name: "Andrei Svechnikov", username: "@svechnikov_37", avatar: "https://assets.nhle.com/mugs/nhl/20242025/CAR/8480830.png",
    type: "athlete", nation: "Caniac Nation", joinDate: "Oct 2024", joinDateRaw: "2024-10-05", accountAge: "1y 5m",
    totalRevenue: 26400, monthlyRevenue: 3400, revenueChange: 11,
    postsCount: 198, postsLast30d: 15, avgEngagementRate: 9.1, followers: "3.4M",
    topPosts: genTopPosts("svech", 8, 510),
    performanceHistory: genPerformance(3100, 16),
  },
  {
    id: "brandon-hayes", name: "Brandon Hayes", username: "@brandonh", avatar: "https://i.pravatar.cc/150?u=brandon",
    type: "unverified", nation: "Caniac Nation", joinDate: "Jan 2024", joinDateRaw: "2024-01-15", accountAge: "2y 2m",
    totalRevenue: 4200, monthlyRevenue: 380, revenueChange: 6,
    postsCount: 342, postsLast30d: 28, avgEngagementRate: 5.2, followers: "4.2K",
    topPosts: genTopPosts("brandon", 8, 52),
    performanceHistory: genPerformance(340, 24),
  },
  {
    id: "sofia-rodriguez", name: "Sofia Rodriguez", username: "@sofiar", avatar: "https://i.pravatar.cc/150?u=sofia",
    type: "unverified", nation: "Caniac Nation", joinDate: "Mar 2024", joinDateRaw: "2024-03-10", accountAge: "2y",
    totalRevenue: 3100, monthlyRevenue: 290, revenueChange: -3,
    postsCount: 287, postsLast30d: 19, avgEngagementRate: 4.8, followers: "6.8K",
    topPosts: genTopPosts("sofia", 8, 42),
    performanceHistory: genPerformance(280, 23),
  },
  {
    id: "travis-sullivan", name: "Travis Sullivan", username: "@traviss", avatar: "https://i.pravatar.cc/150?u=travis",
    type: "unverified", nation: "Wolfpack Football", joinDate: "May 2024", joinDateRaw: "2024-05-20", accountAge: "1y 10m",
    totalRevenue: 5800, monthlyRevenue: 520, revenueChange: 15,
    postsCount: 421, postsLast30d: 34, avgEngagementRate: 6.1, followers: "8.9K",
    topPosts: genTopPosts("travis", 8, 74),
    performanceHistory: genPerformance(460, 21),
  },
  {
    id: "deandre-brooks", name: "DeAndre Brooks", username: "@deandreb", avatar: "https://i.pravatar.cc/150?u=deandre",
    type: "unverified", nation: "Warrior Nation", joinDate: "Feb 2024", joinDateRaw: "2024-02-01", accountAge: "2y 1m",
    totalRevenue: 6400, monthlyRevenue: 610, revenueChange: 21,
    postsCount: 198, postsLast30d: 16, avgEngagementRate: 7.3, followers: "11.2K",
    topPosts: genTopPosts("deandre", 8, 88),
    performanceHistory: genPerformance(520, 24),
  },
  {
    id: "nicole-chen", name: "Nicole Chen", username: "@nicolechen", avatar: "https://i.pravatar.cc/150?u=nicole",
    type: "unverified", nation: "Duke Basketball", joinDate: "Apr 2024", joinDateRaw: "2024-04-15", accountAge: "1y 11m",
    totalRevenue: 2800, monthlyRevenue: 240, revenueChange: -5,
    postsCount: 156, postsLast30d: 11, avgEngagementRate: 4.1, followers: "3.5K",
    topPosts: genTopPosts("nicole", 8, 34),
    performanceHistory: genPerformance(230, 22),
  },
  {
    id: "miguel-vargas", name: "Miguel Vargas", username: "@miguelv", avatar: "https://i.pravatar.cc/150?u=miguel",
    type: "unverified", nation: "Laker Nation", joinDate: "Jun 2024", joinDateRaw: "2024-06-01", accountAge: "1y 9m",
    totalRevenue: 7200, monthlyRevenue: 680, revenueChange: 28,
    postsCount: 89, postsLast30d: 8, avgEngagementRate: 9.4, followers: "14.1K",
    topPosts: genTopPosts("miguel", 8, 96),
    performanceHistory: genPerformance(580, 20),
  },
];

export function getCreatorById(id: string): CreatorAccount | undefined {
  return creatorAccounts.find((c) => c.id === id);
}

export type BusinessCategory = "sports-apparel" | "food-beverage" | "tech" | "fitness" | "automotive" | "financial" | "healthcare" | "travel";

export interface SponsoredPost {
  id: string;
  title: string;
  image?: string;
  nation: string;
  status: "active" | "paused" | "completed" | "scheduled";
  impressions: number;
  clicks: number;
  ctr: number;
  spend: number;
  taggedCreators: string[];
  datePublished: string;
}

export interface BusinessPerformancePoint {
  date: string;
  spend: number;
  impressions: number;
  clicks: number;
  conversions: number;
  roi: number;
}

export type SubEntityType = "location" | "brand" | "franchise" | "division";

export interface SubEntity {
  id: string;
  name: string;
  type: SubEntityType;
  logo: string;
  address?: string;
  region?: string;
  isActive: boolean;
  totalSpend: number;
  monthlyBudget: number;
  spendChange: number;
  totalImpressions: number;
  totalClicks: number;
  avgCtr: number;
  activeCampaigns: number;
  totalPosts: number;
  avgRoi: number;
  sponsoredPosts: SponsoredPost[];
  performanceHistory: BusinessPerformancePoint[];
}

export interface BusinessAdvertiser {
  id: string;
  name: string;
  logo: string;
  category: BusinessCategory;
  contactName: string;
  contactEmail: string;
  nation: string;
  joinDate: string;
  accountAge: string;
  totalSpend: number;
  monthlyBudget: number;
  spendChange: number;
  totalImpressions: number;
  totalClicks: number;
  avgCtr: number;
  activeCampaigns: number;
  totalPosts: number;
  avgRoi: number;
  sponsoredPosts: SponsoredPost[];
  performanceHistory: BusinessPerformancePoint[];
  subEntities: SubEntity[];
}

const CATEGORY_LABELS: Record<BusinessCategory, string> = {
  "sports-apparel": "Sports Apparel",
  "food-beverage": "Food & Beverage",
  "tech": "Technology",
  "fitness": "Fitness",
  "automotive": "Automotive",
  "financial": "Financial",
  "healthcare": "Healthcare",
  "travel": "Travel",
};

export { CATEGORY_LABELS };

function genBizPerformance(baseSpend: number, months: number): BusinessPerformancePoint[] {
  const pts: BusinessPerformancePoint[] = [];
  const now = new Date(2026, 2, 20);
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setMonth(d.getMonth() - i);
    const noise = 0.7 + Math.random() * 0.6;
    const growth = 1 + (months - i) * 0.03;
    const spend = Math.round(baseSpend * noise * growth);
    const impressions = Math.round(spend * (40 + Math.random() * 30));
    const clicks = Math.round(impressions * (0.02 + Math.random() * 0.04));
    pts.push({
      date: d.toISOString().slice(0, 10),
      spend,
      impressions,
      clicks,
      conversions: Math.round(clicks * (0.05 + Math.random() * 0.1)),
      roi: parseFloat((1.5 + Math.random() * 3.5).toFixed(1)),
    });
  }
  return pts;
}

function genSubEntity(
  bizId: string, name: string, type: SubEntityType, region: string, address: string,
  isActive: boolean, spendFactor: number, months: number, nation: string
): SubEntity {
  const baseSpend = Math.round(3000 * spendFactor);
  const perf = genBizPerformance(baseSpend, months);
  const totalSpend = perf.reduce((s, p) => s + p.spend, 0);
  const totalImpressions = perf.reduce((s, p) => s + p.impressions, 0);
  const totalClicks = perf.reduce((s, p) => s + p.clicks, 0);
  const id = `${bizId}--${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-+$/, "")}`;
  const posts = genSponsoredPosts(id, name, nation, 3 + Math.floor(Math.random() * 4), Math.round(baseSpend * 0.4));
  return {
    id,
    name,
    type,
    logo: `https://i.pravatar.cc/150?u=${id}`,
    address,
    region,
    isActive,
    totalSpend,
    monthlyBudget: Math.round(baseSpend * 1.1),
    spendChange: Math.round(-5 + Math.random() * 30),
    totalImpressions,
    totalClicks,
    avgCtr: totalImpressions > 0 ? parseFloat(((totalClicks / totalImpressions) * 100).toFixed(1)) : 0,
    activeCampaigns: isActive ? 1 + Math.floor(Math.random() * 3) : 0,
    totalPosts: posts.length,
    avgRoi: parseFloat((1.5 + Math.random() * 3.5).toFixed(1)),
    sponsoredPosts: posts,
    performanceHistory: perf,
  };
}

function genSponsoredPosts(bizId: string, bizName: string, nation: string, count: number, spendBase: number): SponsoredPost[] {
  const titles = [
    `${bizName} Game Day Special`, `${bizName} Fan Exclusive Offer`, `${bizName} Season Kickoff`,
    `${bizName} Championship Sale`, `${bizName} VIP Access Promo`, `${bizName} Halftime Deal`,
    `${bizName} All-Star Weekend`, `${bizName} Draft Day Special`, `${bizName} Playoff Push`,
    `${bizName} Holiday Bundle`, `${bizName} Spring Collection`, `${bizName} Summer Series`,
  ];
  const statuses: SponsoredPost["status"][] = ["active", "active", "completed", "paused", "scheduled", "active", "completed", "completed"];
  const creatorPool = creatorAccounts.filter(c => c.nation === nation || Math.random() > 0.6).map(c => c.id);
  return Array.from({ length: count }, (_, i) => {
    const impressions = Math.round(15000 + Math.random() * 120000);
    const clicks = Math.round(impressions * (0.02 + Math.random() * 0.04));
    const tagCount = Math.min(1 + Math.floor(Math.random() * 3), creatorPool.length);
    const shuffled = [...creatorPool].sort(() => Math.random() - 0.5);
    return {
      id: `${bizId}-post-${i}`,
      title: titles[i % titles.length],
      nation,
      status: statuses[i % statuses.length],
      impressions,
      clicks,
      ctr: parseFloat(((clicks / impressions) * 100).toFixed(1)),
      spend: Math.round(spendBase * (0.3 + Math.random() * 0.7)),
      taggedCreators: shuffled.slice(0, tagCount),
      datePublished: `${Math.floor(Math.random() * 60) + 1} days ago`,
    };
  });
}

export const businessAdvertisers: BusinessAdvertiser[] = [
  {
    id: "carolina-ale-house", name: "Carolina Ale House", logo: "https://i.pravatar.cc/150?u=carolinaale",
    category: "food-beverage", contactName: "Mike Patterson", contactEmail: "mike@carolinaale.com",
    nation: "Caniac Nation", joinDate: "Jun 2024", accountAge: "1y 9m",
    totalSpend: 87600, monthlyBudget: 8500, spendChange: 18,
    totalImpressions: 4200000, totalClicks: 126000, avgCtr: 3.0, activeCampaigns: 4, totalPosts: 24, avgRoi: 3.2,
    sponsoredPosts: genSponsoredPosts("carolina-ale-house", "Carolina Ale House", "Caniac Nation", 8, 3200),
    performanceHistory: genBizPerformance(7800, 18),
    subEntities: [
      genSubEntity("carolina-ale-house", "Raleigh Downtown", "location", "Triangle", "500 Glenwood Ave, Raleigh NC", true, 2.8, 18, "Caniac Nation"),
      genSubEntity("carolina-ale-house", "Cary Location", "location", "Triangle", "200 Crossroads Blvd, Cary NC", true, 1.8, 16, "Caniac Nation"),
      genSubEntity("carolina-ale-house", "Durham Bulls District", "location", "Triangle", "350 Blackwell St, Durham NC", true, 1.4, 12, "Caniac Nation"),
    ],
  },
  {
    id: "nike-durham", name: "Nike Durham", logo: "https://i.pravatar.cc/150?u=nikedurham",
    category: "sports-apparel", contactName: "Sarah Lin", contactEmail: "sarah@nike.com",
    nation: "Duke Basketball", joinDate: "Jan 2025", accountAge: "1y 2m",
    totalSpend: 245000, monthlyBudget: 22000, spendChange: 32,
    totalImpressions: 12800000, totalClicks: 512000, avgCtr: 4.0, activeCampaigns: 6, totalPosts: 38, avgRoi: 4.1,
    sponsoredPosts: genSponsoredPosts("nike-durham", "Nike Durham", "Duke Basketball", 10, 8200),
    performanceHistory: genBizPerformance(20000, 14),
    subEntities: [
      genSubEntity("nike-durham", "Nike Factory Store Durham", "location", "Durham", "6910 Fayetteville Rd, Durham NC", true, 4.2, 14, "Duke Basketball"),
      genSubEntity("nike-durham", "Nike Campus Store", "location", "Duke Campus", "114 S Buchanan Blvd, Durham NC", true, 3.6, 14, "Duke Basketball"),
      genSubEntity("nike-durham", "Nike Running", "brand", "Online", "nike.com/running", true, 2.8, 10, "Duke Basketball"),
      genSubEntity("nike-durham", "Jordan Brand", "brand", "Online", "nike.com/jordan", true, 5.0, 12, "Duke Basketball"),
    ],
  },
  {
    id: "in-n-out-la", name: "In-N-Out Burger LA", logo: "https://i.pravatar.cc/150?u=innout",
    category: "food-beverage", contactName: "Carlos Vega", contactEmail: "carlos@innout.com",
    nation: "Laker Nation", joinDate: "Mar 2025", accountAge: "1y",
    totalSpend: 156000, monthlyBudget: 14000, spendChange: 26,
    totalImpressions: 8400000, totalClicks: 294000, avgCtr: 3.5, activeCampaigns: 5, totalPosts: 30, avgRoi: 3.8,
    sponsoredPosts: genSponsoredPosts("in-n-out-la", "In-N-Out Burger", "Laker Nation", 9, 5800),
    performanceHistory: genBizPerformance(12800, 12),
    subEntities: [
      genSubEntity("in-n-out-la", "Hollywood Blvd", "location", "Hollywood", "7009 Sunset Blvd, LA CA", true, 3.2, 12, "Laker Nation"),
      genSubEntity("in-n-out-la", "Westwood Village", "location", "Westside", "922 Gayley Ave, LA CA", true, 2.4, 12, "Laker Nation"),
      genSubEntity("in-n-out-la", "LAX Airport", "location", "Airport", "9149 S Sepulveda Blvd, LA CA", true, 2.0, 10, "Laker Nation"),
      genSubEntity("in-n-out-la", "Inglewood (Arena)", "location", "Inglewood", "3401 W Century Blvd, Inglewood CA", true, 3.8, 11, "Laker Nation"),
    ],
  },
  {
    id: "under-armour-vt", name: "Under Armour VT", logo: "https://i.pravatar.cc/150?u=uavt",
    category: "sports-apparel", contactName: "James Turner", contactEmail: "james@underarmour.com",
    nation: "Virginia Tech", joinDate: "Aug 2024", accountAge: "1y 7m",
    totalSpend: 134000, monthlyBudget: 11500, spendChange: 14,
    totalImpressions: 6900000, totalClicks: 241500, avgCtr: 3.5, activeCampaigns: 3, totalPosts: 22, avgRoi: 2.9,
    sponsoredPosts: genSponsoredPosts("under-armour-vt", "Under Armour", "Virginia Tech", 7, 6400),
    performanceHistory: genBizPerformance(10200, 16),
    subEntities: [
      genSubEntity("under-armour-vt", "UA Blacksburg Outlet", "location", "Blacksburg", "125 N Main St, Blacksburg VA", true, 3.0, 16, "Virginia Tech"),
      genSubEntity("under-armour-vt", "UA Campus Collection", "brand", "Online", "underarmour.com/vatech", true, 2.4, 14, "Virginia Tech"),
      genSubEntity("under-armour-vt", "UA Performance Lab", "division", "Blacksburg", "VT Athletics Center, Blacksburg VA", false, 1.2, 8, "Virginia Tech"),
    ],
  },
  {
    id: "fitlife-gym", name: "FitLife Gym", logo: "https://i.pravatar.cc/150?u=fitlife",
    category: "fitness", contactName: "Amy Brooks", contactEmail: "amy@fitlifegym.com",
    nation: "Warrior Nation", joinDate: "Nov 2024", accountAge: "1y 4m",
    totalSpend: 42800, monthlyBudget: 3800, spendChange: 9,
    totalImpressions: 2100000, totalClicks: 73500, avgCtr: 3.5, activeCampaigns: 2, totalPosts: 14, avgRoi: 2.4,
    sponsoredPosts: genSponsoredPosts("fitlife-gym", "FitLife Gym", "Warrior Nation", 6, 2100),
    performanceHistory: genBizPerformance(3400, 15),
    subEntities: [
      genSubEntity("fitlife-gym", "FitLife SF Downtown", "location", "San Francisco", "450 Market St, SF CA", true, 1.6, 15, "Warrior Nation"),
      genSubEntity("fitlife-gym", "FitLife Oakland", "location", "East Bay", "310 Broadway, Oakland CA", true, 1.2, 12, "Warrior Nation"),
    ],
  },
  {
    id: "flames-auto", name: "Flames Auto Group", logo: "https://i.pravatar.cc/150?u=flamesauto",
    category: "automotive", contactName: "Derek Olsen", contactEmail: "derek@flamesauto.com",
    nation: "Calgary Flames", joinDate: "Apr 2024", accountAge: "1y 11m",
    totalSpend: 98400, monthlyBudget: 7200, spendChange: -4,
    totalImpressions: 3600000, totalClicks: 108000, avgCtr: 3.0, activeCampaigns: 2, totalPosts: 18, avgRoi: 2.1,
    sponsoredPosts: genSponsoredPosts("flames-auto", "Flames Auto", "Calgary Flames", 6, 4800),
    performanceHistory: genBizPerformance(6800, 20),
    subEntities: [
      genSubEntity("flames-auto", "Flames Auto Downtown", "location", "Downtown Calgary", "130 9 Ave SE, Calgary AB", true, 2.6, 20, "Calgary Flames"),
      genSubEntity("flames-auto", "Flames Auto South Trail", "location", "South Calgary", "4545 Macleod Tr S, Calgary AB", true, 2.0, 18, "Calgary Flames"),
      genSubEntity("flames-auto", "Flames Luxury Imports", "brand", "NW Calgary", "2540 Kensington Rd NW, Calgary AB", false, 1.4, 10, "Calgary Flames"),
    ],
  },
  {
    id: "clemson-credit", name: "Clemson Credit Union", logo: "https://i.pravatar.cc/150?u=clemsoncredit",
    category: "financial", contactName: "Patricia Wells", contactEmail: "patricia@clemsoncredit.com",
    nation: "Clemson", joinDate: "Jul 2024", accountAge: "1y 8m",
    totalSpend: 56200, monthlyBudget: 4200, spendChange: 12,
    totalImpressions: 2800000, totalClicks: 84000, avgCtr: 3.0, activeCampaigns: 2, totalPosts: 12, avgRoi: 2.7,
    sponsoredPosts: genSponsoredPosts("clemson-credit", "Clemson Credit Union", "Clemson", 5, 3400),
    performanceHistory: genBizPerformance(3800, 17),
    subEntities: [
      genSubEntity("clemson-credit", "Clemson Main Branch", "location", "Clemson", "100 Tiger Blvd, Clemson SC", true, 1.8, 17, "Clemson"),
      genSubEntity("clemson-credit", "Anderson Branch", "location", "Anderson", "2801 N Main St, Anderson SC", true, 1.0, 14, "Clemson"),
      genSubEntity("clemson-credit", "Student Services", "division", "Campus", "Clemson University, Clemson SC", true, 0.8, 12, "Clemson"),
    ],
  },
  {
    id: "tar-heel-travel", name: "Tar Heel Travel Co", logo: "https://i.pravatar.cc/150?u=tarheeltravel",
    category: "travel", contactName: "Rachel Kim", contactEmail: "rachel@tarheeltravel.com",
    nation: "UNC Tar Heels", joinDate: "Sep 2024", accountAge: "1y 6m",
    totalSpend: 38400, monthlyBudget: 3100, spendChange: 22,
    totalImpressions: 1900000, totalClicks: 57000, avgCtr: 3.0, activeCampaigns: 2, totalPosts: 10, avgRoi: 3.5,
    sponsoredPosts: genSponsoredPosts("tar-heel-travel", "Tar Heel Travel", "UNC Tar Heels", 5, 2400),
    performanceHistory: genBizPerformance(2800, 16),
    subEntities: [
      genSubEntity("tar-heel-travel", "Chapel Hill Office", "location", "Chapel Hill", "201 E Franklin St, Chapel Hill NC", true, 1.4, 16, "UNC Tar Heels"),
      genSubEntity("tar-heel-travel", "Raleigh Office", "location", "Raleigh", "110 Fayetteville St, Raleigh NC", true, 1.0, 12, "UNC Tar Heels"),
    ],
  },
  {
    id: "wolfpack-wellness", name: "Wolfpack Wellness", logo: "https://i.pravatar.cc/150?u=wolfpackwell",
    category: "healthcare", contactName: "David Park", contactEmail: "david@wolfpackwell.com",
    nation: "Wolfpack Football", joinDate: "Oct 2024", accountAge: "1y 5m",
    totalSpend: 28600, monthlyBudget: 2400, spendChange: 7,
    totalImpressions: 1200000, totalClicks: 36000, avgCtr: 3.0, activeCampaigns: 1, totalPosts: 8, avgRoi: 2.2,
    sponsoredPosts: genSponsoredPosts("wolfpack-wellness", "Wolfpack Wellness", "Wolfpack Football", 4, 1800),
    performanceHistory: genBizPerformance(2200, 14),
    subEntities: [
      genSubEntity("wolfpack-wellness", "Hillsborough St Clinic", "location", "Raleigh", "2600 Hillsborough St, Raleigh NC", true, 1.2, 14, "Wolfpack Football"),
      genSubEntity("wolfpack-wellness", "Wolfpack Supplements", "brand", "Online", "wolfpackwellness.com/supplements", true, 0.8, 10, "Wolfpack Football"),
    ],
  },
  {
    id: "bay-area-tech", name: "Bay Area Tech Hub", logo: "https://i.pravatar.cc/150?u=bayareatech",
    category: "tech", contactName: "Kevin Zhao", contactEmail: "kevin@bayareatech.com",
    nation: "Warrior Nation", joinDate: "Dec 2024", accountAge: "1y 3m",
    totalSpend: 182000, monthlyBudget: 16000, spendChange: 38,
    totalImpressions: 9200000, totalClicks: 368000, avgCtr: 4.0, activeCampaigns: 5, totalPosts: 28, avgRoi: 4.6,
    sponsoredPosts: genSponsoredPosts("bay-area-tech", "Bay Area Tech Hub", "Warrior Nation", 8, 7200),
    performanceHistory: genBizPerformance(14400, 13),
    subEntities: [
      genSubEntity("bay-area-tech", "BATH SF Campus", "location", "San Francisco", "1 Market St, SF CA", true, 4.8, 13, "Warrior Nation"),
      genSubEntity("bay-area-tech", "BATH Palo Alto", "location", "Peninsula", "200 University Ave, Palo Alto CA", true, 3.2, 13, "Warrior Nation"),
      genSubEntity("bay-area-tech", "BATH Cloud Division", "division", "Remote", "cloud.bayareatech.com", true, 3.0, 11, "Warrior Nation"),
      genSubEntity("bay-area-tech", "BATH AI Labs", "brand", "Research", "ai.bayareatech.com", false, 1.6, 8, "Warrior Nation"),
    ],
  },
];

export function getBusinessById(id: string): BusinessAdvertiser | undefined {
  return businessAdvertisers.find((b) => b.id === id);
}

export function getSubEntityById(bizId: string, entityId: string): SubEntity | undefined {
  const biz = getBusinessById(bizId);
  return biz?.subEntities.find((e) => e.id === entityId);
}

export const SUB_ENTITY_TYPE_LABELS: Record<SubEntityType, string> = {
  location: "Location",
  brand: "Brand",
  franchise: "Franchise",
  division: "Division",
};
