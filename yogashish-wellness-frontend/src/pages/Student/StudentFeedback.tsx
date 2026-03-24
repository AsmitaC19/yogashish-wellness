// import { useState } from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Textarea } from '@/components/ui/textarea';
// // import { Label } from '@/components/ui/label';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { Star } from 'lucide-react';
// import { toast } from 'sonner';

// const StudentFeedback = () => {
//   const [rating, setRating] = useState(0);
//   const [hoveredRating, setHoveredRating] = useState(0);
//   const [selectedClass, setSelectedClass] = useState('');
//   const [feedback, setFeedback] = useState('');

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     toast.success('Feedback submitted successfully!');
//     setRating(0);
//     setSelectedClass('');
//     setFeedback('');
//   };

//   return (
//       <div className="space-y-6 max-w-2xl">
//         <div>
//           <h2 className="text-3xl font-bold text-foreground">Submit Feedback</h2>
//           <p className="text-muted-foreground">Help us improve your experience</p>
//         </div>

//         <Card>
//           <CardHeader>
//             <CardTitle>Rate Your Class</CardTitle>
//             <CardDescription>Share your thoughts on recent classes</CardDescription>
//           </CardHeader>
//           <CardContent>
//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div className="space-y-2">
//                 {/* <Label htmlFor="class">Select Class</Label> */}
//                 <Select value={selectedClass} onValueChange={setSelectedClass}>
//                   <SelectTrigger id="class">
//                     <SelectValue placeholder="Choose a class" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="hatha">Hatha Yoga - Nov 2</SelectItem>
//                     <SelectItem value="vinyasa">Vinyasa Flow - Nov 3</SelectItem>
//                     <SelectItem value="power">Power Yoga - Nov 4</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div className="space-y-2">
//                 {/* <Label>Rating</Label> */}
//                 <div className="flex gap-2">
//                   {[1, 2, 3, 4, 5].map((star) => (
//                     <button
//                       key={star}
//                       type="button"
//                       onClick={() => setRating(star)}
//                       onMouseEnter={() => setHoveredRating(star)}
//                       onMouseLeave={() => setHoveredRating(0)}
//                       className="transition-transform hover:scale-110"
//                     >
//                       <Star
//                         className={`h-8 w-8 ${
//                           star <= (hoveredRating || rating)
//                             ? 'fill-accent text-accent'
//                             : 'text-muted-foreground'
//                         }`}
//                       />
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 {/* <Label htmlFor="feedback">Your Feedback</Label> */}
//                 <Textarea
//                   id="feedback"
//                   placeholder="Share your experience..."
//                   value={feedback}
//                   onChange={(e) => setFeedback(e.target.value)}
//                   rows={5}
//                 />
//               </div>

//               <Button type="submit" className="w-full">
//                 Submit Feedback
//               </Button>
//             </form>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader>
//             <CardTitle>Previous Feedback</CardTitle>
//             <CardDescription>Your recent reviews</CardDescription>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-4">
//               <div className="border-b pb-4">
//                 <div className="flex items-center justify-between mb-2">
//                   <p className="font-medium">Hatha Yoga</p>
//                   <div className="flex">
//                     {[1, 2, 3, 4, 5].map((star) => (
//                       <Star key={star} className="h-4 w-4 fill-accent text-accent" />
//                     ))}
//                   </div>
//                 </div>
//                 <p className="text-sm text-muted-foreground">
//                   Great class! The instructor was very helpful and patient.
//                 </p>
//                 <p className="text-xs text-muted-foreground mt-1">Nov 2, 2025</p>
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//   );
// };

// export default StudentFeedback;



// import { useState, useEffect } from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Textarea } from '@/components/ui/textarea';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { Star } from 'lucide-react';
// import { toast } from 'sonner';

// interface Feedback {
//   _id: string;
//   studentName: string;
//   className: string;
//   rating: number;
//   comment: string;
//   createdAt: string;
// }

// const StudentFeedback = ({ studentName, instructorId }: { studentName: string; instructorId: string }) => {
//   const [rating, setRating] = useState(0);
//   const [hoveredRating, setHoveredRating] = useState(0);
//   const [selectedClass, setSelectedClass] = useState('');
//   const [comment, setComment] = useState('');
//   const [previousFeedback, setPreviousFeedback] = useState<Feedback[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [data, setData] = useState(null);


//   // Fetch previous feedback for this instructor
//   useEffect(() => {
//  fetch("http://localhost:5000/api/dashboard")
//       .then((res) => res.json())
//       .then(setData)
//        .catch((err) => console.error(err));

       
// console.log("data===========",data);

//     const fetchFeedback = async () => {
//       try {
//         const res = await fetch(`http://localhost:5000/api/feedback/instructor/${instructorId}`);
//         if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
//         const data = await res.json();
//         console.log("data========",data);
//         setPreviousFeedback(data);
//       } catch (err) {
//         console.error('Failed to load feedback', err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (instructorId) fetchFeedback();
//   }, [instructorId]);

//   // Submit new feedback
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       const res = await fetch(`http://localhost:5000/api/feedback/instructor/${instructorId}`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           studentName,
//           className: selectedClass,
//           rating,
//           comment,
//         }),
//       });

//       if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
//       const newFeedback = await res.json();
//       setPreviousFeedback([newFeedback, ...previousFeedback]);
//       toast.success('Feedback submitted successfully!');
//       setRating(0);
//       setSelectedClass('');
//       setComment('');
//     } catch (err) {
//       console.error('Failed to submit feedback', err);
//       toast.error('Failed to submit feedback');
//     }
//   };

//   return (
//     <div className="space-y-6 max-w-2xl">
//       <div>
//         <h2 className="text-3xl font-bold text-foreground">Submit Feedback</h2>
//         <p className="text-muted-foreground">Help us improve your experience</p>
//       </div>

//       <Card>
//         <CardHeader>
//           <CardTitle>Rate Your Class</CardTitle>
//           <CardDescription>Share your thoughts on recent classes</CardDescription>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit} className="space-y-6">
//             <Select value={selectedClass} onValueChange={setSelectedClass}>
//               <SelectTrigger>
//                 <SelectValue placeholder="Choose a class" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="hatha">Hatha Yoga - Nov 2</SelectItem>
//                 <SelectItem value="vinyasa">Vinyasa Flow - Nov 3</SelectItem>
//                 <SelectItem value="power">Power Yoga - Nov 4</SelectItem>
//               </SelectContent>
//             </Select>

//             <div className="flex gap-2">
//               {[1, 2, 3, 4, 5].map((star) => (
//                 <button
//                   key={star}
//                   type="button"
//                   onClick={() => setRating(star)}
//                   onMouseEnter={() => setHoveredRating(star)}
//                   onMouseLeave={() => setHoveredRating(0)}
//                   className="transition-transform hover:scale-110"
//                 >
//                   <Star
//                     className={`h-8 w-8 ${
//                       star <= (hoveredRating || rating) ? 'fill-accent text-accent' : 'text-muted-foreground'
//                     }`}
//                   />
//                 </button>
//               ))}
//             </div>

//             <Textarea
//               placeholder="Share your experience..."
//               value={comment}
//               onChange={(e) => setComment(e.target.value)}
//               rows={5}
//             />

//             <Button type="submit" className="w-full">
//               Submit Feedback
//             </Button>
//           </form>
//         </CardContent>
//       </Card>

//       <Card>
//         <CardHeader>
//           <CardTitle>Previous Feedback</CardTitle>
//           <CardDescription>Your recent reviews</CardDescription>
//         </CardHeader>
//         <CardContent>
//           {loading ? (
//             <p className="text-muted-foreground">Loading feedback...</p>
//           ) : previousFeedback.length === 0 ? (
//             <p className="text-muted-foreground">No feedback submitted yet.</p>
//           ) : (
//             previousFeedback.map((fb) => (
//               <div key={fb._id} className="border-b pb-4 mb-2">
//                 <div className="flex items-center justify-between mb-1">
//                   <p className="font-medium">{fb.className}</p>
//                   <div className="flex">
//                     {[...Array(5)].map((_, i) => (
//                       <Star
//                         key={i}
//                         className={`h-4 w-4 ${i < fb.rating ? 'fill-accent text-accent' : 'text-muted-foreground'}`}
//                       />
//                     ))}
//                   </div>
//                 </div>
//                 <p className="text-sm text-muted-foreground">{fb.comment}</p>
//                 <p className="text-xs text-muted-foreground mt-1">
//                   {new Date(fb.createdAt).toLocaleDateString()}
//                 </p>
//               </div>
//             ))
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default StudentFeedback;









// ++++++++++++++
// import { useState, useEffect } from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Textarea } from '@/components/ui/textarea';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { Star } from 'lucide-react';
// import { toast } from 'sonner';

// interface Feedback {
//   _id: string;
//   studentName: string;
//   className: string;
//   rating: number;
//   comment: string;
//   createdAt: string;
// }

// interface StudentFeedbackProps {
//   studentName: string;
//   instructorId: string;
// }

// type YogaClass = {
//   _id: number;
//   name: string;
//   day:string;
//   time: string;
//   instructorId: string; 
//   level: string;
//   capacity: number;
//   booked: number;
//   location: string;
//   registeredStudents:number;
// }



// const StudentFeedback = ({ studentName,  }: StudentFeedbackProps) => {
//   const [rating, setRating] = useState(0);
//   const [hoveredRating, setHoveredRating] = useState(0);
//   const [selectedClass, setSelectedClass] = useState('');
//   const [comment, setComment] = useState('');
//   const [previousFeedback, setPreviousFeedback] = useState<Feedback[]>([]);
//   const [loading, setLoading] = useState(false);



// const [classes, setClasses] = useState<YogaClass[]>([]);
// const [classesLoading, setClassesLoading] = useState(false);

//   const [instructorId, setInstructorId] = useState(0);



//   // Fetch previous feedback
//   // useEffect(() => {
//   //   if (!instructorId) return;

//   //   const fetchFeedback = async () => {
//   //     setLoading(true);
//   //     try {
//   //       const res = await fetch(
//   //         `http://localhost:5000/api/feedback/instructor/${instructorId}`
//   //       );

//   //       if (!res.ok) {
//   //         throw new Error(`HTTP error! status: ${res.status}`);
//   //       }

//   //       const data: Feedback[] = await res.json();
//   //       setPreviousFeedback(data);
//   //     } catch (error) {
//   //       console.error('Failed to load feedback', error);
//   //       toast.error('Failed to load feedback');
//   //     } finally {
//   //       setLoading(false);
//   //     }
//   //   };

//   //   fetchFeedback();
//   // }, [instructorId]);
  

// useEffect(() => {
//   const fetchClasses = async () => {
//     setClassesLoading(true);
//     try {
//       const res = await fetch('http://localhost:5000/api/classes');
//       if (!res.ok) {
//         throw new Error('Failed to fetch classes');
//       }
//       const data: YogaClass[] = await res.json();
//             console.log('res========+===',data);
   
//       setClasses(data);
//     } catch (error) {
//       console.error(error);
//       toast.error('Failed to load classes');
//     } finally {
//       setClassesLoading(false);
//     }
//   };

//   fetchClasses();
// }, []);



//   // Submit new feedback
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!selectedClass || rating === 0 || !comment.trim()) {
//       toast.error('Please select a class, rating, and add a comment');
//       return;
//     }

//     try {
//       const res = await fetch(
//         `http://localhost:5000/api/feedback/instructor/${instructorId}`,
//         {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           // body: JSON.stringify({
//           //   studentName,
//           //   className: selectedClass,
//           //   rating,
//           //   comment,
//           // }),
//           body: JSON.stringify({
//   studentName,
//   classId: selectedClass, // instead of className
//   rating,
//   comment,
// }),
//         }
//       );

//       if (!res.ok) {
//         throw new Error(`HTTP error! status: ${res.status}`);
//       }

//       const newFeedback: Feedback = await res.json();
//       setPreviousFeedback((prev) => [newFeedback, ...prev]);

//       toast.success('Feedback submitted successfully!');

//       // Reset form
//       setRating(0);
//       setHoveredRating(0);
//       setSelectedClass('');
//       setComment('');
//     } catch (error) {
//       console.error('Failed to submit feedback', error);
//       toast.error('Failed to submit feedback');
//     }
//   };

//   return (
//     <div className="space-y-6 max-w-2xl">
//       <div>
//         <h2 className="text-3xl font-bold text-foreground">Submit Feedback</h2>
//         <p className="text-muted-foreground">Help us improve your experience</p>
//       </div>

//       <Card>
//         <CardHeader>
//           <CardTitle>Rate Your Class</CardTitle>
//           <CardDescription>Share your thoughts on recent classes</CardDescription>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* <Select value={selectedClass} onValueChange={setSelectedClass}>
//               <SelectTrigger>
//                 <SelectValue placeholder="Choose a class" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="hatha">Hatha Yoga - Nov 2</SelectItem>
//                 <SelectItem value="vinyasa">Vinyasa Flow - Nov 3</SelectItem>
//                 <SelectItem value="power">Power Yoga - Nov 4</SelectItem>
//               </SelectContent>
//             </Select> */}
//             <Select value={selectedClass} onValueChange={setSelectedClass}>
//   <SelectTrigger>
//     <SelectValue
//       placeholder={classesLoading ? 'Loading classes...' : 'Choose a class'}
//     />
//   </SelectTrigger>

//   <SelectContent>
//     {classes.length === 0 && !classesLoading && (
//       <SelectItem value="no-classes" disabled>
//         No classes available
//       </SelectItem>
//     )}

//     {classes.map((cls) => (
//       <SelectItem key={cls._id} value={cls._id}>
//         {cls.name} – {new Date(cls.day).toLocaleDateString()}–{cls.time}
//       </SelectItem>
//     ))}
//   </SelectContent>
// </Select>


//             <div className="flex gap-2">
//               {[1, 2, 3, 4, 5].map((star) => (
//                 <button
//                   key={star}
//                   type="button"
//                   onClick={() => setRating(star)}
//                   onMouseEnter={() => setHoveredRating(star)}
//                   onMouseLeave={() => setHoveredRating(0)}
//                   className="transition-transform hover:scale-110"
//                 >
//                   <Star
//                     className={`h-8 w-8 ${
//                       star <= (hoveredRating || rating)
//                         ? 'fill-accent text-accent'
//                         : 'text-muted-foreground'
//                     }`}
//                   />
//                 </button>
//               ))}
//             </div>

//             <Textarea
//               placeholder="Share your experience..."
//               value={comment}
//               onChange={(e) => setComment(e.target.value)}
//               rows={5}
//             />

//             <Button type="submit" className="w-full">
//               Submit Feedback
//             </Button>
//           </form>
//         </CardContent>
//       </Card>

//       <Card>
//         <CardHeader>
//           <CardTitle>Previous Feedback</CardTitle>
//           <CardDescription>Your recent reviews</CardDescription>
//         </CardHeader>
//         <CardContent>
//           {loading ? (
//             <p className="text-muted-foreground">Loading feedback...</p>
//           ) : previousFeedback.length === 0 ? (
//             <p className="text-muted-foreground">No feedback submitted yet.</p>
//           ) : (
//             previousFeedback.map((fb) => (
//               <div key={fb._id} className="border-b pb-4 mb-2">
//                 <div className="flex items-center justify-between mb-1">
//                   <p className="font-medium">{fb.className}</p>
//                   <div className="flex">
//                     {[...Array(5)].map((_, i) => (
//                       <Star
//                         key={i}
//                         className={`h-4 w-4 ${
//                           i < fb.rating
//                             ? 'fill-accent text-accent'
//                             : 'text-muted-foreground'
//                         }`}
//                       />
//                     ))}
//                   </div>
//                 </div>
//                 <p className="text-sm text-muted-foreground">{fb.comment}</p>
//                 <p className="text-xs text-muted-foreground mt-1">
//                   {new Date(fb.createdAt).toLocaleDateString()}
//                 </p>
//               </div>
//             ))
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default StudentFeedback;





import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Star } from 'lucide-react';
import { toast } from 'sonner';
import {Spinner} from '@/components/ui/spinner';

interface Feedback {
  _id: string;
  name: string;
  className: string;
  instructorId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

interface StudentFeedbackProps {
  name: string;
}

type YogaClass = {
  _id: string;
  name: string;
  day: string;
  time: string;
  instructorId: string;
  level: string;
  capacity: number;
  booked: number;
  location: string;
  registeredStudents: number;
};



const StudentFeedback = () => {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [selectedClassId, setSelectedClassId] = useState('');
  const [comment, setComment] = useState('');
  const [previousFeedback, setPreviousFeedback] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(false);

  const [classes, setClasses] = useState<YogaClass[]>([]);
  const [classesLoading, setClassesLoading] = useState(false);

  // Get the instructorId from the selected class
  const selectedClass = classes.find((cls) => cls._id === selectedClassId);
  const instructorId = selectedClass?.instructorId || '';

   const student = JSON.parse(localStorage.getItem("user") || "{}");
  const studentName=student.name;

  const [submitLoading, setSubmitLoading] = useState(false);

  // Fetch classes
  useEffect(() => {
    const fetchClasses = async () => {
      setClassesLoading(true);
      try {
        const res = await fetch('http://localhost:5000/api/classes');
        if (!res.ok) throw new Error('Failed to fetch classes');
        const data: YogaClass[] = await res.json();
        setClasses(data);
      } catch (error) {
        console.error(error);
        toast.error('Failed to load classes');
      } finally {
        setClassesLoading(false);
      }
    };
    fetchClasses();
  }, []);

  // Fetch previous feedback for selected instructor
useEffect(() => {
      console.log('inst id',studentName);

  if (!studentName) return;

  const fetchFeedback = async () => {
    setLoading(true);
    console.log('inst id',studentName);
    try {
      const res = await fetch(
        `http://localhost:5000/api/feedback/instructor/${studentName}`
      );

      if (res.status === 404) {
        // No feedback yet, just clear previousFeedback
        setPreviousFeedback([]);
        return;
      }

      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

      const data: Feedback[] = await res.json();
      setPreviousFeedback(data);
    } catch (error) {
      console.error('Failed to load feedback', error);
      toast.error('Failed to load feedback');
    } finally {
      setLoading(false);
    }
  };

  fetchFeedback();
}, [studentName]);


  // Submit feedback
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!selectedClassId || rating === 0 || !comment.trim()) {
    toast.error('Please select a class, rating, and add a comment');
    return;
  }

  if (!selectedClass) {
    toast.error('Invalid class selected');
    return;
  }

  const className = selectedClass.name;
  const instructorId = selectedClass.instructorId;

  try {
    setSubmitLoading(true); // Start spinner

    const res = await fetch(`http://localhost:5000/api/feedback/instructor/${instructorId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studentName,
        className,
        rating,
        comment,
      }),
    });

    if (!res.ok) {
      const errMsg = await res.text();
      throw new Error(`Failed to submit feedback: ${errMsg}`);
    }

    const newFeedback: Feedback = await res.json();
    setPreviousFeedback((prev) => [newFeedback, ...prev]);
    toast.success('Feedback submitted successfully!');

    // Reset form
    setRating(0);
    setHoveredRating(0);
    setSelectedClassId('');
    setComment('');
  } catch (error) {
    console.error('Failed to submit feedback', error);
    toast.error('Failed to submit feedback');
  } finally {
    setSubmitLoading(false); // Stop spinner
  }
};



  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Submit Feedback</h2>
        <p className="text-muted-foreground">Help us improve your experience</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Rate Your Class</CardTitle>
          <CardDescription>Share your thoughts on recent classes</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Select value={selectedClassId} onValueChange={setSelectedClassId}>
              <SelectTrigger>
                <SelectValue placeholder={classesLoading ? 'Loading classes...' : 'Choose a class'} />
              </SelectTrigger>
              <SelectContent>
                {classes.length === 0 && !classesLoading && (
                  <SelectItem value="no-classes" disabled>
                    No classes available
                  </SelectItem>
                )}
                {classes.map((cls) => (
                  <SelectItem key={cls._id} value={cls._id}>
                    {cls.name} – {(cls.day)} – {cls.time}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    className={`h-8 w-8 ${
                      star <= (hoveredRating || rating) ? 'fill-accent text-accent' : 'text-muted-foreground'
                    }`}
                  />
                </button>
              ))}
            </div>

            <Textarea
              placeholder="Share your experience..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={5}
            />

           <Button
  type="submit"
  className="w-full flex justify-center items-center gap-2"
  disabled={submitLoading || !selectedClass || !rating || !comment}
>
  {submitLoading && <Spinner />}
  {submitLoading ? 'Submitting...' : 'Submit Feedback'}
</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Previous Feedback</CardTitle>
          <CardDescription>Your recent reviews</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Spinner />
          )  : previousFeedback.length === 0 ? (
            <p className="text-muted-foreground">No feedback submitted yet.</p>
          ) : (
            previousFeedback.map((fb) => (
              <div key={fb._id} className="border-b pb-4 mb-2">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-medium">{fb.className}</p>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < fb.rating ? 'fill-accent text-accent' : 'text-muted-foreground'}`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{fb.comment}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {new Date(fb.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default StudentFeedback;
