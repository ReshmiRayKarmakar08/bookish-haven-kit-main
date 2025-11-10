import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface ReviewCardProps {
  name: string;
  avatar?: string;
  rating: number;
  review: string;
  book: string;
}

const ReviewCard = ({ name, avatar, rating, review, book }: ReviewCardProps) => {
  return (
    <Card className="border-border p-6 transition-all duration-300 hover:shadow-md">
      <div className="flex items-center gap-4 mb-4">
        <Avatar>
          <AvatarImage src={avatar} />
          <AvatarFallback className="bg-primary text-primary-foreground">
            {name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h4 className="font-medium text-foreground">{name}</h4>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`text-sm ${i < rating ? 'text-gold' : 'text-muted'}`}>
                ★
              </span>
            ))}
          </div>
        </div>
      </div>
      
      <p className="text-sm text-foreground mb-2 line-clamp-3">{review}</p>
      <p className="text-xs text-muted-foreground italic">Review for: {book}</p>
    </Card>
  );
};

export default ReviewCard;
