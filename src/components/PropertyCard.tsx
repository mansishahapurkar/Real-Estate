import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, BedDouble, Bath, Square } from "lucide-react";

interface PropertyCardProps {
  image: string;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  sqft: number;
  tag?: string;
}

const PropertyCard = ({ image, title, location, price, beds, baths, sqft, tag }: PropertyCardProps) => {
  const handlePropertyClick = () => {
    // Scroll to contact form when property is clicked
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Card 
      onClick={handlePropertyClick}
      className="overflow-hidden group cursor-pointer transition-all duration-500 hover:shadow-[var(--hover-lift)_hsl(var(--card-shadow)/0.15)] hover:-translate-y-2 animate-scale-in border-border/50"
    >
      <div className="relative overflow-hidden h-64">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {tag && (
          <Badge className="absolute top-4 left-4 bg-secondary text-secondary-foreground hover:bg-secondary shadow-lg">
            {tag}
          </Badge>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
      
      <CardContent className="p-6 space-y-4">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
            {price}
          </h3>
          <h4 className="text-lg font-semibold text-foreground/90">{title}</h4>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{location}</span>
          </div>
        </div>

        <div className="flex items-center gap-6 pt-4 border-t border-border">
          <div className="flex items-center gap-2 text-muted-foreground">
            <BedDouble className="w-5 h-5" />
            <span className="text-sm font-medium">{beds} Beds</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Bath className="w-5 h-5" />
            <span className="text-sm font-medium">{baths} Baths</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Square className="w-5 h-5" />
            <span className="text-sm font-medium">{sqft} sqft</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PropertyCard;
