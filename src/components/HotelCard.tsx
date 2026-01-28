import { Star, MapPin, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface HotelCardProps {
  hotel: {
    id: number;
    name: string;
    location: string;
    image: string;
    rating: number;
    reviews: number;
    price: number;
    originalPrice?: number;
    amenities: string[];
    featured?: boolean;
  };
}

export function HotelCard({ hotel }: HotelCardProps) {
  const discount = hotel.originalPrice 
    ? Math.round((1 - hotel.price / hotel.originalPrice) * 100) 
    : 0;

  return (
    <div className="hotel-card group">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <button className="absolute top-3 right-3 w-9 h-9 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center transition-all hover:bg-background hover:scale-110">
          <Heart className="w-5 h-5 text-muted-foreground hover:text-destructive transition-colors" />
        </button>
        {hotel.featured && (
          <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
            Featured
          </Badge>
        )}
        {discount > 0 && (
          <Badge className="absolute bottom-3 left-3 bg-destructive text-destructive-foreground">
            {discount}% OFF
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Location */}
        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
          <MapPin className="w-4 h-4" />
          <span>{hotel.location}</span>
        </div>

        {/* Name */}
        <h3 className="font-semibold text-foreground text-lg mb-2 line-clamp-1 group-hover:text-primary transition-colors">
          {hotel.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(hotel.rating)
                    ? 'text-amber-400 fill-amber-400'
                    : 'text-muted-foreground/30'
                }`}
              />
            ))}
          </div>
          <span className="text-sm font-medium text-foreground">{hotel.rating}</span>
          <span className="text-sm text-muted-foreground">({hotel.reviews} reviews)</span>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2 mb-4">
          {hotel.amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity}
              className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground"
            >
              {amenity}
            </span>
          ))}
        </div>

        {/* Price and CTA */}
        <div className="flex items-end justify-between pt-3 border-t border-border">
          <div>
            <div className="flex items-baseline gap-2">
              {hotel.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  ${hotel.originalPrice}
                </span>
              )}
              <span className="text-2xl font-bold text-foreground">${hotel.price}</span>
            </div>
            <span className="text-sm text-muted-foreground">per night</span>
          </div>
          <Button size="sm">Book Now</Button>
        </div>
      </div>
    </div>
  );
}
