import { useLocation, Navigate, Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { Header } from '@/shared/components/Header';
import { QRReceipt } from '../components/QRReceipt';
import { Button } from '@/components/ui/button';
import { Order } from '@/database/types';

const ReceiptPage = () => {
  const location = useLocation();
  const order = location.state?.order as Order | undefined;

  if (!order) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-8 max-w-md">
        <QRReceipt order={order} />
        
        <Link to="/" className="block mt-8">
          <Button variant="outline" size="lg" className="w-full">
            <Home className="h-5 w-5 mr-2" />
            Back to Home
          </Button>
        </Link>
      </main>
    </div>
  );
};

export default ReceiptPage;
