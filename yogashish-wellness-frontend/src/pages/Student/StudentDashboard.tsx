/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Calendar, BookOpen, FileText } from "lucide-react";
import { getNextClassDate } from "@/utils/getNextClassDate";

interface NextClass {
  _id: string;
  className: string[];
  classes: string[];
  day: string;
  instructorId: string;
  instructorName: string[];
  location: string;
  status: string;
  studentId: string;
  time: string;
  __v: number;
}

interface YogaPlan {
  planName: string;
  status: string;
  remainingClasses: number | string;
}

interface Progress {
  streak: number;
  classesThisWeek: number;
  levelUp: string;
}

const BACKEND_URL = "http://localhost:5000";

const StudentDashboard = () => {
  const [upcomingClasses, setUpcomingClasses] = useState(0);
  const [activeBookings, setActiveBookings] = useState(0);
  const [completedClasses, setCompletedClasses] = useState(0);
  const [yogaPlan, setYogaPlan] = useState<YogaPlan>({
    planName: "",
    status: "",
    remainingClasses: 0,
  });
  const [nextClass, setNextClass] = useState<NextClass | null>(null);
  const [upcomingClass, setUpcomingClass] = useState<NextClass | null>(null);
  const [progress, setProgress] = useState<Progress | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const studentId = JSON.parse(localStorage.getItem("user") || "{}").id;

  useEffect(() => {
    if (!studentId) {
      setError("Student ID is missing. Please log in.");
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      try {
        // Helper function to fetch and parse JSON safely
        const fetchJson = async (endpoint: string) => {
          const res = await fetch(
            `${BACKEND_URL}/api/student/${studentId}/${endpoint}`,
          );
          if (!res.ok) return null;
          return await res.json();
        };

        const upcomingData = await fetchJson("upcoming-classes");
        const activeData = await fetchJson("active-bookings");
        const completedData = await fetchJson("completed-classes");
        const planData = await fetchJson("yoga-plan");
        const nextClassData = await fetchJson("next-class");
        const progressData = await fetchJson("progress");

        setUpcomingClasses(upcomingData?.count || 0);
        setUpcomingClass(upcomingData?.nextClass || null);
        setActiveBookings(activeData?.count || 0);
        setCompletedClasses(completedData?.count || 0);
        setYogaPlan(
          planData || { planName: "", status: "", remainingClasses: 0 },
        );
        setNextClass(nextClassData || null);
        setProgress(progressData || null);
      } catch (err: any) {
        console.error("Error fetching dashboard data:", err);
        setError(err.message || "Failed to fetch dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [studentId]);

  if (loading) return <p className="text-center mt-10">Loading dashboard...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="min-h-screen bg-background">
      <div className="space-y-6">
        {/* Dashboard header */}
        <div>
          <h2 className="text-3xl font-bold text-foreground">User Dashboard</h2>
          <p className="text-muted-foreground">
            Welcome back to your yoga journey
          </p>
        </div>

        {/* Summary cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Upcoming Classes
              </CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{upcomingClasses}</div>
              <p className="text-xs text-muted-foreground">This week</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Bookings
              </CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeBookings}</div>
              <p className="text-xs text-muted-foreground">Sessions booked</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Yoga Plan</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {yogaPlan.planName || "N/A"}
              </div>
              <p className="text-xs text-muted-foreground">
                {yogaPlan.status || "-"}
              </p>
              <p className="text-xs text-muted-foreground">
                {yogaPlan.status === "expired"
                  ? "Now you can't book any classes"
                  : yogaPlan.remainingClasses === "unlimited"
                    ? "You can book unlimited classes"
                    : Number(yogaPlan.remainingClasses) > 0
                      ? `You can book ${yogaPlan.remainingClasses} class${
                          Number(yogaPlan.remainingClasses) > 1 ? "es" : ""
                        }`
                      : "Now you can't book class"}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Next class */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Next Class</CardTitle>
              <CardDescription>Your upcoming session</CardDescription>
            </CardHeader>
            <CardContent>
              {upcomingClass ? (
                <div className="space-y-2">
                  <p className="font-medium">
                    {upcomingClass.className[0] || "N/A"}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {upcomingClass.day} -{" "}
                    {getNextClassDate(upcomingClass.day)?.toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      },
                    )}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {upcomingClass.time}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Instructor: {upcomingClass.instructorName[0] || "TBA"}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No upcoming class
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
