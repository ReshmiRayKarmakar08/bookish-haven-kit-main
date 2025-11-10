import { Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface BookCardProps {
  title: string;
  author: string;
  price: string;
  cover: string;
  rating?: number;
}

const BookCard = ({ title, author, price, cover, rating = 4.5 }: BookCardProps) => {
  return (
    <Card 
      className="group overflow-hidden border-border transition-all duration-500 hover:shadow-[0_30px_80px_rgba(0,0,0,0.4)] perspective-container"
      style={{ transformStyle: 'preserve-3d' }}
      onMouseEnter={(e) => {
        const card = e.currentTarget;
        card.style.transform = 'translateZ(50px) rotateY(5deg) rotateX(-5deg) scale(1.05)';
      }}
      onMouseLeave={(e) => {
        const card = e.currentTarget;
        card.style.transform = 'translateZ(0) rotateY(0) rotateX(0) scale(1)';
      }}
    >
      <div className="relative overflow-hidden bg-muted">
        <img
          src={cover}
          alt={title}
          className="h-80 w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <Button
          size="icon"
          variant="secondary"
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
        >
          <Heart className="h-4 w-4" />
        </Button>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      
      <div className="p-4">
        <h3 className="font-serif text-lg font-semibold text-foreground line-clamp-1">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mt-1">{author}</p>
        
        <div className="flex items-center gap-1 mt-2">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={`text-xs ${i < Math.floor(rating) ? 'text-gold' : 'text-muted'}`}>
              ★
            </span>
          ))}
          <span className="text-xs text-muted-foreground ml-1">({rating})</span>
        </div>

        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-primary">{price}</span>
          <Button size="sm" className="gap-2">
            <ShoppingCart className="h-4 w-4" />
            Add
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default BookCard;
