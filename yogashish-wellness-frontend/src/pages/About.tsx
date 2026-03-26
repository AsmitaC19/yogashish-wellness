import Navbar from "../components/Navbar";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import { Heart, Leaf, Users, Award } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Compassion",
      description:
        "We create a nurturing space where everyone feels welcome and supported on their yoga journey.",
    },
    {
      icon: Leaf,
      title: "Authenticity",
      description:
        "Our teachings honor traditional yoga practices while embracing modern wellness approaches.",
    },
    {
      icon: Users,
      title: "Community",
      description:
        "We foster meaningful connections between practitioners, instructors, and the wider community.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "Our certified instructors bring years of experience and continuous learning to every class.",
    },
  ];

  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-12">
        <section className="py-20 px-4 bg-gradient-to-b from-sage-light to-background">
          <div className="container max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-semibold text-foreground mb-6 animate-fade-in">
              Our Story
            </h1>
            <p
              className="text-xl text-muted-foreground leading-relaxed animate-fade-in"
              style={{ animationDelay: "0.1s" }}
            >
              Founded in 2018, Yogashish Wellness began with a simple vision: to
              create a sanctuary where people could discover the transformative
              power of yoga. Today, we've grown into a vibrant community of
              practitioners united by our commitment to wellness and mindful
              living.
            </p>
          </div>
        </section>

        <section className="py-20 px-4">
          <div className="container max-w-6xl">
            <h2 className="text-3xl font-serif font-semibold text-foreground text-center mb-12">
              Our Values
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className="text-center p-6 rounded-2xl bg-card border border-border animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-serif font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-4 bg-card">
          <div className="container max-w-4xl text-center">
            <h2 className="text-3xl font-serif font-semibold text-foreground mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              To empower individuals to cultivate physical strength, mental
              clarity, and spiritual well-being through accessible, inclusive,
              and inspiring yoga practices. We believe yoga is for everybody and
              every body.
            </p>

            {!user && (
              <Link to="/login">
                <Button size="lg">Join Our Community</Button>
              </Link>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default About;
