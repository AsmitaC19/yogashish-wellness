// import { useEffect, useState } from 'react';
// import { useAuth } from '@/contexts/AuthContext';
// import Navbar from '@/components/Navbar';
// import { Card, CardContent } from '@/components/ui/card';
// import { BookOpen, Clock, TrendingUp, Award } from 'lucide-react';
// // import { supabase } from '../integrationssuperbase/client';
// // import ClassSchedule from '@/components/student/ClassSchedule';
// // import MyBookings from '@/components/student/MyBookings';
// // import MyYogaPlan from '@/components/student/MyYogaPlan';
// // import MembershipCard from '@/components/student/MembershipCard';
// // import RateClass from '@/components/student/RateClass';

// const StudentDashboard = () => {
//   const { user } = useAuth();
//   const [fullName, setFullName] = useState<string>('');

//   useEffect(() => {
//     // if (user?.id) {
//     //   supabase
//     //     .from('profiles')
//     //     .select('full_name')
//     //     .eq('user_id', user.id)
//     //     .maybeSingle()
//     //     .then(({ data }) => {
//     //       if (data?.full_name) setFullName(data.full_name);
//     //     });
//     // }
//   }, [user?.id]);

//   const stats = [
//     { label: 'Classes Attended', value: '0', icon: BookOpen, color: 'text-primary' },
//     { label: 'Hours Practiced', value: '0', icon: Clock, color: 'text-accent' },
//     { label: 'Current Streak', value: '0 days', icon: TrendingUp, color: 'text-primary' },
//     { label: 'Achievements', value: '0', icon: Award, color: 'text-accent' },
//   ];

//   return (
//     <div className="min-h-screen bg-background">
//       <Navbar />
      
//       <main className="pt-24 pb-12 px-4">
//         <div className="container max-w-6xl">
//           <div className="mb-8">
//             <h1 className="text-3xl font-serif font-semibold text-foreground mb-2">
//               Namaste, {fullName || user?.email?.split('@')[0] || 'Student'} 🙏
//             </h1>
//             <p className="text-muted-foreground">
//               Continue your journey towards inner peace and wellness.
//             </p>
//           </div>

//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
//             {stats.map((stat) => (
//               <Card key={stat.label} className="border-border">
//                 <CardContent className="p-6">
//                   <div className="flex items-center gap-3 mb-3">
//                     <div className={`${stat.color}`}>
//                       <stat.icon className="w-5 h-5" />
//                     </div>
//                   </div>
//                   <p className="text-2xl font-semibold text-foreground">{stat.value}</p>
//                   <p className="text-sm text-muted-foreground">{stat.label}</p>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>

//           <div className="grid md:grid-cols-2 gap-6 mb-6">
//             {/* <ClassSchedule />
//             <MyBookings /> */}
//           </div>

//           <div className="grid md:grid-cols-3 gap-6">
//             {/* <MembershipCard />
//             <MyYogaPlan />
//             <RateClass /> */}
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default StudentDashboard;


// import Navbar from '@/components/Navbar';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Calendar, BookOpen, FileText, TrendingUp } from 'lucide-react';

// const StudentDashboard = () => {
//   return (
//       <div className="min-h-screen bg-background">
//       <div className="space-y-6">
//         <div>
//           <h2 className="text-3xl font-bold text-foreground">Student Dashboard</h2>
//           <p className="text-muted-foreground">Welcome back to your yoga journey</p>
//         </div>

//         <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">Upcoming Classes</CardTitle>
//               <Calendar className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">5</div>
//               <p className="text-xs text-muted-foreground">This week</p>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">Active Bookings</CardTitle>
//               <BookOpen className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">3</div>
//               <p className="text-xs text-muted-foreground">Sessions booked</p>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">Completed Classes</CardTitle>
//               <TrendingUp className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">24</div>
//               <p className="text-xs text-muted-foreground">This month</p>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">Yoga Plan</CardTitle>
//               <FileText className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">Active</div>
//               <p className="text-xs text-muted-foreground">Beginner level</p>
//             </CardContent>
//           </Card>
//         </div>

//         <div className="grid gap-4 md:grid-cols-2">
//           <Card>
//             <CardHeader>
//               <CardTitle>Next Class</CardTitle>
//               <CardDescription>Your upcoming session</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-2">
//                 <p className="font-medium">Hatha Yoga - Beginner</p>
//                 <p className="text-sm text-muted-foreground">Today at 6:00 PM</p>
//                 <p className="text-sm text-muted-foreground">Instructor: Sarah Johnson</p>
//               </div>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader>
//               <CardTitle>Progress Summary</CardTitle>
//               <CardDescription>Your recent achievements</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-2">
//                 <p className="text-sm">🎯 10 days streak</p>
//                 <p className="text-sm">⭐ 5 classes this week</p>
//                 <p className="text-sm">💪 Level up to Intermediate</p>
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//       </div>
//   );
// };

// export default StudentDashboard;




import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, BookOpen, FileText, TrendingUp } from 'lucide-react';
import { getNextClassDate } from '@/utils/getNextClassDate';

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
  remainingClasses:number|string;
}

interface Progress {
  streak: number;
  classesThisWeek: number;
  levelUp: string;
}

const BACKEND_URL = 'http://localhost:5000';

const StudentDashboard = () => {
  const [upcomingClasses, setUpcomingClasses] = useState(0);
  const [activeBookings, setActiveBookings] = useState(0);
  const [completedClasses, setCompletedClasses] = useState(0);
  const [yogaPlan, setYogaPlan] = useState<YogaPlan>({ planName: '', status: '', remainingClasses:0});
  const [nextClass, setNextClass] = useState<NextClass | null>(null);
  const [progress, setProgress] = useState<Progress | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
const [upcomingClass, setUpcomingClass] = useState<NextClass | null>(null);
  const studentId = JSON.parse(localStorage.getItem('user') || '{}').id;
  console.log('student id', studentId);

  useEffect(() => {
    if (!studentId) {
      setError('Student ID is missing. Please log in.');
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        // Helper to fetch and parse JSON safely
        const fetchJson = async (endpoint: string) => {
          const res = await fetch(`${BACKEND_URL}/api/student/${studentId}/${endpoint}`);
          if (!res.ok) {
            console.warn(`Endpoint ${endpoint} returned ${res.status}`);
            return null; // Return null if endpoint missing
          }
          return await res.json();
        };

        const upcomingData = await fetchJson('upcoming-classes');
        const upcoming =  await fetchJson('upcoming-classes');
        console.log('upcoming',upcoming);
        const activeData = await fetchJson('active-bookings');
        const completedData = await fetchJson('completed-classes');
        const planData = await fetchJson('yoga-plan');
        const nextClassData = await fetchJson('next-class');
        const progressData = await fetchJson('progress');

        setUpcomingClasses(upcomingData?.count || 0);
setUpcomingClass(upcomingData?.nextClass || null);
        setActiveBookings(activeData?.count || 0);
        setCompletedClasses(completedData?.count || 0);
        setYogaPlan(planData || { status: '', level: '' });
        setNextClass(nextClassData || null);
        setProgress(progressData || null);

                console.log('activeData=====',activeData);
        console.log('completedData=====',completedData);

                console.log('planData=====',planData);

                        console.log('nextClassData=====',nextClassData);

                                console.log('progressData=====',progressData);

      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError(err.message || 'Failed to fetch dashboard data.');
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
        <div>
          <h2 className="text-3xl font-bold text-foreground">User Dashboard</h2>
          <p className="text-muted-foreground">Welcome back to your yoga journey</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Upcoming Classes</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{upcomingClasses}</div>
              <p className="text-xs text-muted-foreground">This week</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Bookings</CardTitle>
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
             <div className="text-2xl font-bold">{yogaPlan.planName || 'N/A'}</div>
<p className="text-xs text-muted-foreground">{yogaPlan.status || '-'}</p>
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
</p>  </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Next Class</CardTitle>
              <CardDescription>Your upcoming session</CardDescription>
            </CardHeader>
            <CardContent>
              {upcomingClass  ? (
                <div className="space-y-2">
                  <p className="font-medium">{upcomingClass.className}</p>
                                    <p className="text-sm text-muted-foreground"> {upcomingClass.day} -{" "}
                                                {getNextClassDate(upcomingClass.day)?.toLocaleDateString("en-US", {
                                                  year: "numeric",
                                                  month: "short",
                                                  day: "numeric",
                                                })}</p>
                  <p className="text-sm text-muted-foreground">{upcomingClass.time}</p>
                  <p className="text-sm text-muted-foreground">Instructor: {upcomingClass.instructorName}</p>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No upcoming class</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
