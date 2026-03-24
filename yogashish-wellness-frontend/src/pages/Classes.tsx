import Navbar from "../components/Navbar";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import {
  Clock,
  Users,
  Flame,
  Leaf,
  Sun,
  Moon,
  Heart,
  Wind,
} from "lucide-react";

const Classes = () => {
  const classes = [
    {
      name: "Morning Flow",
      description:
        "Start your day with gentle movements and sun salutations to awaken body and mind.",
      time: "6:00 AM",
      duration: "60 min",
      instructor: "Maya",
      level: "All Levels",
      spots: 8,
      icon: Sun,
    },
    {
      name: "Power Vinyasa",
      description:
        "Dynamic, strength-building practice linking breath with challenging poses.",
      time: "9:00 AM",
      duration: "75 min",
      instructor: "Alex",
      level: "Intermediate",
      spots: 4,
      icon: Flame,
    },
    {
      name: "Gentle Hatha",
      description:
        "Slower-paced practice focusing on alignment and relaxation.",
      time: "11:00 AM",
      duration: "60 min",
      instructor: "Sarah",
      level: "Beginner",
      spots: 12,
      icon: Leaf,
    },
    {
      name: "Breathwork & Meditation",
      description:
        "Pranayama techniques and guided meditation for inner peace.",
      time: "1:00 PM",
      duration: "45 min",
      instructor: "Maya",
      level: "All Levels",
      spots: 15,
      icon: Wind,
    },
    {
      name: "Yin Yoga",
      description:
        "Deep stretching practice holding poses to release tension and increase flexibility.",
      time: "4:00 PM",
      duration: "75 min",
      instructor: "Sarah",
      level: "All Levels",
      spots: 10,
      icon: Heart,
    },
    {
      name: "Evening Restore",
      description:
        "Unwind with restorative poses and relaxation to prepare for peaceful sleep.",
      time: "7:00 PM",
      duration: "60 min",
      instructor: "Alex",
      level: "All Levels",
      spots: 6,
      icon: Moon,
    },
  ];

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
              Discover the perfect class for your practice. From energizing
              flows to peaceful restoration, we have something for everyone.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {classes.map((cls, index) => (
              <Card
                key={cls.name}
                className="border-border hover:shadow-lg transition-all duration-300 overflow-hidden group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <cls.icon className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-primary">
                      {cls.time}
                    </span>
                  </div>

                  <h3 className="text-xl font-serif font-semibold text-foreground mb-2">
                    {cls.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {cls.description}
                  </p>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {cls.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {cls.spots} spots
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        with {cls.instructor}
                      </p>
                      <span className="inline-block text-xs px-2 py-1 rounded-full bg-sage-light text-primary mt-1">
                        {cls.level}
                      </span>
                    </div>
                    <Button size="sm">Book</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Classes;
