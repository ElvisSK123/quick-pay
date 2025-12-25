import { Utensils, Wine, Trophy, LayoutGrid } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface CategoryFilterProps {
  selected: string;
  onChange: (category: string) => void;
}

const categories = [
  { id: 'all', label: 'All', icon: LayoutGrid },
  { id: 'restaurant', label: 'Restaurants', icon: Utensils },
  { id: 'bar', label: 'Bars', icon: Wine },
  { id: 'arena', label: 'Arenas', icon: Trophy },
];

export const CategoryFilter = ({ selected, onChange }: CategoryFilterProps) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((category) => {
        const Icon = category.icon;
        const isSelected = selected === category.id;
        
        return (
          <Button
            key={category.id}
            variant={isSelected ? 'default' : 'outline'}
            size="sm"
            onClick={() => onChange(category.id)}
            className={cn(
              "flex-shrink-0 gap-2",
              isSelected && "shadow-glow"
            )}
          >
            <Icon className="h-4 w-4" />
            {category.label}
          </Button>
        );
      })}
    </div>
  );
};
