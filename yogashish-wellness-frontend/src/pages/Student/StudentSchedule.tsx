/* eslint-disable @typescript-eslint/no-explicit-any */

// // import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// // import { Button } from '@/components/ui/button';
// // import { Badge } from '@/components/ui/badge';
// // import { Clock, Users, MapPin } from 'lucide-react';
// // import { toast } from 'sonner';

// // const mockClasses = [
// //   { id: 1, name: 'Hatha Yoga', time: '6:00 AM - 7:00 AM', instructor: 'Sarah Johnson', level: 'Beginner', capacity: 15, booked: 12, location: 'Studio A' },
// //   { id: 2, name: 'Vinyasa Flow', time: '8:00 AM - 9:00 AM', instructor: 'Mike Chen', level: 'Intermediate', capacity: 20, booked: 18, location: 'Studio B' },
// //   { id: 3, name: 'Power Yoga', time: '10:00 AM - 11:00 AM', instructor: 'Emma Davis', level: 'Advanced', capacity: 15, booked: 10, location: 'Studio A' },
// //   { id: 4, name: 'Restorative Yoga', time: '5:00 PM - 6:00 PM', instructor: 'Sarah Johnson', level: 'All Levels', capacity: 12, booked: 8, location: 'Studio C' },
// //   { id: 5, name: 'Yin Yoga', time: '7:00 PM - 8:00 PM', instructor: 'Lisa Wong', level: 'All Levels', capacity: 15, booked: 15, location: 'Studio B' },
// // ];

// // const StudentSchedule = () => {
// //   const handleBook = (className: string) => {
// //     toast.success(`Booked ${className} successfully!`);
// //   };

// //   return (
// //       <div className="space-y-6">
// //         <div>
// //           <h2 className="text-3xl font-bold text-foreground">Class Schedule</h2>
// //           <p className="text-muted-foreground">Browse and book available yoga classes</p>
// //         </div>

// //         <div className="grid gap-4">
// //           {mockClasses.map((classItem) => (
// //             <Card key={classItem.id}>
// //               <CardHeader>
// //                 <div className="flex items-start justify-between">
// //                   <div>
// //                     <CardTitle>{classItem.name}</CardTitle>
// //                     <CardDescription className="flex items-center gap-4 mt-2">
// //                       <span className="flex items-center gap-1">
// //                         <Clock className="h-4 w-4" />
// //                         {classItem.time}
// //                       </span>
// //                       <span className="flex items-center gap-1">
// //                         <MapPin className="h-4 w-4" />
// //                         {classItem.location}
// //                       </span>
// //                     </CardDescription>
// //                   </div>
// //                   <Badge variant={classItem.booked >= classItem.capacity ? "secondary" : "default"}>
// //                     {classItem.level}
// //                   </Badge>
// //                 </div>
// //               </CardHeader>
// //               <CardContent>
// //                 <div className="flex items-center justify-between">
// //                   <div className="space-y-1">
// //                     <p className="text-sm font-medium">Instructor: {classItem.instructor}</p>
// //                     <p className="text-sm text-muted-foreground flex items-center gap-1">
// //                       <Users className="h-4 w-4" />
// //                       {classItem.booked}/{classItem.capacity} spots filled
// //                     </p>
// //                   </div>
// //                   <Button 
// //                     onClick={() => handleBook(classItem.name)}
// //                     disabled={classItem.booked >= classItem.capacity}
// //                   >
// //                     {classItem.booked >= classItem.capacity ? 'Full' : 'Book Class'}
// //                   </Button>
// //                 </div>
// //               </CardContent>
// //             </Card>
// //           ))}
// //         </div>
// //       </div>
// //   );
// // };

// // export default StudentSchedule;








// import { useEffect, useState } from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Clock, Users, MapPin } from 'lucide-react';
// import { toast } from 'sonner';

// interface YogaClass {
//   _id: string;
//   name: string;
//   day: string;
//   time: string;
//   level: string;
//   capacity: number;
//   booked: number;
//   location: string;
//   description?: string;
//   instructorName: string;
//   registeredStudents: number;
// }

// const StudentSchedule = () => {
//   const [classes, setClasses] = useState<YogaClass[]>([]);
//   const [bookedClassIds, setBookedClassIds] = useState<string[]>([]);
  
// const student = JSON.parse(localStorage.getItem('user') || '{}');

//  useEffect(() => {
//   const fetchData = async () => {
//     await fetchClasses();
//     await fetchStudentBookings();
//   };

//   fetchData();
// }, []);

// const fetchClasses = async () => {
//   try {
//     const res = await fetch('http://localhost:5000/api/classes');
//     if (!res.ok) {
//       throw new Error('Failed to fetch classes');
//     }
//     const data = await res.json();
//     console.log('dat===',data);
//     setClasses(data);
//   } catch (error) {
//     console.error(error);
//     toast.error('Failed to load classes');
//   }
// };

// const fetchStudentBookings = async () => {
//   if (!student?.id) return;

//   try {
//     const res = await fetch(`http://localhost:5000/api/bookings/${student.id}`);
//     if (!res.ok) throw new Error('Failed to fetch bookings');

//     const data = await res.json();

//     // Map to class _id, since bookings.classes is an array
//     // eslint-disable-next-line @typescript-eslint/no-explicit-any
//     const ids = data.map((b: any) => b.classes[0]).filter(Boolean);
//     setBookedClassIds(ids);
//   } catch (err) {
//     console.error(err);
//     toast.error('Could not load your booked classes');
//   }
// };

// const handleBook = async (id: string, className: string) => {
//   if (!student?.id) return toast.error('Student not logged in');

//   try {
//     const res = await fetch(`http://localhost:5000/api/classes/book/${id}`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ studentId: student.id }),
//     });

//     const data = await res.json();
//     if (!res.ok) throw new Error(data.message || 'Booking failed');

//     toast.success(`Booked ${className} successfully!`);
//     fetchClasses(); // refresh class info
//     setBookedClassIds((prev) => [...prev, id]); // mark class as booked
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   } catch (error: any) {
//     toast.error(error.message || 'Booking failed');
//   }
// };

//   return (
//     <div className="space-y-6">
//       <div>
//         <h2 className="text-3xl font-bold text-foreground">Class Schedule</h2>
//         <p className="text-muted-foreground">Browse and book available yoga classes</p>
//       </div>

//       <div className="grid gap-4">
//         {classes.map((classItem) => (
//           <Card key={classItem._id}>
//             <CardHeader>
//               <div className="flex items-start justify-between">
//                 <div>
//                   <CardTitle>{classItem.name}</CardTitle>
//                   <CardDescription className="flex flex-col gap-1 mt-2">
//                     <span className="flex items-center gap-1">
//                       <Clock className="h-4 w-4" />
//                       {classItem.day}, {classItem.time}
//                     </span>
//                     <span className="flex items-center gap-1">
//                       <MapPin className="h-4 w-4" />
//                       {classItem.location}
//                     </span>
//                     {classItem.description && <span className="text-sm text-muted-foreground">{classItem.description}</span>}
//                   </CardDescription>
//                 </div>
//                 <Badge variant={classItem.booked >= classItem.capacity ? 'secondary' : 'default'}>
//                   {classItem.level}
//                 </Badge>
//               </div>
//             </CardHeader>
//             <CardContent>
//               <div className="flex items-center justify-between">
//                 <div className="space-y-1">
//                   <p className="text-sm font-medium">Instructor: {classItem.instructorName}</p>
//                   <p className="text-sm text-muted-foreground flex items-center gap-1">
//                     <Users className="h-4 w-4" />
//                     {classItem.booked}/{classItem.capacity} spots filled
//                   </p>
//                 </div>
//                 <Button
//   onClick={() => handleBook(classItem._id, classItem.name)}
//   disabled={classItem.booked >= classItem.capacity || bookedClassIds.includes(classItem._id)}
// >
//   {bookedClassIds.includes(classItem._id)
//     ? 'Booked'
//     : classItem.booked >= classItem.capacity
//     ? 'Full'
//     : 'Book Class'}
// </Button>
//               </div>
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default StudentSchedule;



// import { useEffect, useState, useCallback } from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Clock, Users, MapPin } from 'lucide-react';
// import { toast } from 'sonner';
// import { useSubscription } from '@/contexts/SubscriptionContext';

// interface YogaClass {
//   _id: string;
//   name: string;
//   day: string;
//   time: string;
//   level: string;
//   capacity: number;
//   booked: number;
//   location: string;
//   description?: string;
//   instructorName: string;
//   registeredStudents: number;
// }

// const StudentSchedule = () => {
//   const [classes, setClasses] = useState<YogaClass[]>([]);
//   const [bookedClassIds, setBookedClassIds] = useState<string[]>([]);
//   const [classStatuses, setClassStatuses] = useState<Record<string, string>>({}); // Map classId -> status


//   const student = JSON.parse(localStorage.getItem('user') || '{}');

// const { currentPlan, setCurrentPlan } = useSubscription();

//   const fetchClasses = useCallback(async () => {
//     try {
//       const res = await fetch('http://localhost:5000/api/classes');
//       if (!res.ok) throw new Error('Failed to fetch classes');
//       const data = await res.json();
//       setClasses(data);
//     } catch (error) {
//       console.error(error);
//       toast.error('Failed to load classes');
//     }
//   }, []);

//   const fetchStudentBookings = useCallback(async () => {
//     if (!student?.id) return;
//     try {
//       const res = await fetch(`http://localhost:5000/api/bookings/${student.id}`);
//       if (!res.ok) throw new Error('Failed to fetch bookings');
//       const data = await res.json();
//       console.log('datttt',data);
//       const statuses = data.map(item => item.status);
// console.log(statuses); 
//       // eslint-disable-next-line @typescript-eslint/no-explicit-any
// const ids = data.flatMap((b: any) => b.classes ?? []).filter(Boolean);
//       setBookedClassIds(ids);
//           // Create a map of classId -> status
//     const statusMap: Record<string, string> = {};
//     // eslint-disable-next-line @typescript-eslint/no-explicit-any
//     data.forEach((b: any) => {
//       (b.classes ?? []).forEach((classId: string) => {
//         statusMap[classId] = b.status;
//       });
//     });
//     setClassStatuses(statusMap);
//     } catch (error) {
//       console.error(error);
//       toast.error('Could not load your booked classes');
//     }
//   }, [student?.id]);


//   // Fetch classes & bookings on mount
//  useEffect(() => {
//   fetchClasses();
//   fetchStudentBookings();
// }, [fetchClasses, fetchStudentBookings]);


// const handleBook = async (id: string, className: string) => {
//   if (!student?.id) return toast.error("Student not logged in");

//   try {
//     const res = await fetch(`http://localhost:5000/api/classes/book/${id}`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ studentId: student.id }),
//     });

//     const data = await res.json();
//     if (!res.ok) throw new Error(data.message || "Booking failed");

//     toast.success(`Booked ${className} successfully!`);

//     setBookedClassIds((prev) => [...prev, id]);
//     setClassStatuses((prev) => ({
//       ...prev,
//       [id]: "booked",
//     }));

//     // ✅ Update remaining classes globally
//     if (currentPlan && currentPlan.remainingClasses !== "unlimited") {
//       setCurrentPlan({
//         ...currentPlan,
//         remainingClasses: data.remainingClasses, // returned from backend
//       });
//     }
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   } catch (error: any) {
//     toast.error(error.message || "Booking failed");
//   }
// };

//   return (
//     <div className="space-y-6">
//       <div>
//         <h2 className="text-3xl font-bold text-foreground">Class Schedule</h2>
//         <p className="text-muted-foreground">Browse and book available yoga classes</p>
//       </div>

//       <div className="grid gap-4">
//         {classes.map((classItem) => {
//           const isBooked = bookedClassIds.includes(classItem._id);
//           const isFull = classItem.booked >= classItem.capacity;
//             const isCancelled = classStatuses[classItem._id]; 



//           return (
//             <Card key={classItem._id}>
//               <CardHeader>
//                 <div className="flex items-start justify-between">
//                   <div>
//                     <CardTitle>{classItem.name}</CardTitle>
//                     <CardDescription className="flex flex-col gap-1 mt-2">
//                       <span className="flex items-center gap-1">
//                         <Clock className="h-4 w-4" />
//                         {classItem.day}, {classItem.time}
//                       </span>
//                       <span className="flex items-center gap-1">
//                         <MapPin className="h-4 w-4" />
//                         {classItem.location}
//                       </span>
//                       {classItem.description && (
//                         <span className="text-sm text-muted-foreground">{classItem.description}</span>
//                       )}
//                     </CardDescription>
//                   </div>
//                   <Badge variant={isFull ? 'secondary' : 'default'}>{classItem.level}</Badge>
//                 </div>
//               </CardHeader>
//               <CardContent>
//                 <div className="flex items-center justify-between">
//                   <div className="space-y-1">
//                     <p className="text-sm font-medium">Instructor: {classItem.instructorName}</p>
//                     <p className="text-sm text-muted-foreground flex items-center gap-1">
//                       <Users className="h-4 w-4" />
//                       {classItem.booked}/{classItem.capacity} spots filled
//                     </p>
//                   </div>
//                  <Button
//   onClick={() => handleBook(classItem._id, classItem.name)}
//   disabled={
//     isFull || 
//     (bookedClassIds.includes(classItem._id) && classStatuses[classItem._id] !== 'cancelled')
//   }
// >
//   {classStatuses[classItem._id] === 'cancelled'
//     ? 'Cancelled - Rebook'
//     : bookedClassIds.includes(classItem._id)
//     ? 'Booked'
//     : isFull
//     ? 'Full'
//     : 'Book Class'}
// </Button>
//                 </div>
//               </CardContent>
//             </Card>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default StudentSchedule;



import { useEffect, useState, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, Users, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import { useSubscription } from '@/contexts/SubscriptionContext';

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

  const student = JSON.parse(localStorage.getItem('user') || '{}');
  const { currentPlan, setCurrentPlan } = useSubscription();

  const fetchClasses = useCallback(async () => {
    try {
      const res = await fetch('http://localhost:5000/api/classes');
      if (!res.ok) throw new Error('Failed to fetch classes');
      const data = await res.json();
      setClasses(data);
    } catch (error) {
      console.error(error);
      toast.error('Failed to load classes');
    }
  }, []);

  const fetchStudentBookings = useCallback(async () => {
    if (!student?.id) return;
    try {
      const res = await fetch(`http://localhost:5000/api/bookings/${student.id}`);
      if (!res.ok) throw new Error('Failed to fetch bookings');
      const data = await res.json();

      // Get all booked class IDs
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const ids = data.flatMap((b: any) => b.classes ?? []).filter(Boolean);
      setBookedClassIds(ids);
    } catch (error) {
      console.error(error);
      toast.error('Could not load your booked classes');
    }
  }, [student?.id]);

  // Fetch classes & bookings on mount
  useEffect(() => {
    fetchClasses();
    fetchStudentBookings();
  }, [fetchClasses, fetchStudentBookings]);



  // const handleBook = async (id: string, className: string) => {
  //   if (!student?.id) return toast.error("Student not logged in");

  //   try {
  //     const res = await fetch(`http://localhost:5000/api/classes/book/${id}`, {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({ studentId: student.id }),
  //     });

  //     const data = await res.json();
  //     if (!res.ok) throw new Error(data.message || "Booking failed");

  //     toast.success(`Booked ${className} successfully!`);

  //     setBookedClassIds((prev) => [...prev, id]);

  //     // Update remaining classes in context
  //     if (currentPlan && currentPlan.remainingClasses !== "unlimited") {
  //       setCurrentPlan({
  //         ...currentPlan,
  //         remainingClasses: data.remainingClasses, // returned from backend
  //       });
  //     }
  //   // eslint-disable-next-line @typescript-eslint/no-explicit-any
  //   } catch (error: any) {
  //     toast.error(error.message || "Booking failed");
  //   }
  // };

const handleBook = async (id: string, className: string) => {
  if (!student?.id) return toast.error("Student not logged in");

  // Check if plan exists
  if (!currentPlan) {
    return toast.error("No active yoga plan");
  }

  // Check if plan is expired
  if (currentPlan.status !== "active") {
    return toast.error("Your yoga plan is expired");
  }

  // Check remaining classes (if not unlimited)
  if (currentPlan.remainingClasses !== "unlimited" && currentPlan.remainingClasses <= 0) {
    return toast.error("No classes left in your plan");
  }

  try {
    const res = await fetch(`http://localhost:5000/api/classes/book/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ studentId: student.id, studentName:student.name }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Booking failed");

    toast.success(`Booked ${className} successfully!`);

    setBookedClassIds((prev) => [...prev, id]);

    if (currentPlan.remainingClasses !== "unlimited") {
      setCurrentPlan({
        ...currentPlan,
        remainingClasses: data.remainingClasses, // from backend
      });
    }
  } catch (error: any) {
    toast.error(error.message || "Booking failed");
  }
};

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Class Schedule</h2>
        <p className="text-muted-foreground">Browse and book available yoga classes</p>
      </div>

      <div className="grid gap-4">
        {classes.map((classItem) => {
          const isBooked = bookedClassIds.includes(classItem._id);
          const isFull = classItem.booked >= classItem.capacity;

          return (
            <Card key={classItem._id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{classItem.name}</CardTitle>
                    <CardDescription className="flex flex-col gap-1 mt-2">
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {classItem.day}, {classItem.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {classItem.location}
                      </span>
                      {classItem.description && (
                        <span className="text-sm text-muted-foreground">{classItem.description}</span>
                      )}
                    </CardDescription>
                  </div>
                  <Badge variant={isFull ? 'secondary' : 'default'}>{classItem.level}</Badge>
                </div>
              </CardHeader>

              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Instructor: {classItem.instructorName}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {classItem.booked}/{classItem.capacity} spots filled
                    </p>
                  </div>

                  {/* <Button
                    onClick={() => handleBook(classItem._id, classItem.name)}
                    disabled={isFull || isBooked}
                  >
                    {isBooked ? 'Booked' : 'Book Class'}
                  </Button> */}
<Button
  onClick={() => handleBook(classItem._id, classItem.name)}
  disabled={isFull || isBooked} // Only disable fully booked classes or already booked
>
  {isBooked ? "Booked" : "Book Class"}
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