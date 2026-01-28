import { useMemo, useState } from 'react';
import { HotelCard } from './HotelCard';
import { FiltersSidebar, SortOption } from './FiltersSidebar';
import { Button } from '@/components/ui/button';
import { SlidersHorizontal } from 'lucide-react';

import hotel1 from '@/assets/hotel-1.jpg';
import hotel2 from '@/assets/hotel-2.jpg';
import hotel3 from '@/assets/hotel-3.jpg';
import hotel4 from '@/assets/hotel-4.jpg';
import hotel5 from '@/assets/hotel-5.jpg';
import hotel6 from '@/assets/hotel-6.jpg';

const hotels = [
  {
    id: 1,
    name: 'The Azure Downtown Hotel',
    location: 'Manhattan, New York',
    image: hotel1,
    rating: 4.8,
    reviews: 2847,
    price: 189,
    originalPrice: 249,
    amenities: ['Free Wi-Fi', 'Pool', 'Breakfast'],
    featured: true,
  },
  {
    id: 2,
    name: 'Oceanview Paradise Resort',
    location: 'Maldives',
    image: hotel2,
    rating: 4.9,
    reviews: 1523,
    price: 320,
    amenities: ['Ocean View', 'Spa', 'Restaurant'],
  },
  {
    id: 3,
    name: 'Alpine Mountain Lodge',
    location: 'Zermatt, Switzerland',
    image: hotel3,
    rating: 4.7,
    reviews: 892,
    price: 275,
    originalPrice: 350,
    amenities: ['Ski Access', 'Fireplace', 'Parking'],
  },
  {
    id: 4,
    name: 'Tropical Island Villas',
    location: 'Bora Bora, French Polynesia',
    image: hotel4,
    rating: 4.9,
    reviews: 1245,
    price: 450,
    amenities: ['Private Beach', 'Pool', 'Butler Service'],
    featured: true,
  },
  {
    id: 5,
    name: 'Villa Romantica',
    location: 'Amalfi Coast, Italy',
    image: hotel5,
    rating: 4.6,
    reviews: 687,
    price: 225,
    originalPrice: 280,
    amenities: ['Historic', 'Terrace', 'Breakfast'],
  },
  {
    id: 6,
    name: 'Metropolitan Grand Hotel',
    location: 'Tokyo, Japan',
    image: hotel6,
    rating: 4.8,
    reviews: 3421,
    price: 210,
    amenities: ['City View', 'Gym', 'Concierge'],
  },
];

export function HotelListing() {
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('rating');
  const [visibleCount, setVisibleCount] = useState(6);
  const [selectedStars, setSelectedStars] = useState<number[]>([]);

  const filteredAndSortedHotels = useMemo(() => {
    const filtered = selectedStars.length
      ? hotels.filter((hotel) => selectedStars.includes(Math.floor(hotel.rating)))
      : hotels;

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'reviews':
          return b.reviews - a.reviews;
        default:
          return 0;
      }
    });
  }, [sortBy, selectedStars]);

  const visibleHotels = filteredAndSortedHotels.slice(0, visibleCount);
  const hasMore = visibleCount < filteredAndSortedHotels.length;

  return (
    <section id="hotels" className="py-16 bg-secondary/30">
      <div className="container">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Popular Hotels
            </h2>
            <p className="text-muted-foreground">
              Discover our hand-picked selection of amazing stays
            </p>
          </div>
          <Button
            variant="outline"
            className="lg:hidden self-start"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>

        {/* Content Grid */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <FiltersSidebar
            isOpen={showFilters}
            onClose={() => setShowFilters(false)}
            sortBy={sortBy}
            onSortChange={setSortBy}
            selectedStars={selectedStars}
            onStarsChange={setSelectedStars}
          />

          {/* Hotel Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {visibleHotels.map((hotel, index) => (
                <div
                  key={hotel.id}
                  className="animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <HotelCard hotel={hotel} />
                </div>
              ))}
            </div>

            {/* Load More */}
            {hasMore && (
              <div className="mt-12 text-center">
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => setVisibleCount((prev) => Math.min(prev + 3, hotels.length))}
                >
                  Load More Hotels ({hotels.length - visibleCount} remaining)
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
