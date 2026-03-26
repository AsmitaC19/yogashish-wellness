import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";

interface Feedback {
  _id: string;
  name: string;
  className: string;
  instructorId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

interface YogaClass {
  _id: string;
  name: string;
  day: string;
  time: string;
  instructorId: string;
}

const StudentFeedback = () => {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [selectedClassId, setSelectedClassId] = useState("");
  const [comment, setComment] = useState("");
  const [previousFeedback, setPreviousFeedback] = useState<Feedback[]>([]);
  const [classes, setClasses] = useState<YogaClass[]>([]);
  const [classesLoading, setClassesLoading] = useState(false);
  const [loadingFeedback, setLoadingFeedback] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  const student = JSON.parse(localStorage.getItem("user") || "{}");
  const studentName = student.name;

  const selectedClass = classes.find((cls) => cls._id === selectedClassId);
  const instructorId = selectedClass?.instructorId || "";

  // Fetch available classes
  useEffect(() => {
    const fetchClasses = async () => {
      setClassesLoading(true);
      try {
        const res = await fetch("http://localhost:5000/api/classes");
        if (!res.ok) throw new Error("Failed to fetch classes");
        const data: YogaClass[] = await res.json();
        setClasses(data);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load classes");
      } finally {
        setClassesLoading(false);
      }
    };
    fetchClasses();
  }, []);

  // Fetch previous feedback for the student
  useEffect(() => {
    if (!studentName) return;

    const fetchFeedback = async () => {
      setLoadingFeedback(true);
      try {
        const res = await fetch(
          `http://localhost:5000/api/feedback/student/${studentName}`,
        );
        if (res.status === 404) {
          setPreviousFeedback([]);
          return;
        }
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data: Feedback[] = await res.json();
        setPreviousFeedback(data);
      } catch (error) {
        console.error("Failed to load feedback", error);
        toast.error("Failed to load feedback");
      } finally {
        setLoadingFeedback(false);
      }
    };

    fetchFeedback();
  }, [studentName]);

  // Submit feedback
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedClassId || rating === 0 || !comment.trim()) {
      toast.error("Please select a class, rating, and add a comment");
      return;
    }

    if (!selectedClass) {
      toast.error("Invalid class selected");
      return;
    }

    try {
      setSubmitLoading(true);
      const res = await fetch(
        `http://localhost:5000/api/feedback/instructor/${instructorId}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            studentName,
            className: selectedClass.name,
            rating,
            comment,
          }),
        },
      );

      if (!res.ok) {
        const errMsg = await res.text();
        throw new Error(errMsg || "Failed to submit feedback");
      }

      const newFeedback: Feedback = await res.json();
      setPreviousFeedback((prev) => [newFeedback, ...prev]);
      toast.success("Feedback submitted successfully!");

      // Reset form
      setRating(0);
      setHoveredRating(0);
      setSelectedClassId("");
      setComment("");
    } catch (error) {
      console.error(error);
      toast.error("Failed to submit feedback");
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-foreground">Submit Feedback</h2>
        <p className="text-muted-foreground">Help us improve your experience</p>
      </div>

      {/* Feedback Form */}
      <Card>
        <CardHeader>
          <CardTitle>Rate Your Class</CardTitle>
          <CardDescription>
            Share your thoughts on recent classes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Select value={selectedClassId} onValueChange={setSelectedClassId}>
              <SelectTrigger>
                <SelectValue
                  placeholder={
                    classesLoading ? "Loading classes..." : "Choose a class"
                  }
                />
              </SelectTrigger>
              <SelectContent>
                {classes.length === 0 && !classesLoading && (
                  <SelectItem value="no-classes" disabled>
                    No classes available
                  </SelectItem>
                )}
                {classes.map((cls) => (
                  <SelectItem key={cls._id} value={cls._id}>
                    {cls.name} – {cls.day} – {cls.time}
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
                      star <= (hoveredRating || rating)
                        ? "fill-accent text-accent"
                        : "text-muted-foreground"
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
              disabled={submitLoading}
            >
              {submitLoading && <Spinner />}
              {submitLoading ? "Submitting..." : "Submit Feedback"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Previous Feedback */}
      <Card>
        <CardHeader>
          <CardTitle>Previous Feedback</CardTitle>
          <CardDescription>Your recent reviews</CardDescription>
        </CardHeader>
        <CardContent>
          {loadingFeedback ? (
            <div className="flex justify-center">
              <Spinner />
            </div>
          ) : previousFeedback.length === 0 ? (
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
                        className={`h-4 w-4 ${i < fb.rating ? "fill-accent text-accent" : "text-muted-foreground"}`}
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
