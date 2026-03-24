import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import Navbar from "../components/Navbar";
import {
  Leaf,
  Users,
  Calendar,
  Award,
  ArrowRight,
  Heart,
  Sun,
  Moon,
} from "lucide-react";
import yogaBg from "../assets/yoga.jpg";

const Landing = () => {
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

  const classes = [
    {
      name: "Morning Flow",
      time: "6:00 AM",
      instructor: "Maya",
      level: "All Levels",
      icon: Sun,
    },
    {
      name: "Power Vinyasa",
      time: "12:00 PM",
      instructor: "Alex",
      level: "Intermediate",
      icon: Heart,
    },
    {
      name: "Evening Restore",
      time: "7:00 PM",
      instructor: "Sarah",
      level: "Beginner",
      icon: Moon,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${yogaBg})`,
          }}
        />
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "3s" }}
        />

        <div className="container relative z-10 px-4 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 animate-fade-in">
            <Leaf className="w-4 h-4" />
            Welcome to Yogashish Yoga Studio
          </div>

          <h1
            className="text-5xl md:text-7xl font-serif font-semibold text-foreground mb-6 animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            Find Your Inner
            <span className="block text-gradient">Peace & Balance</span>
          </h1>

          <p
            className="text-xl text-muted max-w-2xl mx-auto mb-10 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Transform your practice with our comprehensive yoga management
            platform. Book classes, track progress, and connect with expert
            instructors.
          </p>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            <Link to="/login">
              <Button size="lg" className="h-14 px-8 text-lg gap-2">
                Start Your Journey
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/classes">
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg">
                Explore Classes
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-semibold text-foreground mb-4">
              Everything You Need
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our platform provides all the tools you need to manage and enhance
              your yoga practice.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group p-8 rounded-2xl bg-background border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-semibold text-foreground mb-4">
              Today's Classes
            </h2>
            <p className="text-muted-foreground text-lg">
              Join one of our daily sessions led by experienced instructors.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {classes.map((cls, index) => (
              <div
                key={cls.name}
                className="p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <cls.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-primary">
                    {cls.time}
                  </span>
                </div>
                <h3 className="text-lg font-serif font-semibold text-foreground mb-2">
                  {cls.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-1">
                  with {cls.instructor}
                </p>
                <span className="inline-block text-xs px-3 py-1 rounded-full bg-sage-light text-primary">
                  {cls.level}
                </span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/classes">
              <Button variant="outline" size="lg" className="gap-2">
                View All Classes
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container px-4 text-center">
          <h2 className="text-4xl font-serif font-semibold mb-6">
            Begin Your Transformation
          </h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto mb-10">
            Join thousands of practitioners who have found their balance through
            our platform.
          </p>
          <Link to="/login">
            <Button size="lg" variant="secondary" className="h-14 px-8 text-lg">
              Get Started Free
            </Button>
          </Link>
        </div>
      </section>

      <footer className="py-12 bg-card border-t border-border">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-primary">
              <Leaf className="w-6 h-6" />
              <span className="font-serif text-xl font-semibold">
                Yogashish Wellness
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 Yogashish Wellness. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
