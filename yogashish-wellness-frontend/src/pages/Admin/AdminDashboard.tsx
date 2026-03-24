import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { InstructorRequest } from "@/types/Admin";
import { Users, CreditCard, DollarSign } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { AdminService } from "@/services/admin.service";

interface DashboardStats {
  totalUsers: number;
  activeMemberships: number;
  monthlyRevenue: number;
  roleDistribution: { _id: string; count: number }[];
  popularClasses: { _id: string; bookings: number }[];
}

const AdminDashboard = () => {
  const [requests, setRequests] = useState<InstructorRequest[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [attendance, setAttendance] = useState<number | null>(null);

  useEffect(() => {
    fetchRequests();
    fetchDashboard();
    fetchAttendance();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/admin/instructor-requests/",
      );
      const data = await res.json();
      setRequests(data);
    } catch (error) {
      console.error("Error fetching instructor requests", error);
    }
  };

  const fetchDashboard = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/admin/dashboard");
      const data = await res.json();
      setStats(data);
    } catch (error) {
      console.error("Error fetching dashboard stats", error);
    }
  };

  const fetchAttendance = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/admin/class-attendance",
      );
      const data = await res.json();
      setAttendance(data.attendance);
    } catch (error) {
      console.error("Error fetching attendance", error);
    }
  };

  const handleAction = async (id: string, action: "approve" | "reject") => {
    setLoading(true);
    await AdminService.handleInstructorRequest(id, action);
    await fetchRequests();
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-foreground">
            Admin Dashboard
          </h2>
          <p className="text-muted-foreground">
            System overview and management
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.totalUsers ?? 0}</div>
              <p className="text-xs text-muted-foreground">Users registered</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Memberships
              </CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats?.activeMemberships ?? 0}
              </div>
              <p className="text-xs text-muted-foreground">
                Active subscriptions
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Monthly Revenue
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${stats?.monthlyRevenue ?? 0}
              </div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>User Distribution</CardTitle>
              <CardDescription>By role type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {stats?.roleDistribution?.map((role) => (
                  <div
                    key={role._id}
                    className="flex justify-between items-center"
                  >
                    <span className="text-sm capitalize">{role._id}</span>
                    <span className="text-sm font-medium">{role.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Popular Classes</CardTitle>
              <CardDescription>Most booked this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {stats?.popularClasses?.length === 0 && (
                  <p>No popular classes</p>
                )}
                {stats?.popularClasses?.map((cls) => (
                  <div
                    key={cls._id}
                    className="flex justify-between items-center"
                  >
                    <span className="text-sm">{cls._id}</span>
                    <span className="text-sm font-medium">
                      {cls.bookings} bookings
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Instructor Requests</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {requests.length === 0 && <p>No pending requests</p>}
            {requests.map((req) => (
              <div
                key={req._id}
                className="flex justify-between p-3 bg-muted rounded"
              >
                <div>
                  <p>{req.name}</p>
                  <p className="text-sm text-muted-foreground">{req.email}</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => handleAction(req._id, "approve")}
                    disabled={loading}
                  >
                    Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleAction(req._id, "reject")}
                    disabled={loading}
                  >
                    Reject
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
