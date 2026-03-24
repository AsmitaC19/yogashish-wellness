import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Calendar, Users, MessageSquare, TrendingUp } from "lucide-react";
import { getNextClassDate } from "@/utils/getNextClassDate";

interface Feedback {
  className: string;
  comment: string;
  createdAt: string;
  instructorId: string;
  rating: number;
  studentName: string;
  updatedAt: string;
  id: string;
}

interface NextClass {
  booked: number;
  capacity: number;
  day: string;
  instructorId: string;
  level: string;
  location: string;
  name: string;
  registeredStudents: number;
  time: string;
  _id: string;
}

interface DashboardData {
  todayName: string;
  todaysClasses: number;
  completedClasses: number;
  totalStudents: number;
  activeStudents: number;
  avgRecentRating?: number;
  newFeedback: number;
  nextClass?: NextClass | null;
  recentFeedback: Feedback[];
}

const InstructorDashboard = () => {
  const [data, setData] = useState<DashboardData | null>(null);

  const instructorId = JSON.parse(localStorage.getItem("user") || "{}").id;

  useEffect(() => {
    fetch(`http://localhost:5000/api/instructor-dashboard/${instructorId}`)
      .then((res) => res.json())
      .then(setData)
      .catch((err) => console.error(err));
  }, [instructorId]);

  if (!data) return <p>Loading...</p>;

  const avgRating =
    data.recentFeedback.length > 0
      ? (
          data.recentFeedback.reduce((sum, f) => sum + f.rating, 0) /
          data.recentFeedback.length
        ).toFixed(1)
      : "0.0";

  console.log("00", data);

  console.log("avgRating", typeof avgRating);

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-foreground">
            Instructor Dashboard
          </h2>
          <p className="text-muted-foreground">
            Manage your classes and students
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex justify-start pb-2">
              <CardTitle className="text-sm font-medium">
                Today's Classes
              </CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {data.todaysClasses || 0}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex justify-start pb-2">
              <CardTitle className="text-sm font-medium">
                Total Students
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {data.totalStudents || 0}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex justify-start pb-2">
              <CardTitle className="text-sm font-medium">Avg Rating</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {typeof avgRating === "string" ? avgRating : "0.0"}
              </div>
              <p className="text-xs text-muted-foreground">
                From recent reviews
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex justify-start pb-2">
              <CardTitle className="text-sm font-medium">
                New Feedback
              </CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.newFeedback || 0}</div>
              <p className="text-xs text-muted-foreground">Unread</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Next Class</CardTitle>
              <CardDescription>Upcoming session</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {data.nextClass ? (
                  <>
                    <p className="font-medium">
                      {data.nextClass.name} - {data.nextClass.level}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {data.nextClass.day} -{" "}
                      {getNextClassDate(data.nextClass.day)?.toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        },
                      )}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {data.nextClass.registeredStudents}/
                      {data.nextClass.capacity} students registered
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {data.nextClass.location}
                    </p>
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No upcoming class
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Feedback</CardTitle>
              <CardDescription>Latest student reviews</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {data.recentFeedback.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    No recent feedback
                  </p>
                )}

                {data.recentFeedback.map((fb, index) => (
                  <div key={index} className="text-sm">
                    <p className="font-medium">
                      {"⭐".repeat(fb.rating)} "{fb.comment}"
                    </p>
                    <p className="text-muted-foreground">- {fb.studentName}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;
