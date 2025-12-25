import { Link } from 'react-router-dom';
import { MapPin, Star, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Venue } from '@/types';
import { cn } from '@/lib/utils';

interface VenueCardProps {
  venue: Venue;
  index: number;
}

const categoryVariants = {
  restaurant: 'restaurant',
  bar: 'bar',
  arena: 'arena',
} as const;

export const VenueCard = ({ venue, index }: VenueCardProps) => {
  return (
    <Link
      to={`/venue/${venue.id}`}
      className="group block animate-fade-in"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative overflow-hidden rounded-2xl bg-card border border-border/50 shadow-card transition-all duration-300 hover:border-primary/30 hover:shadow-glow hover:scale-[1.02]">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={venue.logo}
            alt={venue.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
          
          {/* Status Badge */}
          <div className="absolute top-3 right-3">
            <Badge variant={venue.isOpen ? 'success' : 'destructive'}>
              {venue.isOpen ? 'Open' : 'Closed'}
            </Badge>
          </div>

          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <Badge variant={categoryVariants[venue.category]}>
              {venue.category.charAt(0).toUpperCase() + venue.category.slice(1)}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
            {venue.name}
          </h3>
          
          <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
            {venue.description}
          </p>

          <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Star className="h-4 w-4 text-primary fill-primary" />
              <span className="font-medium text-foreground">{venue.rating}</span>
            </span>
            
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {venue.location}
            </span>
            
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {venue.deliveryTime}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};
