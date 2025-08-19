
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Landing from "./pages/Landing";
import Navigation from "./pages/Navigation";
import FoundationCurrentState from "./pages/FoundationCurrentState";
import SolutionTwoFold from "./pages/SolutionTwoFold";
import ChallengeStrategicQuestion from "./pages/ChallengeStrategicQuestion";
import ValidationCallToAction from "./pages/ValidationCallToAction";
import ValuationImpact from "./pages/ValuationImpact";
import ExecutiveSummary from "./pages/ExecutiveSummary";
import Slide from "./pages/Slide";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const AppContent = () => {
  const location = useLocation();
  const isLandingPage = location.pathname === "/";

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/presentation" element={<Navigation />} />
          <Route path="/executive-summary" element={<ExecutiveSummary />} />
          <Route path="/foundation-current-state" element={<FoundationCurrentState />} />
          <Route path="/solution-two-fold" element={<SolutionTwoFold />} />
          <Route path="/challenge-strategic-question" element={<ChallengeStrategicQuestion />} />
          <Route path="/validation-call-to-action" element={<ValidationCallToAction />} />
          <Route path="/valuation-impact" element={<ValuationImpact />} />
          <Route path="/slide/:slideNumber" element={<Slide />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isLandingPage && <Footer />}
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
