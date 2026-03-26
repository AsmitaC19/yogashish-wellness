/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Clock, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSubscription } from "@/contexts/SubscriptionContext";
import { toast } from "sonner";

interface ClassType {
  _id: string;
  name: string;
  description: string;
  time: string;
  duration: string;
  instructor: string;
  level: string;
  capacity: number;   
  booked: number;     
}

const Classes = () => {
  const [classes, setClasses] = useState<ClassType[]>([]);
  const [loading, setLoading] = useState(true);
  const [bookedClassIds, setBookedClassIds] = useState<string[]>([]);

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const { currentPlan, setCurrentPlan } = useSubscription();

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/classes");
        const data = await res.json();
        setClasses(data);
      } catch (err) {
        console.error("Failed to fetch classes:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchClasses();
  }, []);

  const fetchBookings = async () => {
    if (!user?.id) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/bookings/${user.id}`
      );
      const data = await res.json();

      const ids = data
        .flatMap((b: any) => b.classes ?? [])
        .filter(Boolean);

      setBookedClassIds(ids);
    } catch (err) {
      console.error("Failed to fetch bookings:", err);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [user?.id]);

  if (loading)
    return <p className="text-center mt-20">Loading classes...</p>;

  const handleBook = (cls: ClassType) => {
    if (!user) {
      navigate("/login");
    } else {
      handleBookIfLoggedIn(cls._id, cls.name);
    }
  };

  const handleBookIfLoggedIn = async (
    id: string,
    className: string
  ) => {
    if (!user?.id) return toast.error("Student not logged in");

    if (!currentPlan) {
      return toast.error("No active yoga plan");
    }

    if (currentPlan.status !== "active") {
      return toast.error("Your yoga plan is expired");
    }

    if (
      currentPlan.remainingClasses !== "unlimited" &&
      currentPlan.remainingClasses <= 0
    ) {
      return toast.error("No classes left in your plan");
    }

    if (bookedClassIds.includes(id)) {
      return toast.error("You already booked this class");
    }

    try {
      const res = await fetch(
        `http://localhost:5000/api/classes/book/${id}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            studentId: user.id,
            studentName: user.name,
          }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Booking failed");

      toast.success(`Booked ${className} successfully!`);

      await fetchBookings();

      if (currentPlan.remainingClasses !== "unlimited") {
        setCurrentPlan({
          ...currentPlan,
          remainingClasses: data.remainingClasses,
        });
      }
    } catch (error: any) {
      toast.error(error.message || "Booking failed");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-12 px-4">
        <div className="container max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-serif font-semibold text-foreground mb-4">
              Our Classes
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover the perfect class for your practice.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {classes.map((cls) => {
              const isBooked = bookedClassIds.includes(cls._id);
              const isFull = cls.booked >= cls.capacity; // ✅ added

              return (
                <Card
                  key={cls._id}
                  className="border-border hover:shadow-lg transition-all duration-300"
                >
                  <CardContent className="p-6">
                    <div className="flex justify-between mb-4">
                      <span className="text-sm text-primary">
                        {cls.time}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold mb-2">
                      {cls.name}
                    </h3>

                    <p className="text-sm text-muted-foreground mb-4">
                      {cls.description}
                    </p>

                    <div className="flex gap-4 text-sm mb-4">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {cls.duration}
                      </span>

                      {/* ✅ UPDATED SLOTS DISPLAY */}
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {cls.booked}/{cls.capacity} spots
                      </span>
                    </div>

                    <div className="flex justify-between items-center border-t pt-4">
                      <div>
                        <p className="text-sm font-medium">
                          {cls.instructor}
                        </p>
                        <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {cls.level}
                        </span>
                      </div>

                      <Button
                        size="sm"
                        onClick={() => handleBook(cls)}
                        disabled={isBooked || isFull} // ✅ updated
                      >
                        {isBooked
                          ? "Booked"
                          : isFull
                          ? "Full"
                          : "Book"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Classes;