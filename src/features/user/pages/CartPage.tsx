import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Header } from '@/shared/components/Header';
import { CartSheet } from '../components/CartSheet';

const CartPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to venues
        </Link>
        
        <CartSheet />
      </main>
    </div>
  );
};

export default CartPage;
