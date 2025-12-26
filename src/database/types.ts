// Database Types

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

// Staff types
export interface StaffMember {
  id: string;
  name: string;
  role: 'bartender' | 'waiter' | 'kitchen' | 'manager';
  venueId: string;
  isActive: boolean;
}

// Admin types
export interface AdminStats {
  totalRevenue: number;
  totalOrders: number;
  activeVenues: number;
  peakHour: string;
}
