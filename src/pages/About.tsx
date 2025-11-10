import { Heart, BookOpen, Users, Sparkles } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import heroLibrary from "@/assets/hero-library.jpg";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Passion for Books",
      description: "We believe every book has the power to change lives and spark imagination.",
    },
    {
      icon: Users,
      title: "Community First",
      description: "Our community of book lovers is at the heart of everything we do.",
    },
    {
      icon: Sparkles,
      title: "Curated Selection",
      description: "Every book is carefully selected to ensure quality and diversity.",
    },
    {
      icon: BookOpen,
      title: "Lifelong Learning",
      description: "We're committed to making reading accessible and enjoyable for everyone.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-soft-pink via-blush to-cream py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12 animate-fade-in">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">
              Our Story
            </h1>
            <p className="text-lg text-muted-foreground">
              A dreamy haven where book lovers find their next literary adventure
            </p>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="animate-slide-up">
              <img
                src={heroLibrary}
                alt="Cozy library"
                className="rounded-3xl shadow-2xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="font-serif text-4xl font-bold text-foreground">
                Welcome to BookNerd Haven
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Founded in 2024, BookNerd Haven was born from a simple love for books and a dream to create a magical space where every reader could find their next favorite story.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We're more than just a bookstore – we're a community of passionate readers, dreamers, and storytellers. Our carefully curated collection spans every genre, from enchanting fantasies to profound literary fiction, ensuring there's something special for everyone.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                With our dreamy pink and brown aesthetic, we've created an online sanctuary that captures the cozy, warm feeling of your favorite independent bookstore, bringing that magic right to your screen.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
                Our Values
              </h2>
              <p className="text-muted-foreground">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="p-6 text-center border-border hover:shadow-lg transition-all duration-300 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="bg-gradient-to-br from-rose-pink to-soft-pink rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="bg-gradient-to-r from-soft-pink to-blush rounded-3xl p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-foreground mb-2">10K+</div>
                <div className="text-sm text-muted-foreground">Books</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-foreground mb-2">5K+</div>
                <div className="text-sm text-muted-foreground">Happy Readers</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-foreground mb-2">50+</div>
                <div className="text-sm text-muted-foreground">Genres</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-foreground mb-2">4.8★</div>
                <div className="text-sm text-muted-foreground">Average Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
