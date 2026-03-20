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
