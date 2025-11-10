import { useState } from "react";
import { Star, TrendingUp } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookCard from "@/components/BookCard";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import magicShelf from "@/assets/magic-shelf.jpg";

const Bestsellers = () => {
  const [activeTab, setActiveTab] = useState("all");

  const allBooks = [
    {
      title: "The Midnight Library",
      author: "Matt Haig",
      price: "$24.99",
      cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
      rating: 4.8,
    },
    {
      title: "Atomic Habits",
      author: "James Clear",
      price: "$27.99",
      cover: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=600&fit=crop",
      rating: 4.9,
    },
    {
      title: "Where the Crawdads Sing",
      author: "Delia Owens",
      price: "$22.99",
      cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
      rating: 4.7,
    },
    {
      title: "The Seven Husbands of Evelyn Hugo",
      author: "Taylor Jenkins Reid",
      price: "$26.99",
      cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
      rating: 4.6,
    },
    {
      title: "Project Hail Mary",
      author: "Andy Weir",
      price: "$28.99",
      cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop",
      rating: 4.9,
    },
    {
      title: "The Silent Patient",
      author: "Alex Michaelides",
      price: "$25.99",
      cover: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=400&h=600&fit=crop",
      rating: 4.5,
    },
    {
      title: "Educated",
      author: "Tara Westover",
      price: "$26.99",
      cover: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=600&fit=crop",
      rating: 4.8,
    },
    {
      title: "The Invisible Life of Addie LaRue",
      author: "V.E. Schwab",
      price: "$27.99",
      cover: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=400&h=600&fit=crop",
      rating: 4.7,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-soft-pink via-cream to-blush py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="h-6 w-6 text-rose-pink" />
                <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                  Bestsellers
                </span>
              </div>
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">
                Most Loved Books
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Discover the books that everyone is talking about. Our bestsellers are handpicked by readers just like you.
              </p>
              <div className="flex items-center gap-4">
                <Star className="h-5 w-5 text-gold fill-gold" />
                <span className="text-sm text-muted-foreground">Rated by thousands of readers</span>
              </div>
            </div>
            <div className="animate-slide-up">
              <img
                src={magicShelf}
                alt="Magical bookshelf"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Books Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-4 mb-12">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="fiction">Fiction</TabsTrigger>
              <TabsTrigger value="nonfiction">Non-Fiction</TabsTrigger>
              <TabsTrigger value="new">New</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {allBooks.map((book, index) => (
                  <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <BookCard {...book} />
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="fiction" className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {allBooks.slice(0, 4).map((book, index) => (
                  <div key={index} className="animate-fade-in">
                    <BookCard {...book} />
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="nonfiction" className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {allBooks.slice(4).map((book, index) => (
                  <div key={index} className="animate-fade-in">
                    <BookCard {...book} />
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="new" className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {allBooks.slice(2, 6).map((book, index) => (
                  <div key={index} className="animate-fade-in">
                    <BookCard {...book} />
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          <div className="text-center mt-12">
            <Button size="lg" className="bg-rose-pink hover:bg-dusty-rose">
              Load More Books
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Bestsellers;
