import { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Star, Clock, ShoppingCart } from 'lucide-react';
import { Header } from '@/shared/components/Header';
import { MenuItemCard } from '../components/MenuItemCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getVenueById, getMenuByVenueId } from '@/database';
import { useCart } from '@/shared/context/CartContext';

const VenueDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const venue = getVenueById(id || '');
  const menuItems = getMenuByVenueId(id || '');
  const { totalItems, totalPrice, venueId } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = useMemo(() => {
    const cats = ['all', ...new Set(menuItems.map((item) => item.category))];
    return cats;
  }, [menuItems]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') return menuItems;
    return menuItems.filter((item) => item.category === selectedCategory);
  }, [menuItems, selectedCategory]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-RW', {
      style: 'currency',
      currency: 'RWF',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (!venue) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground">Venue not found</h1>
          <Link to="/">
            <Button className="mt-4">Go back home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const isCurrentVenue = venueId === venue.id;

  return (
    <div className="min-h-screen bg-background pb-24">
      <Header />
      
      <main>
        {/* Hero Image */}
        <div className="relative h-48 md:h-64 overflow-hidden">
          <img
            src={venue.logo}
            alt={venue.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          
          <Link
            to="/"
            className="absolute top-4 left-4 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm text-foreground hover:bg-background transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </div>

        {/* Venue Info */}
        <div className="container -mt-16 relative z-10">
          <div className="bg-card rounded-2xl border border-border p-6 shadow-card">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant={venue.isOpen ? 'success' : 'destructive'}>
                    {venue.isOpen ? 'Open Now' : 'Closed'}
                  </Badge>
                  <Badge variant={venue.category as any}>
                    {venue.category.charAt(0).toUpperCase() + venue.category.slice(1)}
                  </Badge>
                </div>
                <h1 className="text-2xl font-bold text-foreground">{venue.name}</h1>
                <p className="text-muted-foreground mt-1">{venue.description}</p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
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

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto py-6 scrollbar-hide">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(cat)}
                className="flex-shrink-0 capitalize"
              >
                {cat}
              </Button>
            ))}
          </div>

          {/* Menu Items */}
          <div className="space-y-4">
            {filteredItems.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                venueId={venue.id}
                venueName={venue.name}
              />
            ))}
          </div>
        </div>
      </main>

      {/* Floating Cart Button */}
      {totalItems > 0 && isCurrentVenue && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent">
          <div className="container">
            <Link to="/cart">
              <Button variant="hero" size="lg" className="w-full">
                <ShoppingCart className="h-5 w-5 mr-2" />
                View Cart ({totalItems} items) • {formatPrice(totalPrice)}
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default VenueDetailPage;
