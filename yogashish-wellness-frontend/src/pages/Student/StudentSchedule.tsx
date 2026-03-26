/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState, useCallback } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, MapPin } from "lucide-react";
import { toast } from "sonner";
import { useSubscription } from "@/contexts/SubscriptionContext";
import { Spinner } from "@/components/ui/spinner";

interface YogaClass {
  _id: string;
  name: string;
  day: string;
  time: string;
  level: string;
  capacity: number;
  booked: number;
  location: string;
  description?: string;
  instructorName: string;
  registeredStudents: number;
}

const StudentSchedule = () => {
  const [classes, setClasses] = useState<YogaClass[]>([]);
  const [bookedClassIds, setBookedClassIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [bookingClassId, setBookingClassId] = useState<string | null>(null); // for spinner on booking button

  const student = JSON.parse(localStorage.getItem("user") || "{}");
  const { currentPlan, setCurrentPlan } = useSubscription();

  const fetchClasses = useCallback(async () => {
    try {
      const res = await fetch("http://localhost:5000/api/classes");
      if (!res.ok) throw new Error("Failed to fetch classes");
      const data = await res.json();
      setClasses(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load classes");
    }
  }, []);

  const fetchStudentBookings = useCallback(async () => {
    if (!student?.id) return;
    try {
      const res = await fetch(
        `http://localhost:5000/api/bookings/${student.id}`,
      );
      if (!res.ok) throw new Error("Failed to fetch bookings");
      const data = await res.json();
      const ids = data.flatMap((b: any) => b.classes ?? []).filter(Boolean);
      setBookedClassIds(ids);
    } catch (error) {
      console.error(error);
      toast.error("Could not load your booked classes");
    }
  }, [student?.id]);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchClasses(), fetchStudentBookings()]);
      setLoading(false);
    };
    loadData();
  }, [fetchClasses, fetchStudentBookings]);

  const handleBook = async (id: string, className: string) => {
    if (!student?.id) return toast.error("Student not logged in");
    if (!currentPlan) return toast.error("No active yoga plan");
    if (currentPlan.status !== "active")
      return toast.error("Your yoga plan is expired");
    if (
      currentPlan.remainingClasses !== "unlimited" &&
      currentPlan.remainingClasses <= 0
    )
      return toast.error("No classes left in your plan");

    try {
      setBookingClassId(id);
      const res = await fetch(`http://localhost:5000/api/classes/book/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: student.id,
          studentName: student.name,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Booking failed");

      toast.success(`Booked ${className} successfully!`);
      setBookedClassIds((prev) => [...prev, id]);

      if (currentPlan.remainingClasses !== "unlimited") {
        setCurrentPlan({
          ...currentPlan,
          remainingClasses: data.remainingClasses,
        });
      }
    } catch (error: any) {
      toast.error(error.message || "Booking failed");
    } finally {
      setBookingClassId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center mt-10">
        <Spinner size={24} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Class Schedule</h2>
        <p className="text-muted-foreground">
          Browse and book available yoga classes
        </p>
      </div>

      <div className="grid gap-4">
        {classes.map((classItem) => {
          const isBooked = bookedClassIds.includes(classItem._id);
          const isFull = classItem.booked >= classItem.capacity;
          const isBooking = bookingClassId === classItem._id;

          return (
            <Card key={classItem._id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{classItem.name}</CardTitle>
                    <CardDescription className="flex flex-col gap-1 mt-2">
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" /> {classItem.day},{" "}
                        {classItem.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" /> {classItem.location}
                      </span>
                      {classItem.description && (
                        <span className="text-sm text-muted-foreground">
                          {classItem.description}
                        </span>
                      )}
                    </CardDescription>
                  </div>
                  <Badge variant={isFull ? "secondary" : "default"}>
                    {classItem.level}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">
                      Instructor: {classItem.instructorName}
                    </p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {classItem.booked}/{classItem.capacity} spots filled
                    </p>
                  </div>

                  <Button
                    onClick={() => handleBook(classItem._id, classItem.name)}
                    disabled={isFull || isBooked || isBooking}
                    className="flex items-center gap-2"
                  >
                    {isBooking && <Spinner size={16} />}
                    {isBooked
                      ? "Booked"
                      : isFull
                        ? "Full"
                        : isBooking
                          ? "Booking..."
                          : "Book Class"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default StudentSchedule;
