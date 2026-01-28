import { useState } from 'react';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Star, Wifi, Car, Utensils, Waves, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const amenities = [
  { id: 'wifi', label: 'Free Wi-Fi', icon: Wifi },
  { id: 'pool', label: 'Swimming Pool', icon: Waves },
  { id: 'parking', label: 'Free Parking', icon: Car },
  { id: 'breakfast', label: 'Breakfast Included', icon: Utensils },
];

export type SortOption = 'price-asc' | 'price-desc' | 'rating' | 'reviews';

interface FiltersSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  selectedStars: number[];
  onStarsChange: (stars: number[]) => void;
}

export function FiltersSidebar({
  isOpen = true,
  onClose,
  sortBy,
  onSortChange,
  selectedStars,
  onStarsChange,
}: FiltersSidebarProps) {
  const [priceRange, setPriceRange] = useState([50, 400]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const toggleStar = (star: number) => {
    const nextStars = selectedStars.includes(star)
      ? selectedStars.filter((s) => s !== star)
      : [...selectedStars, star];
    onStarsChange(nextStars);
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  return (
    <aside
      className={`
        ${isOpen ? 'block' : 'hidden lg:block'}
        w-full lg:w-72 shrink-0
      `}
    >
      <div className="filter-section space-y-6 sticky top-24">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-lg text-foreground">Filters</h3>
          {onClose && (
            <button onClick={onClose} className="lg:hidden p-1 hover:bg-accent rounded-lg">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Price Range */}
        <div>
          <Label className="text-sm font-medium text-foreground mb-4 block">
            Price Range
          </Label>
          <Slider
            value={priceRange}
            onValueChange={setPriceRange}
            min={0}
            max={1000}
            step={10}
            className="mb-3"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}+</span>
          </div>
        </div>

        {/* Star Rating */}
        <div>
          <Label className="text-sm font-medium text-foreground mb-4 block">
            Star Rating
          </Label>
          <div className="flex flex-wrap gap-2">
            {[5, 4, 3, 2, 1].map((star) => (
              <button
                key={star}
                onClick={() => toggleStar(star)}
                className={`
                  flex items-center gap-1 px-3 py-2 rounded-lg border text-sm transition-all
                  ${
                    selectedStars.includes(star)
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-background border-border hover:border-primary/50'
                  }
                `}
              >
                <Star
                  className={`w-4 h-4 ${
                    selectedStars.includes(star) ? 'fill-primary-foreground' : 'fill-amber-400 text-amber-400'
                  }`}
                />
                <span>{star}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Amenities */}
        <div>
          <Label className="text-sm font-medium text-foreground mb-4 block">
            Amenities
          </Label>
          <div className="space-y-3">
            {amenities.map((amenity) => (
              <div key={amenity.id} className="flex items-center gap-3">
                <Checkbox
                  id={amenity.id}
                  checked={selectedAmenities.includes(amenity.id)}
                  onCheckedChange={() => toggleAmenity(amenity.id)}
                />
                <amenity.icon className="w-4 h-4 text-muted-foreground" />
                <Label
                  htmlFor={amenity.id}
                  className="text-sm font-normal text-foreground cursor-pointer"
                >
                  {amenity.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Sort By */}
        <div>
          <Label className="text-sm font-medium text-foreground mb-4 block">
            Sort By
          </Label>
          <div className="space-y-2">
            {[
              { key: 'price-asc' as SortOption, label: 'Price: Low to High' },
              { key: 'price-desc' as SortOption, label: 'Price: High to Low' },
              { key: 'rating' as SortOption, label: 'Top Rated' },
              { key: 'reviews' as SortOption, label: 'Most Popular' },
            ].map((option) => (
              <button
                key={option.key}
                onClick={() => onSortChange(option.key)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                  sortBy === option.key
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Apply Button */}
        <Button className="w-full">Apply Filters</Button>
      </div>
    </aside>
  );
}
