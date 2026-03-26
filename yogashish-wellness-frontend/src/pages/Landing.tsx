import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import Navbar from "../components/Navbar";
import { Leaf, Users, Calendar, Award, ArrowRight } from "lucide-react";
import yogaBg from "../assets/yoga.jpg";
import { useEffect, useState } from "react";
import { Spinner } from "../components/ui/spinner"; // spinner component

interface ClassType {
  _id: string;
  name: string;
  description: string;
  time: string;
  instructor: string;
  level: string;
  capacity: number;
  booked: number;
  date: string; 
}

const Landing = () => {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [classes, setClasses] = useState<ClassType[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ robust helper to check today's date
  const isToday = (dateStr: string) => {
    if (!dateStr) return false;
    const today = new Date();
    const classDate = new Date(dateStr);
    return (
      classDate.getFullYear() === today.getFullYear() &&
      classDate.getMonth() === today.getMonth() &&
      classDate.getDate() === today.getDate()
    );
  };

  useEffect(() => {
    const fetchClasses = async () => {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:5000/api/classes");
        if (!res.ok) throw new Error("Failed to fetch classes");
        const data: ClassType[] = await res.json();

        console.log("All classes:", data); // debug

        // Filter today's classes
        const todaysClasses = data.filter((cls) => cls.date && isToday(cls.date));

        setClasses(todaysClasses.slice(0, 3)); // show max 3
      } catch (err) {
        console.error("Failed to fetch classes:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchClasses();
  }, []);

  const features = [
    {
      icon: Calendar,
      title: "Class Scheduling",
      description:
        "Easily book and manage yoga classes with our intuitive scheduling system.",
    },
    {
      icon: Users,
      title: "Expert Instructors",
      description:
        "Learn from certified yoga instructors with years of experience.",
    },
    {
      icon: Award,
      title: "Track Progress",
      description:
        "Monitor your journey and celebrate milestones along the way.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${yogaBg})` }}
        />
        <div className="container relative z-10 px-4 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
            <Leaf className="w-4 h-4" />
            Welcome to Yogashish Yoga Studio
          </div>

          <h1 className="text-5xl md:text-7xl font-serif font-semibold text-foreground mb-6">
            Find Your Inner
            <span className="block text-gradient">Peace & Balance</span>
          </h1>

          <p className="text-xl text-muted max-w-2xl mx-auto mb-10">
            Transform your practice with our platform.
          </p>

          {!user && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/login">
                <Button size="lg" className="h-14 px-8 text-lg gap-2">
                  Start Your Journey
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>

              <Link to="/classes">
                <Button variant="outline" size="lg" className="h-14 px-8 text-lg gap-2">
                  Explore Classes
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 bg-card">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-semibold mb-4">Everything You Need</h2>
            <p className="text-muted-foreground">Manage and enhance your yoga journey.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="p-8 rounded-2xl bg-background border">
                <feature.icon className="w-7 h-7 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TODAY'S CLASSES */}
      <section className="py-24">
        <div className="container px-4">
           {/* <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-semibold mb-4">Classes</h2>
            <p className="text-muted-foreground">Join today’s sessions.</p>
          </div>

          {loading ? (
            <div className="flex justify-center"><Spinner /></div>
          ) : classes.length === 0 ? (
            <p className="text-center text-muted-foreground">No classes available today</p>
          ) : (
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {classes.map((cls) => (
                <div key={cls._id} className="p-6 rounded-2xl bg-card border hover:shadow-lg">
                  <div className="flex justify-between mb-4">
                    <span className="text-sm text-primary">{cls.time}</span>
                  </div>

                  <h3 className="text-lg font-semibold mb-2">{cls.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">with {cls.instructor}</p>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">{cls.level}</span>
                  <p className="text-xs text-muted-foreground mt-2">
                    {cls.booked}/{cls.capacity} spots filled
                  </p>
                </div>
              ))}
            </div>
          )}  */}

          <div className="text-center mt-12">
            <Link to="/classes">
              <Button variant="outline">
                View All Classes
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-center text-white">
        <h2 className="text-4xl font-semibold mb-6">Begin Your Transformation</h2>
        {!user && (
          <Link to="/login">
            <Button variant="secondary" size="lg">Get Started Free</Button>
          </Link>
        )}
      </section>

      <footer className="py-12 bg-card border-t border-border">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-primary">
              <Leaf className="w-6 h-6" />
              <span className="font-serif text-xl font-semibold">Yogashish Wellness</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2024 Yogashish Wellness. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;