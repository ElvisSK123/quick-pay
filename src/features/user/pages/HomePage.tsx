import { useState, useMemo } from 'react';
import { MapPin, Sparkles, QrCode } from 'lucide-react';
import { Header } from '@/shared/components/Header';
import { VenueCard } from '../components/VenueCard';
import { SearchBar } from '@/shared/components/SearchBar';
import { CategoryFilter } from '@/shared/components/CategoryFilter';
import { venues } from '@/database';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const filteredVenues = useMemo(() => {
    return venues.filter((venue) => {
      const matchesSearch =
        venue.name.toLowerCase().includes(search.toLowerCase()) ||
        venue.location.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'all' || venue.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden gradient-hero border-b border-border/50">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
          </div>
          
          <div className="container relative py-16 md:py-24">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-4">
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium">
                  <Sparkles className="h-4 w-4" />
                  Faster than tap-to-pay
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight">
                Discover, Order & Pay{' '}
                <span className="text-gradient">Instantly</span>
              </h1>
              
              <p className="mt-4 text-lg text-muted-foreground max-w-lg">
                Scan QR codes at restaurants, bars, and arenas to order food & drinks 
                with zero wait. Pay with MoMo, Airtel Money, or card.
              </p>
              
              <div className="flex flex-wrap gap-4 mt-8">
                <Link to="/scan">
                  <Button variant="hero" size="xl">
                    <QrCode className="h-5 w-5 mr-2" />
                    Scan Table QR
                  </Button>
                </Link>
                <Button variant="outline" size="xl">
                  <MapPin className="h-5 w-5 mr-2" />
                  Browse Venues
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Discovery Section */}
        <section className="container py-8 md:py-12">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  Active Venues Near You
                </h2>
                <p className="text-muted-foreground">
                  {filteredVenues.length} venues available
                </p>
              </div>
              
              <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Search by name or location..."
                className="md:w-80"
              />
            </div>
            
            <CategoryFilter selected={category} onChange={setCategory} />
            
            {filteredVenues.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredVenues.map((venue, index) => (
                  <VenueCard key={venue.id} venue={venue} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground">
                  No venues found matching your search
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearch('');
                    setCategory('all');
                  }}
                >
                  Clear filters
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;
