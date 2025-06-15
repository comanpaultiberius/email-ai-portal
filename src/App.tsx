
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ResetPassword from "./pages/ResetPassword";
import Billing from "./pages/Billing";
import Usage from "./pages/Usage";
import RateLimit from "./pages/RateLimit";
import Emails from "./pages/Emails";
import EmailDetail from "./pages/EmailDetail";
import { AppSidebar } from "@/components/AppSidebar";
import { Topbar } from "@/components/Topbar";
import { SidebarProvider } from "@/components/ui/sidebar";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <SidebarProvider>
        <BrowserRouter>
          <div className="min-h-screen flex w-full bg-muted">
            <AppSidebar />
            <div className="flex-1 flex flex-col w-full h-full">
              <Topbar />
              <main className="flex-1 w-full max-w-none py-8 px-10 bg-background">
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/reset" element={<ResetPassword />} />
                  <Route path="/billing" element={<Billing />} />
                  <Route path="/usage" element={<Usage />} />
                  <Route path="/rate-limit" element={<RateLimit />} />
                  <Route path="/emails" element={<Emails />} />
                  <Route path="/emails/:id" element={<EmailDetail />} />
                  {/* Catch-all */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
            </div>
          </div>
        </BrowserRouter>
      </SidebarProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
