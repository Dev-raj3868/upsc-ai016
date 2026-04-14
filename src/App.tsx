import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/useAuth";
import ProtectedRoute from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Onboarding from "./pages/Onboarding";
import DashboardLayout from "./pages/DashboardLayout";
import DashboardHome from "./pages/dashboard/DashboardHome";
import AnswerEvaluator from "./pages/dashboard/AnswerEvaluator";
import StudyPlanner from "./pages/dashboard/StudyPlanner";
import CurrentAffairs from "./pages/dashboard/CurrentAffairs";
import MockTests from "./pages/dashboard/MockTests";
import DoubtSolver from "./pages/dashboard/DoubtSolver";
import ProgressTracker from "./pages/dashboard/ProgressTracker";
import Leaderboard from "./pages/dashboard/Leaderboard";
import WeeklyReport from "./pages/dashboard/WeeklyReport";
import Settings from "./pages/dashboard/Settings";
import InterviewPrep from "./pages/dashboard/InterviewPrep";
import SmartStudy from "./pages/dashboard/SmartStudy";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
              <Route index element={<DashboardHome />} />
              <Route path="evaluator" element={<AnswerEvaluator />} />
              <Route path="planner" element={<StudyPlanner />} />
              <Route path="current-affairs" element={<CurrentAffairs />} />
              <Route path="mock-tests" element={<MockTests />} />
              <Route path="doubts" element={<DoubtSolver />} />
              <Route path="progress" element={<ProgressTracker />} />
              <Route path="leaderboard" element={<Leaderboard />} />
              <Route path="weekly-report" element={<WeeklyReport />} />
              <Route path="interview-prep" element={<InterviewPrep />} />
              <Route path="smart-study" element={<SmartStudy />} />
              <Route path="settings" element={<Settings />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
