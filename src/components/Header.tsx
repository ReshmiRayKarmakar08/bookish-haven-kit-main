import { Search, ShoppingCart, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-primary" />
          <h1 className="font-serif text-2xl font-bold text-foreground">
            BookNerd Haven
          </h1>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm font-medium text-foreground hover:text-rose-pink transition-colors">
            Home
          </Link>
          <Link to="/genres" className="text-sm font-medium text-foreground hover:text-rose-pink transition-colors">
            Genres
          </Link>
          <Link to="/bestsellers" className="text-sm font-medium text-foreground hover:text-rose-pink transition-colors">
            Bestsellers
          </Link>
          <Link to="/reviews" className="text-sm font-medium text-foreground hover:text-rose-pink transition-colors">
            Reviews
          </Link>
          <Link to="/about" className="text-sm font-medium text-foreground hover:text-rose-pink transition-colors">
            About
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="relative">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-accent text-[10px] font-medium text-accent-foreground flex items-center justify-center">
              0
            </span>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
