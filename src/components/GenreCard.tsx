import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface GenreCardProps {
  name: string;
  icon: LucideIcon;
  color: string;
}

const GenreCard = ({ name, icon: Icon, color }: GenreCardProps) => {
  return (
    <Card className="group cursor-pointer overflow-hidden border-border transition-all duration-300 hover:shadow-md hover:border-primary">
      <div className="flex flex-col items-center p-6 text-center">
        <div className={`mb-4 rounded-full ${color} p-4 transition-transform group-hover:scale-110`}>
          <Icon className="h-6 w-6 text-background" />
        </div>
        <h3 className="font-medium text-foreground">{name}</h3>
      </div>
    </Card>
  );
};

export default GenreCard;
