// // import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// // import { Button } from '@/components/ui/button';
// // import { Badge } from '@/components/ui/badge';
// // import { Calendar, Clock, MapPin, X } from 'lucide-react';
// // import { toast } from 'sonner';

// // const mockBookings = [
// //   { id: 1, className: 'Hatha Yoga', date: '2025-11-05', time: '6:00 AM', instructor: 'Sarah Johnson', location: 'Studio A', status: 'upcoming' },
// //   { id: 2, className: 'Vinyasa Flow', date: '2025-11-06', time: '8:00 AM', instructor: 'Mike Chen', location: 'Studio B', status: 'upcoming' },
// //   { id: 3, className: 'Power Yoga', date: '2025-11-07', time: '10:00 AM', instructor: 'Emma Davis', location: 'Studio A', status: 'upcoming' },
// //   { id: 4, className: 'Restorative Yoga', date: '2025-11-02', time: '5:00 PM', instructor: 'Sarah Johnson', location: 'Studio C', status: 'completed' },
// //   { id: 5, className: 'Yin Yoga', date: '2025-11-01', time: '7:00 PM', instructor: 'Lisa Wong', location: 'Studio B', status: 'completed' },
// // ];

// // const Bookings = () => {
// //   const handleCancel = (className: string) => {
// //     toast.success(`Cancelled ${className} booking`);
// //   };

// //   const upcomingBookings = mockBookings.filter(b => b.status === 'upcoming');
// //   const pastBookings = mockBookings.filter(b => b.status === 'completed');

// //   return (
// //       <div className="space-y-6">
// //         <div>
// //           <h2 className="text-3xl font-bold text-foreground">My Bookings</h2>
// //           <p className="text-muted-foreground">Manage your class reservations</p>
// //         </div>

// //         <div className="space-y-6">
// //           <div>
// //             <h3 className="text-xl font-semibold mb-4">Upcoming Classes</h3>
// //             <div className="grid gap-4">
// //               {upcomingBookings.map((booking) => (
// //                 <Card key={booking.id}>
// //                   <CardHeader>
// //                     <div className="flex items-start justify-between">
// //                       <div>
// //                         <CardTitle>{booking.className}</CardTitle>
// //                         <CardDescription className="flex flex-wrap gap-4 mt-2">
// //                           <span className="flex items-center gap-1">
// //                             <Calendar className="h-4 w-4" />
// //                             {new Date(booking.date).toLocaleDateString()}
// //                           </span>
// //                           <span className="flex items-center gap-1">
// //                             <Clock className="h-4 w-4" />
// //                             {booking.time}
// //                           </span>
// //                           <span className="flex items-center gap-1">
// //                             <MapPin className="h-4 w-4" />
// //                             {booking.location}
// //                           </span>
// //                         </CardDescription>
// //                       </div>
// //                       <Badge>Booked</Badge>
// //                     </div>
// //                   </CardHeader>
// //                   <CardContent>
// //                     <div className="flex items-center justify-between">
// //                       <p className="text-sm">Instructor: {booking.instructor}</p>
// //                       <Button 
// //                         variant="destructive" 
// //                         size="sm"
// //                         onClick={() => handleCancel(booking.className)}
// //                       >
// //                         <X className="h-4 w-4 mr-1" />
// //                         Cancel
// //                       </Button>
// //                     </div>
// //                   </CardContent>
// //                 </Card>
// //               ))}
// //             </div>
// //           </div>

// //           <div>
// //             <h3 className="text-xl font-semibold mb-4">Past Classes</h3>
// //             <div className="grid gap-4">
// //               {pastBookings.map((booking) => (
// //                 <Card key={booking.id} className="opacity-75">
// //                   <CardHeader>
// //                     <div className="flex items-start justify-between">
// //                       <div>
// //                         <CardTitle>{booking.className}</CardTitle>
// //                         <CardDescription className="flex flex-wrap gap-4 mt-2">
// //                           <span className="flex items-center gap-1">
// //                             <Calendar className="h-4 w-4" />
// //                             {new Date(booking.date).toLocaleDateString()}
// //                           </span>
// //                           <span className="flex items-center gap-1">
// //                             <Clock className="h-4 w-4" />
// //                             {booking.time}
// //                           </span>
// //                         </CardDescription>
// //                       </div>
// //                       <Badge variant="secondary">Completed</Badge>
// //                     </div>
// //                   </CardHeader>
// //                 </Card>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //   );
// // };

// // export default Bookings;







// import { useEffect, useState } from "react";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Calendar, Clock, MapPin, X } from "lucide-react";
// import { toast } from "sonner";

// const BACKEND_URL = "http://localhost:5000";
// const studentId = JSON.parse(localStorage.getItem("user") || "{}").id;

// const Bookings = () => {
//   const [bookings, setBookings] = useState([]);

//   useEffect(() => {
//     fetch(`${BACKEND_URL}/api/bookings/${studentId}`)
//       .then((res) => res.json())
//       .then((data) => setBookings(data))
//       .catch((err) => console.error(err));
//   }, []);

//   const handleCancel = async (bookingId) => {
//     try {
//       const res = await fetch(`${BACKEND_URL}/api/bookings/cancel/${bookingId}`, {
//         method: "PUT",
//       });
//       const data = await res.json();
//       toast.success(data.message);

//       setBookings((prev) =>
//         prev.map((b) => (b._id === bookingId ? { ...b, status: "cancelled" } : b))
//       );
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to cancel booking");
//     }
//   };

//   // Map weekdays to numbers for comparison
//   const weekdayOrder = {
//     Sunday: 0,
//     Monday: 1,
//     Tuesday: 2,
//     Wednesday: 3,
//     Thursday: 4,
//     Friday: 5,
//     Saturday: 6,
//   };

//   const today = new Date();
//   today.setHours(0, 0, 0, 0); // reset time for comparison
//   const todayIndex = today.getDay();

//   // Helper: get next date for a given weekday
//   const getNextDateForDay = (dayName) => {
//     const targetIndex = weekdayOrder[dayName];
//     let diff = targetIndex - todayIndex;
//     if (diff < 0) diff += 7; // move to next week if the day has passed
//     const nextDate = new Date(today);
//     nextDate.setDate(today.getDate() + diff);
//     return nextDate;
//   };

//   // Split bookings into upcoming and past
//   const upcomingBookings = bookings.filter(
//     (b) => b.status === "upcoming" && getNextDateForDay(b.day) >= today
//   );

//   const pastBookings = bookings.filter(
//     (b) => b.status === "completed" || getNextDateForDay(b.day) <= today
//   );

//   return (
//     <div className="space-y-6">
//       <h2 className="text-3xl font-bold text-foreground">My Bookings</h2>
//       <p className="text-muted-foreground">Manage your class reservations</p>

//       {/* Upcoming Classes */}
//       <div>
//         <h3 className="text-xl font-semibold mb-4">Upcoming Classes</h3>
//         <div className="grid gap-4">
//            {upcomingBookings.length === 0 && (
//                   <p className="text-sm text-muted-foreground">
//                     No Upcoming Classes
//                   </p>
//                 )}
//           {upcomingBookings.map((b) => (
//             <Card key={b._id}>
//               <CardHeader>
//                 <div className="flex items-start justify-between">
//                   <div>
//                     <CardTitle>{b.className}</CardTitle>
//                     <CardDescription className="flex flex-wrap gap-4 mt-2">
//                       <span className="flex items-center gap-1">
//                         <Calendar className="h-4 w-4" />
//                         {b.day}, {getNextDateForDay(b.day).toLocaleDateString()}
//                       </span>
//                       <span className="flex items-center gap-1">
//                         <Clock className="h-4 w-4" />
//                         {b.time}
//                       </span>
//                       <span className="flex items-center gap-1">
//                         <MapPin className="h-4 w-4" />
//                         {b.location}
//                       </span>
//                     </CardDescription>
//                   </div>
//                   <Badge>Booked</Badge>
//                 </div>
//               </CardHeader>
//               <CardContent>
//                 <div className="flex items-center justify-between">
//                   <p className="text-sm">Instructor: {b.instructorName}</p>
//                   <Button
//                     variant="destructive"
//                     size="sm"
//                     onClick={() => handleCancel(b._id)}
//                   >
//                     <X className="h-4 w-4 mr-1" />
//                     Cancel
//                   </Button>
//                 </div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>

//       {/* Past Classes */}
//       <div>
//         <h3 className="text-xl font-semibold mb-4">Past Classes</h3>
//         <div className="grid gap-4">
//           {pastBookings.length === 0 && (
//                   <p className="text-sm text-muted-foreground">
//                     No Past Classes
//                   </p>
//                 )}
//           {pastBookings.map((b) => (
//             <Card key={b._id} className="opacity-75">
//               <CardHeader>
//                 <div className="flex items-start justify-between">
//                   <div>
//                     <CardTitle>{b.className}</CardTitle>
//                     <CardDescription className="flex flex-wrap gap-4 mt-2">
//                       <span className="flex items-center gap-1">
//                         <Calendar className="h-4 w-4" />
//                         {b.day}, {getNextDateForDay(b.day).toLocaleDateString()}
//                       </span>
//                       <span className="flex items-center gap-1">
//                         <Clock className="h-4 w-4" />
//                         {b.time}
//                       </span>
//                     </CardDescription>
//                   </div>
//                   <Badge variant="secondary">Completed</Badge>
//                 </div>
//               </CardHeader>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Bookings;


// import { useEffect, useState } from "react";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Calendar, Clock, MapPin, X } from "lucide-react";
// import { toast } from "sonner";

// const BACKEND_URL = "http://localhost:5000";

// const Bookings = () => {
//   const [bookings, setBookings] = useState([]);

//   const user = JSON.parse(localStorage.getItem("user") || "{}");
//   const studentId = user?.id;

//   useEffect(() => {
//     if (!studentId) return;

//     fetch(`${BACKEND_URL}/api/bookings/${studentId}`)
//       .then((res) => res.json())
//       .then((data) => setBookings(data))
//       .catch((err) => console.error(err));
//   }, [studentId]);

//   const handleCancel = async (bookingId) => {
//     try {
//       const res = await fetch(
//         `${BACKEND_URL}/api/bookings/cancel/${bookingId}`,
//         { method: "PUT" }
//       );

//       const data = await res.json();

//       if (!res.ok) {
//         toast.error(data.message);
//         return;
//       }

//       toast.success(data.message);

//       // update UI instantly
//       setBookings((prev) =>
//         prev.map((b) =>
//           b._id === bookingId ? { ...b, status: "cancelled" } : b
//         )
//       );
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to cancel booking");
//     }
//   };

//   // Filter properly
//   const upcomingBookings = bookings.filter(
//     (b) => b.status === "upcoming"
//   );

//   const pastBookings = bookings.filter(
//     (b) => b.status === "completed"
//   );

//   return (
//     <div className="space-y-6">
//       <h2 className="text-3xl font-bold">My Bookings</h2>
//       <p className="text-muted-foreground">
//         Manage your class reservations
//       </p>

//       {/* Upcoming */}
//       <div>
//         <h3 className="text-xl font-semibold mb-4">
//           Upcoming Classes
//         </h3>

//         <div className="grid gap-4">
//           {upcomingBookings.length === 0 && (
//             <p className="text-sm text-muted-foreground">
//               No Upcoming Classes
//             </p>
//           )}

//           {upcomingBookings.map((b) => (
//             <Card key={b._id}>
//               <CardHeader>
//                 <div className="flex justify-between">
//                   <div>
//                     <CardTitle>
//                       {b.className?.[0]}
//                     </CardTitle>

//                     <CardDescription className="flex gap-4 mt-2 flex-wrap">
//                       <span className="flex items-center gap-1">
//                         <Calendar className="h-4 w-4" />
//                         {b.day}
//                       </span>

//                       <span className="flex items-center gap-1">
//                         <Clock className="h-4 w-4" />
//                         {b.time}
//                       </span>

//                       <span className="flex items-center gap-1">
//                         <MapPin className="h-4 w-4" />
//                         {b.location}
//                       </span>
//                     </CardDescription>
//                   </div>

//                   <Badge>Booked</Badge>
//                 </div>
//               </CardHeader>

//               <CardContent>
//                 <div className="flex justify-between items-center">
//                   <p className="text-sm">
//                     Instructor: {b.instructorName?.[0]}
//                   </p>

//                   <Button
//                     variant="destructive"
//                     size="sm"
//                     onClick={() => handleCancel(b._id)}
//                   >
//                     <X className="h-4 w-4 mr-1" />
//                     Cancel
//                   </Button>
//                 </div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>

//       {/* Past */}
//       <div>
//         <h3 className="text-xl font-semibold mb-4">
//           Past Classes
//         </h3>

//         <div className="grid gap-4">
//           {pastBookings.length === 0 && (
//             <p className="text-sm text-muted-foreground">
//               No Past Classes
//             </p>
//           )}

//           {pastBookings.map((b) => (
//             <Card key={b._id} className="opacity-75">
//               <CardHeader>
//                 <div className="flex justify-between">
//                   <div>
//                     <CardTitle>
//                       {b.className?.[0]}
//                     </CardTitle>

//                     <CardDescription className="flex gap-4 mt-2 flex-wrap">
//                       <span className="flex items-center gap-1">
//                         <Calendar className="h-4 w-4" />
//                         {b.day}
//                       </span>

//                       <span className="flex items-center gap-1">
//                         <Clock className="h-4 w-4" />
//                         {b.time}
//                       </span>
//                     </CardDescription>
//                   </div>

//                   <Badge variant="secondary">
//                     Completed
//                   </Badge>
//                 </div>
//               </CardHeader>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Bookings;





import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useSubscription } from '@/contexts/SubscriptionContext';

interface Booking {
  _id: string;
  classes: string[];
  className: string[];
  day: string;
  time: string;
  location: string;
  instructorName: string[];
  status: string; // 'upcoming', 'cancelled', etc.
}

interface Props {
  onCancel?: () => void; // callback to refresh StudentSchedule
}

const Bookings = ({ onCancel }: Props) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const student = JSON.parse(localStorage.getItem('user') || '{}');
  const { currentPlan, setCurrentPlan } = useSubscription();

  const fetchBookings = async () => {
    if (!student?.id) return;

    try {
      const res = await fetch(`http://localhost:5000/api/bookings/${student.id}`);
      if (!res.ok) throw new Error('Failed to fetch bookings');
      const data: Booking[] = await res.json();
      setBookings(data.filter((b) => b.status !== 'cancelled'));
    } catch (err) {
      console.error(err);
      toast.error('Could not load bookings');
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [student?.id]);

//   const cancelBooking = async (bookingId: string) => {
//     try {
//       const res = await fetch(`http://localhost:5000/api/bookings/${bookingId}/cancel`, {
//         method: "PUT",
//       });
//       const data = await res.json();
//       if (!res.ok) throw new Error(data.message || "Cancel failed");

//       toast.success(data.message);

//       // Update bookings locally
//       setBookings((prev) =>
//         prev.map((b) => (b._id === bookingId ? { ...b, status: "cancelled" } : b))
//       );

//       // Update remaining classes immutably
//       // inside cancelBooking in Bookings
// if (currentPlan && currentPlan.remainingClasses !== "unlimited") {
//   setCurrentPlan({
//     ...currentPlan,
//     remainingClasses: currentPlan.remainingClasses + 1,
//   });
// }

//       if (onCancel) onCancel();
//     // eslint-disable-next-line @typescript-eslint/no-explicit-any
//     } catch (err: any) {
//       toast.error(err.message || "Failed to cancel booking");
//     }
//   };

  return (
    <div className="space-y-4">
      {bookings.length > 0 ? (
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
                <Button
                  variant="destructive"
                  onClick={() => cancelBooking(b._id)}
                >
                  Cancel
                </Button>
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
</p>      )}
    </div>
  );
};

export default Bookings;