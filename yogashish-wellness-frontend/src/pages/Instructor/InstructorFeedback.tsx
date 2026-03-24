import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";

interface Feedback {
  _id: string;
  studentName: string;
  className: string;
  rating: number;
  comment: string;
  createdAt: string;
}

const BACKEND_URL = "http://localhost:5000";

const InstructorFeedback = () => {
  const [feedback, setFeedback] = useState<Feedback[]>([]);

  const instructor = JSON.parse(localStorage.getItem("user") || "{}");
  const instructorId = instructor.id;

  useEffect(() => {
    try {
      if (!instructorId) return;
      fetch(`${BACKEND_URL}/api/feedback/my/${instructorId}`)
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setFeedback(Array.isArray(data) ? data : []);
          console.log("data====", data);
        })
        .catch(() => setFeedback([]));
    } catch (err) {
      console.log("err", err);
    }
  }, [instructorId]);

  const avgRating =
    feedback.length > 0
      ? (
          feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length
        ).toFixed(1)
      : "0.0";

  const fiveStarCount = Array.isArray(feedback)
    ? feedback.filter((f) => f.rating === 5).length
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Class Feedback</h2>
        <p className="text-muted-foreground">
          View student reviews and ratings
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Average Rating</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <span className="text-4xl font-bold">{avgRating}</span>
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="h-5 w-5 fill-accent text-accent"
                  />
                ))}
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              From {feedback.length} reviews
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total Reviews</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{feedback.length}</div>
            <p className="text-sm text-muted-foreground mt-2">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>5-Star Reviews</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{fiveStarCount}</div>
            <p className="text-sm text-muted-foreground mt-2">
              {feedback.length
                ? Math.round((fiveStarCount / feedback.length) * 100)
                : 0}
              % of total
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Feedback</CardTitle>
          <CardDescription>Latest reviews from your students</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {feedback.map((f) => (
              <div key={f._id} className="border-b pb-4 last:border-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium">{f.studentName}</p>
                    <p className="text-sm text-muted-foreground">
                      {f.className}
                    </p>
                  </div>
                  <Badge variant="secondary">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-accent text-accent" />
                      {f.rating}
                    </div>
                  </Badge>
                </div>
                <p className="text-sm mb-1">{f.comment}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(f.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}

            {feedback.length === 0 && (
              <p className="text-sm text-muted-foreground text-center">
                No feedback yet
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InstructorFeedback;
