/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { toast } from "sonner";
import { useSubscription } from "@/contexts/SubscriptionContext";
import { Button } from "@/components/ui/button";

interface Booking {
  _id: string;
  classes: string[];
  className: string[];
  day: string;
  time: string;
  location: string;
  instructorName: string[];
  status: string;
}

interface Props {
  onCancel?: () => void;
}

const Bookings = ({ onCancel }: Props) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [submitLoading, setSubmitLoading] = useState(false);
  const student = JSON.parse(localStorage.getItem("user") || "{}");
  const { currentPlan, setCurrentPlan } = useSubscription();

  // Fetch bookings from backend
  const fetchBookings = async () => {
    if (!student?.id) return;

    setSubmitLoading(true);
    try {
      const res = await fetch(
        `http://localhost:5000/api/bookings/${student.id}`,
      );
      if (!res.ok) throw new Error("Failed to fetch bookings");
      const data: Booking[] = await res.json();
      setBookings(data.filter((b) => b.status !== "cancelled"));
    } catch (err) {
      console.error(err);
      toast.error("Could not load bookings");
    } finally {
      setSubmitLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [student?.id]);

  // Cancel a booking
  // const cancelBooking = async (bookingId: string) => {
  //   setSubmitLoading(true);
  //   try {
  //     const res = await fetch(`http://localhost:5000/api/bookings/${bookingId}/cancel`, {
  //       method: 'PUT',
  //     });
  //     const data = await res.json();
  //     if (!res.ok) throw new Error(data.message || 'Cancel failed');

  //     toast.success(data.message);

  //     // Update bookings locally
  //     setBookings((prev) =>
  //       prev.map((b) => (b._id === bookingId ? { ...b, status: 'cancelled' } : b))
  //     );

  //     // Update remaining classes immutably if plan is not unlimited
  //     if (currentPlan && currentPlan.remainingClasses !== 'unlimited') {
  //       setCurrentPlan({
  //         ...currentPlan,
  //         remainingClasses: currentPlan.remainingClasses + 1,
  //       });
  //     }

  //     if (onCancel) onCancel();
  //   } catch (err: any) {
  //     toast.error(err.message || 'Failed to cancel booking');
  //   } finally {
  //     setSubmitLoading(false);
  //   }
  // };

  return (
    <div className="space-y-4">
      {submitLoading ? (
        <p className="flex items-center justify-center h-40 text-muted-foreground">
          Loading bookings...
        </p>
      ) : bookings.length > 0 ? (
        bookings.map((b) => (
          <Card key={b._id}>
            <CardHeader>
              <CardTitle>{b.className[0]}</CardTitle>
              <CardDescription>
                {b.day} | {b.time} | {b.location}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Instructor: {b.instructorName[0]}</p>
              <p>Status: {b.status}</p>
              {/* {b.status === 'upcoming' && (
                // <Button
                //   variant="destructive"
                //   onClick={() => cancelBooking(b._id)}
                //   disabled={submitLoading}
                // >
                //   Cancel
                // </Button>
              )} */}
              {/* {b.status === 'cancelled' && (
                <p className="text-red-500 font-semibold">Cancelled</p>
              )} */}
            </CardContent>
          </Card>
        ))
      ) : (
        <p className="flex items-center justify-center h-40 text-muted-foreground">
          No classes scheduled this week
        </p>
      )}
    </div>
  );
};

export default Bookings;
