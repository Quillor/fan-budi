import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { ThemeProvider } from "@/store/ThemeProvider";
import { LanguageProvider } from "@/store/LanguageProvider";

import { Home } from "@/pages/Home";
import { Play } from "@/pages/Play";
import { Games } from "@/pages/Games";
import { GameDetails } from "@/pages/GameDetails";
import { Nations } from "@/pages/Nations";
import { PostDetails } from "@/pages/PostDetails";
import { UserProfile } from "@/pages/UserProfile";
import { NationDetail } from "@/pages/NationDetail";
import { Messages } from "@/pages/Messages";
import { ChatThreadPage } from "@/pages/ChatThreadPage";
import { Settings } from "@/pages/Settings";
import { Notifications } from "@/pages/Notifications";
import { Search } from "@/pages/Search";

function Router() {
  return (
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
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </QueryClientProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
