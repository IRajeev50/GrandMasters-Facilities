import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import VisionPage from "@/pages/about/VisionPage";
import MissionPage from "@/pages/about/MissionPage";
import KeyDifferentiatorsPage from "@/pages/about/KeyDifferentiatorsPage";
import BranchesPage from "@/pages/BranchesPage";
import CertificationsPage from "@/pages/CertificationsPage";
import ClientelePage from "@/pages/ClientelePage";
import ScrollToHash from "@/components/ScrollToHash";
import RevealMount from "@/components/RevealMount";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToHash />
        <RevealMount />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about/vision" element={<VisionPage />} />
          <Route path="/about/mission" element={<MissionPage />} />
          <Route path="/about/key-differentiators" element={<KeyDifferentiatorsPage />} />
          <Route path="/branches" element={<BranchesPage />} />
          <Route path="/certifications" element={<CertificationsPage />} />
          <Route path="/clientele" element={<ClientelePage />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
