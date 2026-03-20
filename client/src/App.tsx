import { lazy, Suspense, Component, type ReactNode } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/store/ThemeProvider";
import { LanguageProvider } from "@/store/LanguageProvider";
import { UserProvider } from "@/store/userStore";

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-white dark:bg-neutral-950 gap-4">
          <p className="text-neutral-600 dark:text-neutral-400 text-sm">Something went wrong loading this page.</p>
          <button
            className="px-4 py-2 rounded-full bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors"
            onClick={() => { this.setState({ hasError: false }); window.location.reload(); }}
          >
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const Home         = lazy(() => import("@/pages/Home").then(m => ({ default: m.Home })));
const Play         = lazy(() => import("@/pages/Play").then(m => ({ default: m.Play })));
const Games        = lazy(() => import("@/pages/Games").then(m => ({ default: m.Games })));
const GameDetails  = lazy(() => import("@/pages/GameDetails").then(m => ({ default: m.GameDetails })));
const Nations      = lazy(() => import("@/pages/Nations").then(m => ({ default: m.Nations })));
const PostDetails  = lazy(() => import("@/pages/PostDetails").then(m => ({ default: m.PostDetails })));
const UserProfile  = lazy(() => import("@/pages/UserProfile").then(m => ({ default: m.UserProfile })));
const NationDetail = lazy(() => import("@/pages/NationDetail").then(m => ({ default: m.NationDetail })));
const Messages     = lazy(() => import("@/pages/Messages").then(m => ({ default: m.Messages })));
const ChatThreadPage = lazy(() => import("@/pages/ChatThreadPage").then(m => ({ default: m.ChatThreadPage })));
const Settings     = lazy(() => import("@/pages/Settings").then(m => ({ default: m.Settings })));
const Notifications = lazy(() => import("@/pages/Notifications").then(m => ({ default: m.Notifications })));
const Search       = lazy(() => import("@/pages/Search").then(m => ({ default: m.Search })));
const NotFound     = lazy(() => import("@/pages/not-found"));
const PreviewSeed  = lazy(() => import("@/pages/PreviewSeed").then(m => ({ default: m.PreviewSeed })));
const AdminDashboard     = lazy(() => import("@/pages/admin/AdminDashboard").then(m => ({ default: m.AdminDashboard })));
const ContentModeration  = lazy(() => import("@/pages/admin/ContentModeration").then(m => ({ default: m.ContentModeration })));
const PostAnalytics      = lazy(() => import("@/pages/admin/PostAnalytics").then(m => ({ default: m.PostAnalytics })));
const UserManagement     = lazy(() => import("@/pages/admin/UserManagement").then(m => ({ default: m.UserManagement })));
const NationAdmin        = lazy(() => import("@/pages/admin/NationAdmin").then(m => ({ default: m.NationAdmin })));
const LeaderboardMgmt    = lazy(() => import("@/pages/admin/LeaderboardManagement").then(m => ({ default: m.LeaderboardManagement })));
const GamesSchedule      = lazy(() => import("@/pages/admin/GamesSchedule").then(m => ({ default: m.GamesSchedule })));
const LiveGameMonitor    = lazy(() => import("@/pages/admin/LiveGameMonitor").then(m => ({ default: m.LiveGameMonitor })));
const AppAnalyticsPage   = lazy(() => import("@/pages/admin/AppAnalytics").then(m => ({ default: m.AppAnalytics })));
const ErrorMonitor       = lazy(() => import("@/pages/admin/ErrorMonitor").then(m => ({ default: m.ErrorMonitor })));
const FeatureFlagsPage   = lazy(() => import("@/pages/admin/FeatureFlags").then(m => ({ default: m.FeatureFlags })));
const NotificationMgr    = lazy(() => import("@/pages/admin/NotificationManager").then(m => ({ default: m.NotificationManager })));
const OnboardingFunnel   = lazy(() => import("@/pages/admin/OnboardingFunnel").then(m => ({ default: m.OnboardingFunnel })));
const MonetizationPage   = lazy(() => import("@/pages/admin/Monetization").then(m => ({ default: m.Monetization })));
const CreatorMonetization = lazy(() => import("@/pages/admin/CreatorMonetization").then(m => ({ default: m.CreatorMonetization })));
const CreatorDetail      = lazy(() => import("@/pages/admin/CreatorDetail").then(m => ({ default: m.CreatorDetail })));
const BusinessAdvertisers = lazy(() => import("@/pages/admin/BusinessAdvertisers").then(m => ({ default: m.BusinessAdvertisers })));
const BusinessDetail     = lazy(() => import("@/pages/admin/BusinessDetail").then(m => ({ default: m.BusinessDetail })));
const AccountCreation    = lazy(() => import("@/pages/admin/AccountCreation").then(m => ({ default: m.AccountCreation })));
const DesignSystem       = lazy(() => import("@/pages/admin/DesignSystem").then(m => ({ default: m.DesignSystem })));
const LoginPage          = lazy(() => import("@/pages/Login").then(m => ({ default: m.Login })));
const OnboardingPage     = lazy(() => import("@/pages/Onboarding").then(m => ({ default: m.Onboarding })));
const ForgotPasswordPage = lazy(() => import("@/pages/ForgotPassword").then(m => ({ default: m.ForgotPassword })));

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white dark:bg-neutral-950">
      <div className="w-8 h-8 rounded-full border-2 border-red-600 border-t-transparent animate-spin" />
    </div>
  );
}

function Router() {
  return (
    <ErrorBoundary>
    <Suspense fallback={<PageLoader />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/play" component={Play} />
        <Route path="/games" component={Games} />
        <Route path="/games/:id" component={GameDetails} />
        <Route path="/nations" component={Nations} />
        <Route path="/messages" component={Messages} />
        <Route path="/messages/:id" component={ChatThreadPage} />
        <Route path="/post/:id" component={PostDetails} />
        <Route path="/profile/:id" component={UserProfile} />
        <Route path="/nation/:id" component={NationDetail} />
        <Route path="/settings" component={Settings} />
        <Route path="/notifications" component={Notifications} />
        <Route path="/search" component={Search} />
        {/* DEV-ONLY: temporary seed content review page — remove before production */}
        <Route path="/preview-seed" component={PreviewSeed} />
        <Route path="/admin" component={AdminDashboard} />
        <Route path="/admin/moderation" component={ContentModeration} />
        <Route path="/admin/post-analytics" component={PostAnalytics} />
        <Route path="/admin/users" component={UserManagement} />
        <Route path="/admin/nations" component={NationAdmin} />
        <Route path="/admin/leaderboards" component={LeaderboardMgmt} />
        <Route path="/admin/games" component={GamesSchedule} />
        <Route path="/admin/live-games" component={LiveGameMonitor} />
        <Route path="/admin/app-analytics" component={AppAnalyticsPage} />
        <Route path="/admin/errors" component={ErrorMonitor} />
        <Route path="/admin/feature-flags" component={FeatureFlagsPage} />
        <Route path="/admin/notifications" component={NotificationMgr} />
        <Route path="/admin/onboarding" component={OnboardingFunnel} />
        <Route path="/admin/monetization" component={MonetizationPage} />
        <Route path="/admin/creator-monetization/:id" component={CreatorDetail} />
        <Route path="/admin/creator-monetization" component={CreatorMonetization} />
        <Route path="/admin/business-advertisers/:id" component={BusinessDetail} />
        <Route path="/admin/business-advertisers" component={BusinessAdvertisers} />
        <Route path="/admin/account-creation" component={AccountCreation} />
        <Route path="/admin/design-system" component={DesignSystem} />
        <Route path="/login" component={LoginPage} />
        <Route path="/forgot-password" component={ForgotPasswordPage} />
        <Route path="/onboarding" component={OnboardingPage} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
    </ErrorBoundary>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <UserProvider>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </QueryClientProvider>
        </UserProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
