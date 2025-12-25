export interface Venue {
  id: string;
  name: string;
  logo: string;
  category: 'restaurant' | 'bar' | 'arena';
  location: string;
  rating: number;
  isOpen: boolean;
  description: string;
  deliveryTime: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isSoldOut: boolean;
  isPopular?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'preparing' | 'ready' | 'completed';
  venueId: string;
  venueName: string;
  tableNumber?: string;
  paymentMethod: 'momo' | 'airtel' | 'card';
  createdAt: Date;
  qrCode: string;
}
