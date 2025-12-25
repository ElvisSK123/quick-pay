import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Header } from '@/components/Header';
import { PaymentMethods } from '@/components/PaymentMethods';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/hooks/use-toast';
import { Order } from '@/types';

const Checkout = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { items, venueId, venueName, totalPrice, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<'momo' | 'airtel' | 'card'>('momo');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-RW', {
      style: 'currency',
      currency: 'RWF',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const generateOrderId = () => {
    return Math.random().toString(36).substring(2, 10).toUpperCase();
  };

  const handlePayment = async () => {
    if ((paymentMethod === 'momo' || paymentMethod === 'airtel') && !phoneNumber) {
      toast({
        title: 'Phone number required',
        description: 'Please enter your phone number to proceed',
        variant: 'destructive',
      });
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const order: Order = {
      id: generateOrderId(),
      items,
      total: totalPrice,
      status: 'pending',
      venueId: venueId || '',
      venueName: venueName || '',
      paymentMethod,
      createdAt: new Date(),
      qrCode: JSON.stringify({
        orderId: generateOrderId(),
        total: totalPrice,
        items: items.length,
        timestamp: Date.now(),
        signature: Math.random().toString(36).substring(2, 20),
      }),
    };

    clearCart();
    
    // Navigate to receipt page with order data
    navigate('/receipt', { state: { order } });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground">No items to checkout</h1>
          <Link to="/">
            <Button className="mt-4">Browse venues</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-6 max-w-lg">
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to cart
        </Link>

        <h1 className="text-2xl font-bold text-foreground mb-6">Checkout</h1>

        {/* Order Summary */}
        <div className="bg-card rounded-xl border border-border p-4 mb-6">
          <h3 className="font-semibold text-foreground mb-3">Order Summary</h3>
          <div className="space-y-2">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {item.quantity}x {item.name}
                </span>
                <span className="text-foreground">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="border-t border-border mt-3 pt-3 flex justify-between">
            <span className="font-semibold text-foreground">Total</span>
            <span className="text-lg font-bold text-primary">{formatPrice(totalPrice)}</span>
          </div>
        </div>

        {/* Payment Method */}
        <PaymentMethods selected={paymentMethod} onChange={setPaymentMethod} />

        {/* Phone Number Input */}
        {(paymentMethod === 'momo' || paymentMethod === 'airtel') && (
          <div className="mt-6">
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder={paymentMethod === 'momo' ? '078 XXX XXXX' : '073 XXX XXXX'}
              className="w-full h-12 rounded-xl border border-border bg-card px-4 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        )}

        {/* Pay Button */}
        <Button
          variant="hero"
          size="xl"
          className="w-full mt-8"
          onClick={handlePayment}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <>
              <Loader2 className="h-5 w-5 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            <>Pay {formatPrice(totalPrice)}</>
          )}
        </Button>

        <p className="text-center text-sm text-muted-foreground mt-4">
          Your payment is secured and encrypted
        </p>
      </main>
    </div>
  );
};

export default Checkout;
