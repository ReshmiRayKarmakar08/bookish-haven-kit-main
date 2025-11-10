import { BookOpen, Sparkles, Heart, Wand2, Brain, Globe, Sword, Ghost, Coffee, Crown } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GenreCard from "@/components/GenreCard";
import BookCard from "@/components/BookCard";
import readingCorner from "@/assets/reading-corner.jpg";

const Genres = () => {
  const genres = [
    { name: "Fiction", icon: BookOpen, color: "bg-warm-brown" },
    { name: "Fantasy", icon: Sparkles, color: "bg-rose-pink" },
    { name: "Romance", icon: Heart, color: "bg-dusty-rose" },
    { name: "Mystery", icon: Wand2, color: "bg-soft-pink" },
    { name: "Non-Fiction", icon: Brain, color: "bg-primary" },
    { name: "Travel", icon: Globe, color: "bg-gold" },
    { name: "Adventure", icon: Sword, color: "bg-accent" },
    { name: "Thriller", icon: Ghost, color: "bg-warm-brown" },
    { name: "Contemporary", icon: Coffee, color: "bg-blush" },
    { name: "Historical", icon: Crown, color: "bg-rose-pink" },
  ];

  const fantasyBooks = [
    {
      title: "A Court of Thorns and Roses",
      author: "Sarah J. Maas",
      price: "$29.99",
      cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
      rating: 4.9,
    },
    {
      title: "The Name of the Wind",
      author: "Patrick Rothfuss",
      price: "$28.99",
      cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop",
      rating: 4.8,
    },
    {
      title: "Circe",
      author: "Madeline Miller",
      price: "$26.99",
      cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
      rating: 4.7,
    },
    {
      title: "The Priory of the Orange Tree",
      author: "Samantha Shannon",
      price: "$32.99",
      cover: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=400&h=600&fit=crop",
      rating: 4.6,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blush via-soft-pink to-cream py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-rose-pink rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-dusty-rose rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6 animate-fade-in">
              Explore Magical Worlds
            </h1>
            <p className="text-lg text-muted-foreground">
              Journey through countless genres and discover stories that speak to your soul
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <img
              src={readingCorner}
              alt="Reading corner"
              className="rounded-3xl shadow-2xl animate-float"
            />
          </div>
        </div>
      </section>

      {/* All Genres */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
              Browse All Genres
            </h2>
            <p className="text-muted-foreground">
              Find your next favorite book in these magical categories
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {genres.map((genre, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.05}s` }}>
                <GenreCard {...genre} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Fantasy */}
      <section className="py-16 bg-gradient-to-r from-soft-pink to-blush">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Sparkles className="h-8 w-8 text-rose-pink mx-auto mb-4" />
            <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
              Fantasy Favorites
            </h2>
            <p className="text-muted-foreground">
              Escape into enchanting realms of magic and adventure
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {fantasyBooks.map((book, index) => (
              <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <BookCard {...book} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Genres;
