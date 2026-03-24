// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { CheckCircle, Circle } from 'lucide-react';

// const yogaPlan = {
//   level: 'Beginner',
//   duration: '8 weeks',
//   progress: 60,
//   goals: ['Improve flexibility', 'Build strength', 'Reduce stress'],
//   weeklySchedule: [
//     { day: 'Monday', class: 'Hatha Yoga', completed: true },
//     { day: 'Wednesday', class: 'Restorative Yoga', completed: true },
//     { day: 'Friday', class: 'Vinyasa Flow', completed: false },
//     { day: 'Saturday', class: 'Meditation', completed: false },
//   ],
//   recommendations: [
//     'Focus on breathing techniques',
//     'Practice Sun Salutations daily',
//     'Stay hydrated before and after classes',
//   ],
// };

// const YogaPlan = () => {
//   return (
//       <div className="space-y-6">
//         <div>
//           <h2 className="text-3xl font-bold text-foreground">Personalized Yoga Plan</h2>
//           <p className="text-muted-foreground">Your customized journey to wellness</p>
//         </div>

//         <div className="grid gap-4 md:grid-cols-2">
//           <Card>
//             <CardHeader>
//               <CardTitle>Plan Details</CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-2">
//               <div className="flex justify-between">
//                 <span className="text-sm text-muted-foreground">Level:</span>
//                 <Badge>{yogaPlan.level}</Badge>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-sm text-muted-foreground">Duration:</span>
//                 <span className="text-sm font-medium">{yogaPlan.duration}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-sm text-muted-foreground">Progress:</span>
//                 <span className="text-sm font-medium">{yogaPlan.progress}%</span>
//               </div>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader>
//               <CardTitle>Your Goals</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <ul className="space-y-2">
//                 {yogaPlan.goals.map((goal, index) => (
//                   <li key={index} className="flex items-center gap-2 text-sm">
//                     <CheckCircle className="h-4 w-4 text-primary" />
//                     {goal}
//                   </li>
//                 ))}
//               </ul>
//             </CardContent>
//           </Card>
//         </div>

//         <Card>
//           <CardHeader>
//             <CardTitle>Weekly Schedule</CardTitle>
//             <CardDescription>Recommended classes for this week</CardDescription>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-3">
//               {yogaPlan.weeklySchedule.map((item, index) => (
//                 <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
//                   <div className="flex items-center gap-3">
//                     {item.completed ? (
//                       <CheckCircle className="h-5 w-5 text-primary" />
//                     ) : (
//                       <Circle className="h-5 w-5 text-muted-foreground" />
//                     )}
//                     <div>
//                       <p className="font-medium">{item.day}</p>
//                       <p className="text-sm text-muted-foreground">{item.class}</p>
//                     </div>
//                   </div>
//                   <Badge variant={item.completed ? "default" : "secondary"}>
//                     {item.completed ? 'Completed' : 'Scheduled'}
//                   </Badge>
//                 </div>
//               ))}
//             </div>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader>
//             <CardTitle>Recommendations</CardTitle>
//             <CardDescription>Tips to enhance your practice</CardDescription>
//           </CardHeader>
//           <CardContent>
//             <ul className="space-y-2">
//               {yogaPlan.recommendations.map((tip, index) => (
//                 <li key={index} className="flex items-start gap-2 text-sm">
//                   <span className="text-primary mt-0.5">•</span>
//                   {tip}
//                 </li>
//               ))}
//             </ul>
//           </CardContent>
//         </Card>
//       </div>
//   );
// };

// export default YogaPlan;

// // import { useEffect, useState } from 'react';
// // import {
// //   Card,
// //   CardContent,
// //   CardDescription,
// //   CardHeader,
// //   CardTitle,
// // } from '@/components/ui/card';
// // import { Badge } from '@/components/ui/badge';
// // import { CheckCircle, Circle } from 'lucide-react';

// // /* =======================
// //    Types
// // ======================= */

// // interface WeeklyItem {
// //   day: string;
// //   className: string;
// //   completed: boolean;
// // }

// // interface YogaPlanData {
// //   level: string;
// //   duration: string;
// //   progress: number;
// //   goals: string[];
// //   weeklySchedule: WeeklyItem[];
// //   recommendations: string[];
// // }

// // /* =======================
// //    Component
// // ======================= */

// // const YogaPlan = ({ studentId }: { studentId: string }) => {
// //   const [plan, setPlan] = useState<YogaPlanData | null>(null);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState<string | null>(null);
// //       console.log('++++++++++++++++++++++');
// // studentId = JSON.parse(localStorage.getItem('user') || '{}').id;

// //               console.log('studentId=====',studentId);

// //   useEffect(() => {
// //     const fetchYogaPlan = async () => {
// //       try {
// //         const res = await fetch(
// //           `http://localhost:5000/api/student/${studentId}/yoga-plan1`
// //         );

// //         console.log('res======',res);
// //         if (!res.ok) {
// //           if (res.status === 404) {
// //             setPlan(null);
// //             return;
// //           }
// //           throw new Error(`HTTP error! status: ${res.status}`);
// //         }

// //         const data: YogaPlanData = await res.json();
// //         setPlan(data);
// //       } catch (err) {
// //         console.error('Failed to fetch yoga plan', err);
// //         setError('Failed to load yoga plan');
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     if (studentId) {
// //       fetchYogaPlan();
// //     }
// //   }, [studentId]);

// //   /* =======================
// //      UI States
// //   ======================= */

// //   if (loading) {
// //     return <p className="text-muted-foreground">Loading yoga plan...</p>;
// //   }

// //   if (error) {
// //     return <p className="text-destructive">{error}</p>;
// //   }

// //   if (!plan) {
// //     return <p className="text-muted-foreground">No yoga plan available</p>;
// //   }

// //   /* =======================
// //      Render
// //   ======================= */

// //   return (
// //     <div className="space-y-6">
// //       <div>
// //         <h2 className="text-3xl font-bold text-foreground">
// //           Personalized Yoga Plan
// //         </h2>
// //         <p className="text-muted-foreground">
// //           Your customized journey to wellness
// //         </p>
// //       </div>

// //       <div className="grid gap-4 md:grid-cols-2">
// //         <Card>
// //           <CardHeader>
// //             <CardTitle>Plan Details</CardTitle>
// //           </CardHeader>
// //           <CardContent className="space-y-2">
// //             <div className="flex justify-between">
// //               <span className="text-sm text-muted-foreground">Level:</span>
// //               <Badge>{plan.level}</Badge>
// //             </div>
// //             <div className="flex justify-between">
// //               <span className="text-sm text-muted-foreground">Duration:</span>
// //               <span className="text-sm font-medium">{plan.duration}</span>
// //             </div>
// //             <div className="flex justify-between">
// //               <span className="text-sm text-muted-foreground">Progress:</span>
// //               <span className="text-sm font-medium">{plan.progress}%</span>
// //             </div>
// //           </CardContent>
// //         </Card>

// //         <Card>
// //           <CardHeader>
// //             <CardTitle>Your Goals</CardTitle>
// //           </CardHeader>
// //           <CardContent>
// //             <ul className="space-y-2">
// //               {plan.goals.map((goal, index) => (
// //                 <li key={index} className="flex items-center gap-2 text-sm">
// //                   <CheckCircle className="h-4 w-4 text-primary" />
// //                   {goal}
// //                 </li>
// //               ))}
// //             </ul>
// //           </CardContent>
// //         </Card>
// //       </div>

// //       <Card>
// //         <CardHeader>
// //           <CardTitle>Weekly Schedule</CardTitle>
// //           <CardDescription>
// //             Recommended classes for this week
// //           </CardDescription>
// //         </CardHeader>
// //         <CardContent className="space-y-3">
// //           {plan.weeklySchedule.map((item, index) => (
// //             <div
// //               key={index}
// //               className="flex items-center justify-between p-3 border rounded-lg"
// //             >
// //               <div className="flex items-center gap-3">
// //                 {item.completed ? (
// //                   <CheckCircle className="h-5 w-5 text-primary" />
// //                 ) : (
// //                   <Circle className="h-5 w-5 text-muted-foreground" />
// //                 )}
// //                 <div>
// //                   <p className="font-medium">{item.day}</p>
// //                   <p className="text-sm text-muted-foreground">
// //                     {item.className}
// //                   </p>
// //                 </div>
// //               </div>
// //               <Badge variant={item.completed ? 'default' : 'secondary'}>
// //                 {item.completed ? 'Completed' : 'Scheduled'}
// //               </Badge>
// //             </div>
// //           ))}
// //         </CardContent>
// //       </Card>

// //       <Card>
// //         <CardHeader>
// //           <CardTitle>Recommendations</CardTitle>
// //           <CardDescription>
// //             Tips to enhance your practice
// //           </CardDescription>
// //         </CardHeader>
// //         <CardContent>
// //           <ul className="space-y-2">
// //             {plan.recommendations.map((tip, index) => (
// //               <li key={index} className="flex items-start gap-2 text-sm">
// //                 <span className="text-primary mt-0.5">•</span>
// //                 {tip}
// //               </li>
// //             ))}
// //           </ul>
// //         </CardContent>
// //       </Card>
// //     </div>
// //   );
// // };

// // export default YogaPlan;

// /////////////////////////

// // import { useEffect, useState } from 'react';
// // import {
// //   Card,
// //   CardContent,
// //   CardDescription,
// //   CardHeader,
// //   CardTitle,
// // } from '@/components/ui/card';
// // import { Badge } from '@/components/ui/badge';
// // import { CheckCircle, Circle } from 'lucide-react';

// // /* =======================
// //    Types
// // ======================= */

// // interface WeeklyItem {
// //   day: string;
// //   className: string;
// //   completed: boolean;
// // }

// // interface YogaPlanData {
// //   level: string;
// //   duration: string;
// //   progress: number;
// //   goals: string[];
// //   weeklySchedule: WeeklyItem[];
// //   recommendations: string[];
// // }

// // /* =======================
// //    Component
// // ======================= */

// // const YogaPlan = () => {
// //   const [studentId, setStudentId] = useState<string | null>(null);
// //   const [plan, setPlan] = useState<YogaPlanData | null>(null);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState<string | null>(null);

// //   /* =======================
// //      Get studentId from localStorage
// //   ======================= */
// //   useEffect(() => {
// //     const user = JSON.parse(localStorage.getItem('user') || '{}');
// //     if (user?.id) {
// //       setStudentId(user.id);
// //     } else {
// //       setError('Student not found');
// //       setLoading(false);
// //     }
// //   }, []);

// //   /* =======================
// //      Fetch Yoga Plan
// //   ======================= */
// //   useEffect(() => {
// //     if (!studentId) return;

// //     const fetchYogaPlan = async () => {
// //       try {
// //         const res = await fetch(
// //           `http://localhost:5000/api/student/${studentId}/yoga-plan1`
// //         );

// //         console.log('Response:', res);

// //         if (!res.ok) {
// //           if (res.status === 404) {
// //             setPlan(null);
// //             return;
// //           }
// //           throw new Error(`HTTP error! status: ${res.status}`);
// //         }

// //         const data: YogaPlanData = await res.json();
// //         console.log('Yoga Plan Data:', data);

// //         setPlan(data);
// //       } catch (err) {
// //         console.error('Failed to fetch yoga plan', err);
// //         setError('Failed to load yoga plan');
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchYogaPlan();
// //   }, [studentId]);

// //   /* =======================
// //      UI States
// //   ======================= */

// //   if (loading) {
// //     return <p className="text-muted-foreground">Loading yoga plan...</p>;
// //   }

// //   if (error) {
// //     return <p className="text-destructive">{error}</p>;
// //   }

// //   if (!plan) {
// //     return <p className="text-muted-foreground">No yoga plan available</p>;
// //   }

// //   /* =======================
// //      Render
// //   ======================= */

// //   return (
// //     <div className="space-y-6">
// //       <div>
// //         <h2 className="text-3xl font-bold text-foreground">
// //           Personalized Yoga Plan
// //         </h2>
// //         <p className="text-muted-foreground">
// //           Your customized journey to wellness
// //         </p>
// //       </div>

// //       <div className="grid gap-4 md:grid-cols-2">
// //         <Card>
// //           <CardHeader>
// //             <CardTitle>Plan Details</CardTitle>
// //           </CardHeader>
// //           <CardContent className="space-y-2">
// //             <div className="flex justify-between">
// //               <span className="text-sm text-muted-foreground">Level:</span>
// //               <Badge>{plan.level}</Badge>
// //             </div>
// //             <div className="flex justify-between">
// //               <span className="text-sm text-muted-foreground">Duration:</span>
// //               <span className="text-sm font-medium">{plan.duration}</span>
// //             </div>
// //             <div className="flex justify-between">
// //               <span className="text-sm text-muted-foreground">Progress:</span>
// //               <span className="text-sm font-medium">
// //                 {plan.progress}%
// //               </span>
// //             </div>
// //           </CardContent>
// //         </Card>

// //         <Card>
// //           <CardHeader>
// //             <CardTitle>Your Goals</CardTitle>
// //           </CardHeader>
// //           <CardContent>
// //             <ul className="space-y-2">
// //               {plan.goals.map((goal, index) => (
// //                 <li key={index} className="flex items-center gap-2 text-sm">
// //                   <CheckCircle className="h-4 w-4 text-primary" />
// //                   {goal}
// //                 </li>
// //               ))}
// //             </ul>
// //           </CardContent>
// //         </Card>
// //       </div>

// //       <Card>
// //         <CardHeader>
// //           <CardTitle>Weekly Schedule</CardTitle>
// //           <CardDescription>
// //             Recommended classes for this week
// //           </CardDescription>
// //         </CardHeader>
// //         <CardContent className="space-y-3">
// //           {plan.weeklySchedule.map((item, index) => (
// //             <div
// //               key={index}
// //               className="flex items-center justify-between p-3 border rounded-lg"
// //             >
// //               <div className="flex items-center gap-3">
// //                 {item.completed ? (
// //                   <CheckCircle className="h-5 w-5 text-primary" />
// //                 ) : (
// //                   <Circle className="h-5 w-5 text-muted-foreground" />
// //                 )}
// //                 <div>
// //                   <p className="font-medium">{item.day}</p>
// //                   <p className="text-sm text-muted-foreground">
// //                     {item.className}
// //                   </p>
// //                 </div>
// //               </div>
// //               <Badge variant={item.completed ? 'default' : 'secondary'}>
// //                 {item.completed ? 'Completed' : 'Scheduled'}
// //               </Badge>
// //             </div>
// //           ))}
// //         </CardContent>
// //       </Card>

// //       <Card>
// //         <CardHeader>
// //           <CardTitle>Recommendations</CardTitle>
// //           <CardDescription>
// //             Tips to enhance your practice
// //           </CardDescription>
// //         </CardHeader>
// //         <CardContent>
// //           <ul className="space-y-2">
// //             {plan.recommendations.map((tip, index) => (
// //               <li key={index} className="flex items-start gap-2 text-sm">
// //                 <span className="text-primary mt-0.5">•</span>
// //                 {tip}
// //               </li>
// //             ))}
// //           </ul>
// //         </CardContent>
// //       </Card>
// //     </div>
// //   );
// // };

// // export default YogaPlan;

// /////////////////////
// // import { useEffect, useState } from 'react';
// // import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
// // import { Badge } from '@/components/ui/badge';
// // import { CheckCircle, Circle } from 'lucide-react';
// // import { Button } from '@/components/ui/button';
// // import { toast } from 'sonner';

// // interface WeeklyItem {
// //   _id: string;
// //   day: string;
// //   className: string;
// //   completed: boolean;
// // }

// // interface YogaPlanData {
// //   level: string;
// //   duration: string;
// //   progress: number;
// //   goals: string[];
// //   weeklySchedule: WeeklyItem[];
// //   recommendations: string[];
// // }

// // const YogaPlan = () => {
// //   const [studentId, setStudentId] = useState<string | null>(null);
// //   const [plan, setPlan] = useState<YogaPlanData | null>(null);
// //       const user = JSON.parse(localStorage.getItem('user') || '{}');

// //   useEffect(() => {
// //     if (user?.id) setStudentId(user.id);
// //   }, []);

// //   useEffect(() => {
// //     if (!studentId) return;

// //     fetch(`http://localhost:5000/api/student/${studentId}/yoga-plan1`)
// //       .then((res) => res.json())
// //       .then((data) => {setPlan(data);
// //         console.log('ata====',data);
// //       });
// //   }, [studentId]);

// //     const fetchBookings = async () => {
// //       if (!user?.id) return;

// //       try {
// //         const res = await fetch(`http://localhost:5000/api/bookings/${user.id}`);
// //         if (!res.ok) throw new Error('Failed to fetch bookings');
// //         const data: Booking[] = await res.json();

// //         // Filter out cancelled bookings on page load
// //         setBookings(data.filter((b) => b.status !== 'cancelled'));
// //       } catch (err) {
// //         console.error(err);
// //         toast.error('Could not load bookings');
// //       }
// //     };

// //   const handleBook = async (classId: string) => {
// //   const res = await fetch(
// //     `http://localhost:5000/api/classes/book/${classId}`,
// //     {
// //       method: 'POST',
// //       headers: { 'Content-Type': 'application/json' },
// //       body: JSON.stringify({ studentId }),
// //     }
// //   );

// //   const data = await res.json();
// //   console.log('bookings', data);
// //   alert(data.message);
// // };

// // if (!plan) return <p className="text-muted-foreground">No yoga plan available</p>;

// //   return (
// //     <div className="space-y-6">
// //       <Card>
// //         <CardHeader>
// //           <CardTitle>Your Weekly Schedule</CardTitle>
// //           <CardDescription>Recommended classes for this week</CardDescription>
// //         </CardHeader>
// //         <CardContent>

// //          {plan.weeklySchedule && plan.weeklySchedule.length > 0 ? (
// //       plan.weeklySchedule.map((item) => (
// //             <div key={item._id} className="flex items-center justify-between p-3 border rounded-lg mb-2">
// //               <div className="flex items-center gap-3">
// //                 {item.completed ? <CheckCircle className="h-5 w-5 text-primary" /> : <Circle className="h-5 w-5 text-muted-foreground" />}
// //                 <div>
// //                   <p>{item.day}</p>
// //                   <p>{item.className}</p>
// //                 </div>
// //               </div>
// //               <Button size="sm" onClick={() => handleBook(item._id)}>Book</Button>
// //             </div>
// //           ))  ) : (
// //       <p>No classes scheduled this week</p>
// //     )}
// //         </CardContent>
// //       </Card>
// //     </div>
// //   );
// // };

// // export default YogaPlan;

// import { useEffect, useState } from "react";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
//   CardDescription,
// } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { toast } from "sonner";
// import { Membership } from "@/types/Admin";
// import { MembershipService } from "@/services/membership.service";
// import { UserMembershipService } from "@/services/userMembership.service";
// import { useSubscription } from "@/contexts/SubscriptionContext";

// const YogaPlan = () => {
//   const { currentPlan, setCurrentPlan } = useSubscription();
//   const [memberships, setMemberships] = useState<Membership[]>([]);
//   const [planExpired, setPlanExpired] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [pageLoading, setPageLoading] = useState(true);

//   const user = JSON.parse(localStorage.getItem("user") || "{}");
//   const USER_ID = user.id;

//   useEffect(() => {
//     loadData();
//   }, []);

//   const loadData = async () => {
//     try {
//       const [membershipRes, subscriptionRes] = await Promise.all([
//         MembershipService.getAll(),
//         UserMembershipService.getMySubscription(USER_ID),
//       ]);

//       setMemberships(membershipRes);

//       if (subscriptionRes) {
//         setCurrentPlan(subscriptionRes);
//         const isExpired =
//           new Date(subscriptionRes.endDate).getTime() < new Date().getTime();
//         setPlanExpired(isExpired);
//       } else {
//         setCurrentPlan(null);
//         setPlanExpired(false);
//       }
//     } catch (err) {
//       toast.error("Failed to load plans");
//     } finally {
//       setPageLoading(false);
//     }
//   };

//   const handleSubscribe = async (membershipId: string) => {
//     try {
//       setLoading(true);
//       await UserMembershipService.subscribe(membershipId, USER_ID);
//       toast.success("Subscription successful!");
//       loadData();
//     // eslint-disable-next-line @typescript-eslint/no-explicit-any
//     } catch (err: any) {
//       toast.error(err.message || "Subscription failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (pageLoading) {
//     return <div className="text-center py-10">Loading plans...</div>;
//   }

//   return (
//     <div className="space-y-8">
//       <div>
//         <h2 className="text-3xl font-bold">Yoga Membership Plans</h2>
//         <p className="text-muted-foreground">
//           Choose the plan that fits your practice
//         </p>
//       </div>

//       {/* Current Plan Section */}
//       {currentPlan && (
//         <Card
//           className={
//             planExpired
//               ? "border-red-500 bg-red-50"
//               : "border-green-500 bg-green-50"
//           }
//         >
//           <CardHeader>
//             <CardTitle>
//               {planExpired ? "Your plan has expired" : "Your Active Plan"}
//             </CardTitle>
//             <CardDescription>{currentPlan.membershipId.name}</CardDescription>
//           </CardHeader>

//           <CardContent className="space-y-2">
//             <p>
//               Valid Till:{" "}
//               <span className="font-medium">
//                 {new Date(currentPlan.endDate).toLocaleDateString()}
//               </span>
//             </p>

//             <p>
//               Classes Remaining:{" "}
//               <span className="font-medium">
//                 {currentPlan.remainingClasses === "unlimited"
//                   ? "Unlimited"
//                   : currentPlan.remainingClasses}
//               </span>
//             </p>

//             <Badge
//               className={planExpired ? "bg-red-600" : "bg-green-600"}
//             >
//               {planExpired ? "Expired" : "Active"}
//             </Badge>
//           </CardContent>
//         </Card>
//       )}

//       {/* Plans Grid */}
//       <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//         {memberships.map((membership) => {
//           const isCurrent = currentPlan?.membershipId?._id === membership._id;

//           return (
//             <Card key={membership._id}>
//               <CardHeader>
//                 <div className="flex items-start justify-between">
//                   <div>
//                     <CardTitle>{membership.name}</CardTitle>
//                     <CardDescription className="mt-2">
//                       Rs {membership.price}/{membership.duration}
//                     </CardDescription>
//                   </div>
//                   {isCurrent && !planExpired && <Badge>Current</Badge>}
//                 </div>
//               </CardHeader>

//               <CardContent className="space-y-4">
//                 <p className="text-sm text-muted-foreground">
//                   {membership.description}
//                 </p>

//                 <p className="text-sm font-medium">
//                   {typeof membership.classes === "number"
//                     ? `${membership.classes} ${
//                         membership.classes === 1 ? "class" : "classes"
//                       } per day/${membership.duration}`
//                     : "Unlimited classes"}
//                 </p>

//                 {isCurrent && !planExpired ? (
//                   <Button disabled className="w-full">
//                     Active Plan
//                   </Button>
//                 ) : (
//                   <Button
//                     className="w-full"
//                     onClick={() => handleSubscribe(membership._id)}
//                     disabled={loading}
//                   >
//                     {isCurrent && planExpired
//                       ? "Renew Plan"
//                       : currentPlan
//                       ? "Upgrade Plan"
//                       : "Subscribe"}
//                   </Button>
//                 )}
//               </CardContent>
//             </Card>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default YogaPlan;

//////////////////////////////////////////////////////

// import { useEffect, useState } from "react";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
//   CardDescription,
// } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { toast } from "sonner";
// import { Membership } from "@/types/Admin";
// import { MembershipService } from "@/services/membership.service";
// import { UserMembershipService } from "@/services/userMembership.service";
// import { useSubscription } from "@/contexts/SubscriptionContext";
// import {
//   PayPalScriptProvider,
//   PayPalButtons,
// } from "@paypal/react-paypal-js";

// const YogaPlan = () => {
//   const { currentPlan, setCurrentPlan } = useSubscription();
//   const [memberships, setMemberships] = useState<Membership[]>([]);
//   const [planExpired, setPlanExpired] = useState(false);
//   const [pageLoading, setPageLoading] = useState(true);
//   const [processingId, setProcessingId] = useState<string | null>(null);

//   const user = JSON.parse(localStorage.getItem("user") || "{}");
//   const USER_ID = user.id;

//   useEffect(() => {
//     loadData();
//   }, []);

//   const loadData = async () => {
//     try {
//       const [membershipRes, subscriptionRes] = await Promise.all([
//         MembershipService.getAll(),
//         UserMembershipService.getMySubscription(USER_ID),
//       ]);

//       setMemberships(membershipRes);
//       console.log('member',membershipRes);

//       if (subscriptionRes) {
//         setCurrentPlan(subscriptionRes);
//         const isExpired =
//           new Date(subscriptionRes.endDate).getTime() < new Date().getTime();
//         setPlanExpired(isExpired);
//       } else {
//         setCurrentPlan(null);
//         setPlanExpired(false);
//       }
//     } catch (err) {
//       toast.error("Failed to load plans");
//     } finally {
//       setPageLoading(false);
//     }
//   };

//   if (pageLoading) {
//     return <div className="text-center py-10">Loading plans...</div>;
//   }

//   return (
//     <PayPalScriptProvider
//   options={{
//     clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID,
//     currency: "USD",
//   }}
// >
//       <div className="space-y-8">
//         <div>
//           <h2 className="text-3xl font-bold">Yoga Membership Plans</h2>
//           <p className="text-muted-foreground">
//             Choose the plan that fits your practice
//           </p>
//         </div>

//         {/* Current Plan */}
//         {currentPlan && (
//           <Card
//             className={
//               planExpired
//                 ? "border-red-500 bg-red-50"
//                 : "border-green-500 bg-green-50"
//             }
//           >
//             <CardHeader>
//               <CardTitle>
//                 {planExpired ? "Your plan has expired" : "Your Active Plan"}
//               </CardTitle>
//               <CardDescription>
//                 {currentPlan.membershipId.name}
//               </CardDescription>
//             </CardHeader>

//             <CardContent className="space-y-2">
//               <p>
//                 Valid Till:{" "}
//                 <span className="font-medium">
//                   {new Date(currentPlan.endDate).toLocaleDateString()}
//                 </span>
//               </p>

//               <Badge className={planExpired ? "bg-red-600" : "bg-green-600"}>
//                 {planExpired ? "Expired" : "Active"}
//               </Badge>
//             </CardContent>
//           </Card>
//         )}

//         {/* Plans */}
//         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-start">
//           {memberships.map((membership) => {
//             const isCurrent =
//               currentPlan?.membershipId?._id === membership._id;

//               const hasActivePlan = currentPlan && !planExpired;

//             return (
//               <Card key={membership._id} className="max-w-xs w-full">
//                 <CardHeader>
//                   <div className="flex items-start justify-between">
//                     <div>
//                       <CardTitle>{membership.name}</CardTitle>
//                       <CardDescription className="mt-2">
//                         $ {membership.price}/{membership.duration}
//                       </CardDescription>
//                     </div>
//                     {isCurrent && !planExpired && <Badge>Current</Badge>}
//                   </div>
//                 </CardHeader>

//                 <CardContent className="space-y-4">
//                   <p className="text-sm text-muted-foreground">
//                     {membership.description}
//                   </p>

//                   {/* If Active Plan */}
//                  {hasActivePlan ? (
//   <Button disabled className="w-full">
//     {isCurrent ? "Active Plan" : "Another plan already active"}
//   </Button>
// ) : (                    <>
//                       {/* Show PayPal Button */}
//                       {processingId === membership._id ? (
//                         <div className="text-center text-sm text-muted-foreground">
//                           Processing payment...
//                         </div>
//                       ) : (
//                         <PayPalButtons
//                           style={{ layout: "vertical" }}
//                        createOrder={(data, actions) => {
//     return fetch("http://localhost:5000/api/payment/create-order", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ membershipId: membership._id }),
//     })
//       .then((res) => res.json())
//       .then((data) => data.id);
//   }}
//                            onApprove={(data, actions) => {
//     return fetch("http://localhost:5000/api/payment/capture-order", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         orderId: data.orderID,
//         membershipId: membership._id,
//         userId: USER_ID,
//       }),
//     })
//       .then((res) => res.json())
//       .then((result) => {
//         toast.success("Payment Successful & Subscription Activated!");
//         setProcessingId(null);
//         loadData();
//       })
//       .catch((err) => {
//         toast.error("Payment capture failed");
//         setProcessingId(null);
//       });
//   }}
//                           onError={() => {
//                             toast.error("Payment failed");
//                             setProcessingId(null);
//                           }}
//                         />
//                       )}
//                     </>
//                   )}
//                 </CardContent>
//               </Card>
//             );
//           })}
//         </div>
//       </div>
//     </PayPalScriptProvider>
//   );
// };

// export default YogaPlan;

/////////////////////////////////////////

// import { useEffect, useState } from "react";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
//   CardDescription,
// } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { toast } from "sonner";
// import { Membership } from "@/types/Admin";
// import { MembershipService } from "@/services/membership.service";
// import { UserMembershipService } from "@/services/userMembership.service";
// import { useSubscription } from "@/contexts/SubscriptionContext";
// import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

// const YogaPlan = () => {
//   const { currentPlan, setCurrentPlan } = useSubscription();
//   const [memberships, setMemberships] = useState<Membership[]>([]);
//   const [planExpired, setPlanExpired] = useState(false);
//   const [pageLoading, setPageLoading] = useState(true);
//   const [processingId, setProcessingId] = useState<string | null>(null);
//   const [upgradeMembership, setUpgradeMembership] = useState<Membership | null>(null);

//   const user = JSON.parse(localStorage.getItem("user") || "{}");
//   const USER_ID = user?.id;

//   useEffect(() => {
//     loadData();
//   }, []);

//   const loadData = async () => {
//     try {
//       const [membershipRes, subscriptionRes] = await Promise.all([
//         MembershipService.getAll(),
//         USER_ID ? UserMembershipService.getMySubscription(USER_ID) : Promise.resolve(null),
//       ]);

//       setMemberships(membershipRes || []);

//       if (subscriptionRes) {
//         setCurrentPlan(subscriptionRes);
//         const isExpired = new Date(subscriptionRes.endDate).getTime() < Date.now();
//         setPlanExpired(isExpired);
//       } else {
//         setCurrentPlan(null);
//         setPlanExpired(false);
//       }
//     } catch (err) {
//       toast.error("Failed to load plans");
//     } finally {
//       setPageLoading(false);
//     }
//   };

//   if (pageLoading) {
//     return <div className="text-center py-10">Loading plans...</div>;
//   }

//   const hasActivePlan = currentPlan && !planExpired;

//   const getRemainingValue = () => {
//     if (!currentPlan || planExpired) return 0;
//     const now = Date.now();
//     const start = new Date(currentPlan.startDate).getTime();
//     const end = new Date(currentPlan.endDate).getTime();
//     const totalDays = (end - start) / (1000 * 60 * 60 * 24);
//     const usedDays = (now - start) / (1000 * 60 * 60 * 24);
//     const remainingValue = ((totalDays - usedDays) / totalDays) * currentPlan.membershipId.price;
//     return remainingValue > 0 ? remainingValue : 0;
//   };

//   const remainingValue = getRemainingValue();

//   return (
//     <PayPalScriptProvider
//       options={{
//         clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID || "",
//         currency: "USD",
//       }}
//     >
//       <div className="space-y-8">
//         <div>
//           <h2 className="text-3xl font-bold">Yoga Membership Plans</h2>
//           <p className="text-muted-foreground">
//             Choose the plan that fits your practice
//           </p>
//         </div>

//         {currentPlan && (
//           <Card className={planExpired ? "border-red-500 bg-red-50" : "border-green-500 bg-green-50"}>
//             <CardHeader>
//               <CardTitle>{planExpired ? "Your plan has expired" : "Your Active Plan"}</CardTitle>
//               <CardDescription>{currentPlan.membershipId.name}</CardDescription>
//             </CardHeader>
//             <CardContent className="space-y-2">
//               <p>
//                 Valid Till:{" "}
//                 <span className="font-medium">
//                   {new Date(currentPlan.endDate).toLocaleDateString()}
//                 </span>
//               </p>
//               <Badge className={planExpired ? "bg-red-600" : "bg-green-600"}>
//                 {planExpired ? "Expired" : "Active"}
//               </Badge>
//             </CardContent>
//           </Card>
//         )}

//         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-start auto-rows-max">
//           {memberships.map((membership) => {
//             const isCurrent = currentPlan?.membershipId?._id === membership._id;

//             const showUpgradeButton =
//               hasActivePlan &&
//               isCurrent &&
//               memberships.some((m) => m.price > currentPlan.membershipId.price);

//             const isSelectedUpgrade = upgradeMembership?._id === membership._id;

//             const priceToCharge =
//               isSelectedUpgrade && remainingValue
//                 ? membership.price - remainingValue
//                 : membership.price;

//             const canBuy = !hasActivePlan || isSelectedUpgrade;

//             return (
//               <Card key={membership._id} className="max-w-xs w-full flex flex-col">
//                 <CardHeader>
//                   <div className="flex items-start justify-between">
//                     <div>
//                       <CardTitle>{membership.name}</CardTitle>
//                       <CardDescription className="mt-2">
//                         ${priceToCharge.toFixed(2)} / {membership.duration}
//                       </CardDescription>
//                     </div>
//                     {isCurrent && !planExpired && <Badge>Current</Badge>}
//                   </div>
//                 </CardHeader>

//                 <CardContent className="space-y-4 flex-1">
//                   <p className="text-sm text-muted-foreground">{membership.description}</p>

//                   {showUpgradeButton && isCurrent && !planExpired && (
//                     <div className="space-y-2">
//                       {memberships
//                         .filter((m) => m.price > currentPlan.membershipId.price)
//                         .map((upgradePlan) => (
//                           <Button
//   key={upgradePlan._id}
//   onClick={() => setUpgradeMembership(upgradePlan)}
//   className="w-full whitespace-normal break-words"
// >
//   Upgrade to {upgradePlan.name}
// </Button>
//                         ))}
//                     </div>
//                   )}

//                   {isSelectedUpgrade && processingId === membership._id ? (
//                     <div className="text-center text-sm text-muted-foreground">
//                       Processing payment...
//                     </div>
//                   ) : isSelectedUpgrade ? (
//                     <PayPalButtons
//                       style={{ layout: "vertical" }}
//                       createOrder={() =>
//                         fetch("http://localhost:5000/api/payment/create-order", {
//                           method: "POST",
//                           headers: { "Content-Type": "application/json" },
//                           body: JSON.stringify({
//                             membershipId: membership._id,
//                             amount: priceToCharge.toFixed(2),
//                           }),
//                         })
//                           .then((res) => res.json())
//                           .then((data) => data.id)
//                       }
//                       onApprove={(data) => {
//                         setProcessingId(membership._id);
//                         return fetch("http://localhost:5000/api/payment/capture-order", {
//                           method: "POST",
//                           headers: { "Content-Type": "application/json" },
//                           body: JSON.stringify({
//                             orderId: data.orderID,
//                             membershipId: membership._id,
//                             userId: USER_ID,
//                             amount: priceToCharge.toFixed(2),
//                           }),
//                         })
//                           .then((res) => res.json())
//                           .then(() => {
//                             toast.success(
//                               `Payment Successful! You paid $${priceToCharge.toFixed(2)}`
//                             );
//                             setProcessingId(null);
//                             setUpgradeMembership(null);
//                             loadData();
//                           })
//                           .catch(() => {
//                             toast.error("Payment capture failed");
//                             setProcessingId(null);
//                           });
//                       }}
//                       onError={() => {
//                         toast.error("Payment failed");
//                         setProcessingId(null);
//                       }}
//                     />
//                   ) : (
//                     <Button disabled className="w-full">
//                       {isCurrent
//                         ? "Active Plan"
//                         : planExpired
//                         ? "Expired Plan"
//                         : "Select Plan"}
//                     </Button>
//                   )}
//                 </CardContent>
//               </Card>
//             );
//           })}
//         </div>
//       </div>
//     </PayPalScriptProvider>
//   );
// };

// export default YogaPlan;

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Membership } from "@/types/Admin";
import { MembershipService } from "@/services/membership.service";
import { UserMembershipService } from "@/services/userMembership.service";
import { useSubscription } from "@/contexts/SubscriptionContext";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

const YogaPlan = () => {
  const { currentPlan, setCurrentPlan } = useSubscription();
  const [memberships, setMemberships] = useState<Membership[]>([]);
  const [planExpired, setPlanExpired] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<Membership | null>(null);
  const [upgradeMembership, setUpgradeMembership] = useState<Membership | null>(
    null,
  );

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const USER_ID = user?.id;

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [membershipRes, subscriptionRes] = await Promise.all([
        MembershipService.getAll(),
        USER_ID
          ? UserMembershipService.getMySubscription(USER_ID)
          : Promise.resolve(null),
      ]);

      setMemberships(membershipRes || []);

      if (subscriptionRes) {
        setCurrentPlan(subscriptionRes);
        const expired =
          new Date(subscriptionRes.endDate).getTime() < Date.now();
        setPlanExpired(expired);
      } else {
        setCurrentPlan(null);
        setPlanExpired(false);
      }
    } catch (err) {
      toast.error("Failed to load plans");
    } finally {
      setPageLoading(false);
    }
  };

  if (pageLoading) {
    return <div className="text-center py-10">Loading plans...</div>;
  }

  const hasActivePlan = currentPlan && !planExpired;

  const getRemainingValue = () => {
    if (!currentPlan || planExpired) return 0;

    const now = Date.now();
    const start = new Date(currentPlan.startDate).getTime();
    const end = new Date(currentPlan.endDate).getTime();

    const totalDays = (end - start) / (1000 * 60 * 60 * 24);
    const usedDays = (now - start) / (1000 * 60 * 60 * 24);

    const remainingValue =
      ((totalDays - usedDays) / totalDays) * currentPlan.membershipId.price;

    return remainingValue > 0 ? remainingValue : 0;
  };

  const remainingValue = getRemainingValue();

  const handlePaymentSuccess = () => {
    toast.success("Payment Successful!");
    setSelectedPlan(null);
    setUpgradeMembership(null);
    setProcessingId(null);
    loadData();
  };
  

  return (
    <PayPalScriptProvider
      options={{
        clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID || "",
        currency: "USD",
      }}
    >
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl font-bold">Yoga Membership Plans</h2>
          <p className="text-muted-foreground">
            Choose the plan that fits your practice
          </p>
        </div>

        {/* ACTIVE / EXPIRED PLAN CARD */}
        {currentPlan && (
          <Card
            className={
              planExpired
                ? "border-red-500 bg-red-50"
                : "border-green-500 bg-green-50"
            }
          >
            <CardHeader>
              <CardTitle>
                {planExpired ? "Your plan has expired" : "Your Active Plan"}
              </CardTitle>
              <CardDescription>{currentPlan.membershipId.name}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-2">
              <p>
                Valid Till:{" "}
                <span className="font-medium">
                  {new Date(currentPlan.endDate).toLocaleDateString()}
                </span>
              </p>

              <Badge className={planExpired ? "bg-red-600" : "bg-green-600"}>
                {planExpired ? "Expired" : "Active"}
              </Badge>
            </CardContent>
          </Card>
        )}

        {/* MEMBERSHIP CARDS */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-start auto-rows-max">
          {memberships.map((membership) => {
            const isCurrent = currentPlan?.membershipId?._id === membership._id;

            const isLowerPlan =
              hasActivePlan &&
              membership.price < (currentPlan?.membershipId.price || 0);

            const higherPlans = memberships.filter(
              (m) => m.price > (currentPlan?.membershipId.price || 0),
            );

            const showUpgradeButton =
              hasActivePlan && isCurrent && higherPlans.length > 0;

            const isSelectedUpgrade = upgradeMembership?._id === membership._id;

            const isSelectedPlan = selectedPlan?._id === membership._id;

            const priceToCharge =
              isSelectedUpgrade && remainingValue
                ? membership.price - remainingValue
                : membership.price;

            return (
              <Card
                key={membership._id}
                className="max-w-xs w-full flex flex-col"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{membership.name}</CardTitle>
                      <CardDescription className="mt-2">
                        ${priceToCharge.toFixed(2)} / {membership.duration}
                      </CardDescription>
                    </div>

                    {isCurrent && hasActivePlan && <Badge>Current</Badge>}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4 flex-1">
                  <p className="text-sm text-muted-foreground">
                    {membership.description}
                  </p>

                  {/* UPGRADE BUTTON */}
                  {showUpgradeButton && (
                    <div className="space-y-2">
                      {higherPlans.map((upgradePlan) => (
                        <Button
                          key={upgradePlan._id}
                          onClick={() => setUpgradeMembership(upgradePlan)}
                          className="w-full"
                        >
                          Upgrade to {upgradePlan.name}
                        </Button>
                      ))}
                    </div>
                  )}
                  

                  {/* PAYPAL FOR UPGRADE */}
                  {isSelectedUpgrade && (
                    <PayPalButtons
                      style={{ layout: "vertical" }}
                      createOrder={() =>
                        fetch(
                          "http://localhost:5000/api/payment/create-order",
                          {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              membershipId: membership._id,
                              amount: priceToCharge.toFixed(2),
planName: membership.name,
                            }),
                          },
                        )
                          .then((res) => res.json())
                          .then((data) => data.id)
                      }
                      onApprove={async (data) => {
                        try {
                          await fetch(
                            "http://localhost:5000/api/payment/capture-order",
                            {
                              method: "POST",
                              headers: {
                                "Content-Type": "application/json",
                              },
                              body: JSON.stringify({
                                orderId: data.orderID,
                                membershipId: membership._id,
                                userId: USER_ID,
                                amount: membership.price,
                                planName:membership.name,
                              }),
                            },
                          );

                          handlePaymentSuccess();
                        } catch (error) {
                          toast.error("Payment capture failed");
                        }
                      }}
                    />
                  )}

                  {/* SELECT PLAN (WHEN NO ACTIVE PLAN) */}
                  {!hasActivePlan && !isSelectedPlan && (
                    <Button
                      className="w-full"
                      onClick={() => setSelectedPlan(membership)}
                    >
                      Select Plan
                    </Button>
                  )}

                  {/* PAYPAL BUTTON FOR NEW PLAN */}
                  {!hasActivePlan && isSelectedPlan && (
                    <PayPalButtons
                      style={{ layout: "vertical" }}
                      createOrder={() =>
                        fetch(
                          "http://localhost:5000/api/payment/create-order",
                          {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              membershipId: membership._id,
                              amount: membership.price,
                              planName: membership.name,
                            }),
                          },
                        )
                          .then((res) => res.json())
                          .then((data) => data.id)
                      }
                      onApprove={(data) =>
                        fetch(
                          "http://localhost:5000/api/payment/capture-order",
                          {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              orderId: data.orderID,
                              membershipId: membership._id,
                              userId: USER_ID,
                              amount: membership.price,
                              planName:membership.name,
                            }),
                          },
                        )
                          .then((res) => res.json())
                          .then(handlePaymentSuccess)
                      }
                    />
                  )}

                  {/* ACTIVE PLAN BUTTON */}
                  {/* {hasActivePlan && isCurrent && (
                    <Button disabled className="w-full">
                      Active Plan
                    </Button>
                  )} */}
                  {hasActivePlan && isCurrent && (
                    <Button disabled className="w-full">
                      Active Plan
                    </Button>
                  )}

                  {hasActivePlan && isLowerPlan && (
                    <Button disabled className="w-full">
                      Active Plan
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </PayPalScriptProvider>
  );
};

export default YogaPlan;
