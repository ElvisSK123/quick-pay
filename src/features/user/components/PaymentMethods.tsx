import { Smartphone, CreditCard, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PaymentMethodsProps {
  selected: 'momo' | 'airtel' | 'card';
  onChange: (method: 'momo' | 'airtel' | 'card') => void;
}

const methods = [
  {
    id: 'momo' as const,
    name: 'MTN MoMo',
    description: 'Pay with MTN Mobile Money',
    icon: Smartphone,
    color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  },
  {
    id: 'airtel' as const,
    name: 'Airtel Money',
    description: 'Pay with Airtel Money',
    icon: Wallet,
    color: 'bg-red-500/20 text-red-400 border-red-500/30',
  },
  {
    id: 'card' as const,
    name: 'Card Payment',
    description: 'Visa, Mastercard, or Debit',
    icon: CreditCard,
    color: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  },
];

export const PaymentMethods = ({ selected, onChange }: PaymentMethodsProps) => {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-muted-foreground">Payment Method</h3>
      <div className="grid gap-3">
        {methods.map((method) => {
          const Icon = method.icon;
          const isSelected = selected === method.id;
          
          return (
            <button
              key={method.id}
              onClick={() => onChange(method.id)}
              className={cn(
                "flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left",
                isSelected
                  ? "border-primary bg-primary/10"
                  : "border-border bg-card hover:border-primary/50"
              )}
            >
              <div className={cn("flex h-12 w-12 items-center justify-center rounded-lg", method.color)}>
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="font-semibold text-foreground">{method.name}</p>
                <p className="text-sm text-muted-foreground">{method.description}</p>
              </div>
              <div className="ml-auto">
                <div
                  className={cn(
                    "h-5 w-5 rounded-full border-2 transition-all",
                    isSelected
                      ? "border-primary bg-primary"
                      : "border-muted-foreground"
                  )}
                >
                  {isSelected && (
                    <div className="h-full w-full flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-primary-foreground" />
                    </div>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
