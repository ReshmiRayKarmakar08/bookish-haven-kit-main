import { Search, BookOpen, Sparkles, Heart, Wand2, Brain, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookCard from "@/components/BookCard";
import GenreCard from "@/components/GenreCard";
import ReviewCard from "@/components/ReviewCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import fantasyHero from "@/assets/fantasy-hero.jpg";
import pinkBooksBg from "@/assets/pink-books-bg.jpg";
import midnightLibrary from "@/assets/books/midnight-library.jpg";
import atomicHabits from "@/assets/books/atomic-habits.jpg";
import crawdadsSing from "@/assets/books/crawdads-sing.jpg";
import evelynHugo from "@/assets/books/evelyn-hugo.jpg";

const Index = () => {
  const featuredBooks = [
    {
      title: "The Midnight Library",
      author: "Matt Haig",
      price: "$24.99",
      cover: midnightLibrary,
      rating: 4.8,
    },
    {
      title: "Atomic Habits",
      author: "James Clear",
      price: "$27.99",
      cover: atomicHabits,
      rating: 4.9,
    },
    {
      title: "Where the Crawdads Sing",
      author: "Delia Owens",
      price: "$22.99",
      cover: crawdadsSing,
      rating: 4.7,
    },
    {
      title: "The Seven Husbands of Evelyn Hugo",
      author: "Taylor Jenkins Reid",
      price: "$26.99",
      cover: evelynHugo,
      rating: 4.6,
    },
  ];

  const genres = [
    { name: "Fiction", icon: BookOpen, color: "bg-primary" },
    { name: "Fantasy", icon: Sparkles, color: "bg-accent" },
    { name: "Romance", icon: Heart, color: "bg-dusty-rose" },
    { name: "Mystery", icon: Wand2, color: "bg-forest-green" },
    { name: "Non-Fiction", icon: Brain, color: "bg-warm-brown" },
    { name: "Travel", icon: Globe, color: "bg-gold" },
  ];

  const reviews = [
    {
      name: "Sarah Mitchell",
      rating: 5,
      review: "This bookstore has the most curated selection I've ever seen. Every recommendation has been spot on!",
      book: "The Midnight Library",
    },
    {
      name: "James Patterson",
      rating: 5,
      review: "Fast shipping, excellent customer service, and the books arrive in perfect condition every time.",
      book: "Atomic Habits",
    },
    {
      name: "Emma Thompson",
      rating: 4,
      review: "Love the community reviews and staff picks section. It's helped me discover so many hidden gems!",
      book: "Where the Crawdads Sing",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section with 3D Effects */}
      <section className="relative overflow-hidden py-20 perspective-container">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url(${pinkBooksBg})`,
            filter: 'brightness(0.95)'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-rose-pink/30 via-blush/40 to-soft-pink/30"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-96 h-96 bg-rose-pink rounded-full blur-3xl float-3d"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-dusty-rose rounded-full blur-3xl parallax-float" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="container mx-auto px-4 py-12 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in" style={{ transform: 'translateZ(50px)' }}>
              <div className="inline-flex items-center gap-2 bg-white/80 px-4 py-2 rounded-full mb-6 shadow-lg hover:shadow-xl transition-shadow">
                <Sparkles className="h-4 w-4 text-rose-pink" />
                <span className="text-sm font-medium text-foreground">✨ Your Magical Reading Haven</span>
              </div>
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>
                Where Every Story Finds Its Reader
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Step into a dreamy world of books where fantasy meets reality. Discover carefully curated collections that speak to your soul.
              </p>
              <div className="relative max-w-md mb-8 group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground transition-transform group-hover:scale-110" />
                <Input
                  placeholder="Search for magical stories..."
                  className="pl-12 h-14 bg-white/90 border-rose-pink/30 rounded-xl shadow-lg hover:shadow-2xl transition-shadow"
                />
              </div>
              <div className="flex gap-4">
                <Link to="/genres">
                  <Button size="lg" className="bg-rose-pink hover:bg-dusty-rose shadow-lg hover:shadow-2xl transition-all hover:scale-105">
                    Explore Genres
                  </Button>
                </Link>
                <Link to="/bestsellers">
                  <Button size="lg" variant="outline" className="border-rose-pink text-rose-pink hover:bg-rose-pink hover:text-white shadow-lg hover:shadow-2xl transition-all hover:scale-105">
                    View Bestsellers
                  </Button>
                </Link>
              </div>
            </div>
            <div className="animate-slide-up perspective-container" style={{ transform: 'translateZ(30px)' }}>
              <img
                src={fantasyHero}
                alt="Fantasy bookstore"
                className="rounded-3xl shadow-2xl hover:shadow-[0_30px_80px_rgba(0,0,0,0.4)] transition-all duration-500 hover:scale-105"
                style={{ transform: 'rotateY(-5deg) rotateX(5deg)', transformStyle: 'preserve-3d' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Books with 3D Effect */}
      <section className="py-16 perspective-container" id="bestsellers">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-4" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.1)' }}>
              Featured Books
            </h2>
            <p className="text-muted-foreground">
              Handpicked selections from our literary experts
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" style={{ transformStyle: 'preserve-3d' }}>
            {featuredBooks.map((book, index) => (
              <div 
                key={index} 
                className="animate-fade-in" 
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  transform: `translateZ(${index * 10}px)`
                }}
              >
                <BookCard {...book} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/bestsellers">
              <Button size="lg" className="bg-rose-pink hover:bg-dusty-rose">
                View All Books
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Genre Explorer */}
      <section className="py-16 bg-gradient-to-r from-blush to-soft-pink" id="genres">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
              Explore by Genre
            </h2>
            <p className="text-muted-foreground">
              Find your perfect read across our diverse collection
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {genres.map((genre, index) => (
              <Link key={index} to="/genres">
                <GenreCard {...genre} />
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/genres">
              <Button size="lg" variant="outline" className="border-warm-brown text-warm-brown hover:bg-warm-brown hover:text-white">
                View All Genres
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Community Reviews */}
      <section className="py-16" id="reviews">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
              Community Reviews
            </h2>
            <p className="text-muted-foreground">
              See what fellow book lovers are saying
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {reviews.map((review, index) => (
              <ReviewCard key={index} {...review} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/reviews">
              <Button size="lg" className="bg-warm-brown hover:bg-primary">
                Read All Reviews
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
