import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { cn } from '@/lib/utils';

export const CartSheet = () => {
  const { items, venueName, updateQuantity, removeItem, totalPrice, clearCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-RW', {
      style: 'currency',
      currency: 'RWF',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary mb-4">
          <ShoppingBag className="h-10 w-10 text-muted-foreground" />
        </div>
        <h2 className="text-xl font-bold text-foreground">Your cart is empty</h2>
        <p className="mt-2 text-muted-foreground">
          Add items from a venue to get started
        </p>
        <Link to="/">
          <Button className="mt-6">Browse Venues</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
        <div>
          <h2 className="text-xl font-bold text-foreground">Your Cart</h2>
          {venueName && (
            <p className="text-sm text-muted-foreground">From {venueName}</p>
          )}
        </div>
        <Button variant="ghost" size="sm" onClick={clearCart} className="text-destructive hover:text-destructive">
          Clear all
        </Button>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex gap-4 p-3 rounded-xl bg-secondary/50 animate-fade-in"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-20 w-20 rounded-lg object-cover"
            />
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-foreground">{item.name}</h3>
                <p className="text-sm text-primary font-medium">
                  {formatPrice(item.price)}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 bg-card rounded-lg p-1">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-7 w-7"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-6 text-center font-semibold">{item.quantity}</span>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-7 w-7"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 text-destructive hover:text-destructive"
                  onClick={() => removeItem(item.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="border-t border-border pt-4 mt-4 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="text-lg font-bold text-foreground">{formatPrice(totalPrice)}</span>
        </div>
        <Link to="/checkout" className="block">
          <Button variant="hero" size="lg" className="w-full">
            Proceed to Payment
          </Button>
        </Link>
      </div>
    </div>
  );
};
