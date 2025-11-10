import { MessageCircle, Star, TrendingUp } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ReviewCard from "@/components/ReviewCard";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

const Reviews = () => {
  const reviews = [
    {
      name: "Sarah Mitchell",
      rating: 5,
      review: "This bookstore has the most curated selection I've ever seen. Every recommendation has been spot on! The fantasy section is absolutely magical.",
      book: "The Midnight Library",
    },
    {
      name: "James Patterson",
      rating: 5,
      review: "Fast shipping, excellent customer service, and the books arrive in perfect condition every time. Love the pink packaging!",
      book: "Atomic Habits",
    },
    {
      name: "Emma Thompson",
      rating: 4,
      review: "Love the community reviews and staff picks section. It's helped me discover so many hidden gems! The website design is absolutely dreamy.",
      book: "Where the Crawdads Sing",
    },
    {
      name: "Oliver Chen",
      rating: 5,
      review: "Best online bookstore experience! The personalized recommendations are always on point. I've found my new favorite place.",
      book: "Project Hail Mary",
    },
    {
      name: "Isabella Rodriguez",
      rating: 5,
      review: "The aesthetic of this website matches the cozy feeling of reading a good book. Plus the selection is incredible!",
      book: "The Seven Husbands of Evelyn Hugo",
    },
    {
      name: "Lucas Anderson",
      rating: 4,
      review: "Great variety of genres and the search function is super helpful. Customer service responded to my query within hours!",
      book: "The Silent Patient",
    },
    {
      name: "Sophia Lee",
      rating: 5,
      review: "I love how they highlight diverse voices and indie authors. Found some amazing books I wouldn't have discovered elsewhere.",
      book: "Educated",
    },
    {
      name: "Noah Williams",
      rating: 5,
      review: "The book descriptions are detailed and helpful. No more buying books based on covers alone! Highly recommend.",
      book: "The Invisible Life of Addie LaRue",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-pink via-soft-pink to-blush py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <MessageCircle className="h-12 w-12 text-warm-brown mx-auto mb-4 animate-float" />
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6 animate-fade-in">
              Community Reviews
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              See what fellow book lovers are saying about their latest reads
            </p>
            <div className="flex items-center justify-center gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">4.8</div>
                <div className="flex gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-gold fill-gold" />
                  ))}
                </div>
                <div className="text-sm text-muted-foreground">Average Rating</div>
              </div>
              <div className="h-12 w-px bg-border"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">2.5K+</div>
                <div className="text-sm text-muted-foreground">Reviews</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Latest Reviews
            </h2>
            <Button variant="outline" className="gap-2">
              <TrendingUp className="h-4 w-4" />
              Most Helpful
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <ReviewCard {...review} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Write Review Section */}
      <section className="py-16 bg-gradient-to-r from-blush to-soft-pink">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
                Share Your Thoughts
              </h2>
              <p className="text-muted-foreground">
                Help fellow readers discover their next favorite book
              </p>
            </div>

            <div className="bg-card rounded-2xl shadow-lg p-8 space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Your Name
                </label>
                <Input placeholder="Enter your name" />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Book Title
                </label>
                <Input placeholder="Which book are you reviewing?" />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Rating
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} className="hover:scale-110 transition-transform">
                      <Star className="h-8 w-8 text-gold hover:fill-gold" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Your Review
                </label>
                <Textarea
                  placeholder="Share your thoughts about this book..."
                  rows={5}
                />
              </div>

              <Button className="w-full bg-rose-pink hover:bg-dusty-rose" size="lg">
                Submit Review
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Reviews;
