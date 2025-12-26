import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Check, Download, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Order } from '@/database/types';

interface QRReceiptProps {
  order: Order;
}

export const QRReceipt = ({ order }: QRReceiptProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-RW', {
      style: 'currency',
      currency: 'RWF',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-RW', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date);
  };

  return (
    <div
      className={`transform transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="flex flex-col items-center text-center mb-8">
        <div className="flex h-16 w-16 items-center justify-center rounded-full gradient-primary mb-4 animate-pulse-glow">
          <Check className="h-8 w-8 text-primary-foreground" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">Payment Successful!</h2>
        <p className="text-muted-foreground mt-1">
          Show this QR code to collect your order
        </p>
      </div>

      <div className="bg-card rounded-2xl border border-border p-6 shadow-card">
        {/* QR Code */}
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-foreground rounded-xl">
            <QRCodeSVG
              value={order.qrCode}
              size={200}
              level="H"
              includeMargin={false}
              fgColor="hsl(20, 14%, 4%)"
              bgColor="hsl(36, 33%, 95%)"
            />
          </div>
        </div>

        {/* Order Details */}
        <div className="space-y-4">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Order ID</span>
            <span className="font-mono font-medium text-foreground">#{order.id}</span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Venue</span>
            <span className="font-medium text-foreground">{order.venueName}</span>
          </div>
          
          {order.tableNumber && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Table</span>
              <span className="font-medium text-foreground">{order.tableNumber}</span>
            </div>
          )}
          
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Time</span>
            <span className="font-medium text-foreground">{formatDate(order.createdAt)}</span>
          </div>

          <div className="border-t border-border pt-4">
            <div className="space-y-2 mb-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {item.quantity}x {item.name}
                  </span>
                  <span className="font-medium text-foreground">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            
            <div className="flex justify-between text-lg font-bold">
              <span className="text-foreground">Total</span>
              <span className="text-primary">{formatPrice(order.total)}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-6">
          <Button variant="outline" className="flex-1">
            <Download className="h-4 w-4 mr-2" />
            Save
          </Button>
          <Button variant="outline" className="flex-1">
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>
      </div>

      <p className="text-center text-sm text-muted-foreground mt-6">
        This QR code expires in 30 minutes
      </p>
    </div>
  );
};
