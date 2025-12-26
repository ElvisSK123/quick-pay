import { Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MenuItem } from '@/database/types';
import { useCart } from '@/shared/context/CartContext';
import { cn } from '@/lib/utils';

interface MenuItemCardProps {
  item: MenuItem;
  venueId: string;
  venueName: string;
}

export const MenuItemCard = ({ item, venueId, venueName }: MenuItemCardProps) => {
  const { items, addItem, updateQuantity } = useCart();
  const cartItem = items.find((i) => i.id === item.id);
  const quantity = cartItem?.quantity || 0;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-RW', {
      style: 'currency',
      currency: 'RWF',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl bg-card border border-border/50 transition-all duration-300",
        item.isSoldOut
          ? "opacity-60"
          : "hover:border-primary/30 hover:shadow-glow"
      )}
    >
      <div className="flex gap-4 p-4">
        {/* Image */}
        <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg">
          <img
            src={item.image}
            alt={item.name}
            className={cn(
              "h-full w-full object-cover transition-transform duration-300",
              !item.isSoldOut && "group-hover:scale-110"
            )}
          />
          {item.isSoldOut && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/80">
              <Badge variant="soldout">Sold Out</Badge>
            </div>
          )}
          {item.isPopular && !item.isSoldOut && (
            <div className="absolute top-1 left-1">
              <Badge variant="popular" className="text-[10px] px-1.5 py-0.5">
                Popular
              </Badge>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between">
          <div>
            <h3 className="font-semibold text-foreground">{item.name}</h3>
            <p className="mt-0.5 text-sm text-muted-foreground line-clamp-2">
              {item.description}
            </p>
          </div>

          <div className="flex items-center justify-between mt-2">
            <span className="text-lg font-bold text-primary">
              {formatPrice(item.price)}
            </span>

            {!item.isSoldOut && (
              <div className="flex items-center gap-2">
                {quantity > 0 ? (
                  <div className="flex items-center gap-2 bg-secondary rounded-lg p-1">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7"
                      onClick={() => updateQuantity(item.id, quantity - 1)}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-6 text-center font-semibold">{quantity}</span>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7"
                      onClick={() => addItem(item, venueId, venueName)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <Button
                    size="sm"
                    onClick={() => addItem(item, venueId, venueName)}
                    className="h-8"
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
