import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Landing from "@/pages/Landing";
import StudentDashboard from "@/pages/Student/StudentDashboard";
import InstructorDashboard from "@/pages/Instructor/InstructorDashboard";
import AdminDashboard from "@/pages/Admin/AdminDashboard";
import Classes from "@/pages/Classes";
import About from "@/pages/About";
import NotFound from "@/pages/NotFound";
import Login from "./pages/Login";
import ProtectedRoute from "@/components/ProtectedRoute";
import Signup from "./pages/Signup";
import Users from "./pages/Admin/Users";
import Memberships from "./pages/Admin/Memberships";
import Payments from "./pages/Admin/Payments";
import Reports from "./pages/Admin/Reports";
import Attendance from "./pages/Instructor/Attendance";
import StudentFeedback from "./pages/Student/StudentFeedback";
import InstructorFeedback from "./pages/Instructor/InstructorFeedback";
import StudentSchedule from "./pages/Student/StudentSchedule";
import InstructorSchedule from "./pages/Instructor/InstructorSchedule";
import Bookings from "./pages/Student/Bookings";
import YogaPlan from "./pages/Student/YogaPlan";
import Layout from "./components/Layout";
import { SubscriptionProvider } from "./contexts/SubscriptionContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <SubscriptionProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              <Route path="/classes" element={<Classes />} />
              <Route path="/about" element={<About />} />

              <Route
                path="/student"
                element={
                  <ProtectedRoute allowedRoles={["student"]}>
                    <Layout />
                  </ProtectedRoute>
                }
              >
                <Route index path="dashboard" element={<StudentDashboard />} />
                {/* <Route path="dashboard" element={<StudentDashboard />} /> */}
                <Route path="bookings" element={<Bookings />} />
                <Route path="feedback" element={<StudentFeedback />} />
                <Route path="schedule" element={<StudentSchedule />} />
                <Route path="yogaplan" element={<YogaPlan />} />
              </Route>

              <Route
                path="/instructor"
                element={
                  <ProtectedRoute allowedRoles={["instructor"]}>
                    <Layout />
                  </ProtectedRoute>
                }
              >
                <Route index path="dashboard" element={<InstructorDashboard />} />
                {/* <Route path="dashboard" element={<InstructorDashboard />} /> */}
                <Route path="attendance" element={<Attendance />} />
                <Route path="feedback" element={<InstructorFeedback />} />
                <Route path="schedule" element={<InstructorSchedule />} />
              </Route>

              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <Layout />
                  </ProtectedRoute>
                }
              >
                <Route index path="dashboard" element={<AdminDashboard />} />
                {/* <Route path="dashboard" element={<AdminDashboard />} /> */}
                <Route path="users" element={<Users />} />
                <Route path="memberships" element={<Memberships />} />
                <Route path="payments" element={<Payments />} />
                <Route path="reports" element={<Reports />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </SubscriptionProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
