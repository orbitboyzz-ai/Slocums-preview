import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import { DemoBanner } from "./components/DemoBanner";
import Bowling from "./pages/Bowling";
import Leagues from "./pages/Leagues";
import Parties from "./pages/Parties";
import Food from "./pages/Food";
import Contact from "./pages/Contact";
import Reviews from "./pages/Reviews";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/bowling" component={Bowling} />
      <Route path="/leagues" component={Leagues} />
      <Route path="/parties" component={Parties} />
      <Route path="/food" component={Food} />
      <Route path="/contact" component={Contact} />
      <Route path="/reviews" component={Reviews} />
      <Route path="/404" component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <DemoBanner />
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
