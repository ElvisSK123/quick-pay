import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Camera, QrCode, Keyboard } from 'lucide-react';
import { Header } from '@/shared/components/Header';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { venues } from '@/database';

const ScanQRPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showManualEntry, setShowManualEntry] = useState(false);
  const [tableCode, setTableCode] = useState('');

  const handleManualEntry = () => {
    if (!tableCode.trim()) {
      toast({
        title: 'Enter table code',
        description: 'Please enter the code printed on your table',
        variant: 'destructive',
      });
      return;
    }

    // Simulate table code lookup - in real app this would verify the code
    const randomVenue = venues[Math.floor(Math.random() * venues.length)];
    toast({
      title: 'Table found!',
      description: `Connected to ${randomVenue.name}`,
    });
    navigate(`/venue/${randomVenue.id}`);
  };

  const simulateScan = () => {
    // In a real app, this would use the camera to scan QR codes
    const randomVenue = venues[Math.floor(Math.random() * venues.length)];
    toast({
      title: 'QR Code scanned!',
      description: `Opening menu for ${randomVenue.name}`,
    });
    navigate(`/venue/${randomVenue.id}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-6 max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to venues
        </Link>

        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-foreground">Scan Table QR</h1>
          <p className="text-muted-foreground mt-2">
            Point your camera at the QR code on your table to start ordering
          </p>
        </div>

        {/* Scanner Placeholder */}
        <div className="relative aspect-square rounded-2xl bg-secondary border-2 border-dashed border-border overflow-hidden mb-6">
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-xl border-2 border-primary animate-pulse" />
              <QrCode className="h-24 w-24 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground mt-4">Camera viewfinder</p>
          </div>
          
          {/* Corner markers */}
          <div className="absolute top-4 left-4 h-12 w-12 border-l-4 border-t-4 border-primary rounded-tl-lg" />
          <div className="absolute top-4 right-4 h-12 w-12 border-r-4 border-t-4 border-primary rounded-tr-lg" />
          <div className="absolute bottom-4 left-4 h-12 w-12 border-l-4 border-b-4 border-primary rounded-bl-lg" />
          <div className="absolute bottom-4 right-4 h-12 w-12 border-r-4 border-b-4 border-primary rounded-br-lg" />
        </div>

        <Button variant="hero" size="lg" className="w-full mb-4" onClick={simulateScan}>
          <Camera className="h-5 w-5 mr-2" />
          Simulate QR Scan
        </Button>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-background px-4 text-muted-foreground">or</span>
          </div>
        </div>

        {showManualEntry ? (
          <div className="space-y-4 animate-fade-in">
            <input
              type="text"
              value={tableCode}
              onChange={(e) => setTableCode(e.target.value.toUpperCase())}
              placeholder="Enter table code (e.g., T-42)"
              className="w-full h-12 rounded-xl border border-border bg-card px-4 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-center uppercase tracking-wider font-mono"
              maxLength={10}
            />
            <Button variant="outline" size="lg" className="w-full" onClick={handleManualEntry}>
              Find Table
            </Button>
          </div>
        ) : (
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => setShowManualEntry(true)}
          >
            <Keyboard className="h-5 w-5 mr-2" />
            Enter Table Code Manually
          </Button>
        )}

        <p className="text-center text-sm text-muted-foreground mt-8">
          Don't have a QR code? Browse all venues on the{' '}
          <Link to="/" className="text-primary hover:underline">
            homepage
          </Link>
        </p>
      </main>
    </div>
  );
};

export default ScanQRPage;
