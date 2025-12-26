// Orders Data Layer
import { Order } from './types';

// In-memory order store (will be replaced with real DB)
let orders: Order[] = [];

export const createOrder = (order: Order): Order => {
  orders.push(order);
  return order;
};

export const getOrderById = (id: string): Order | undefined => {
  return orders.find((o) => o.id === id);
};

export const getOrdersByVenue = (venueId: string): Order[] => {
  return orders.filter((o) => o.venueId === venueId);
};

export const updateOrderStatus = (
  orderId: string,
  status: Order['status']
): Order | undefined => {
  const order = orders.find((o) => o.id === orderId);
  if (order) {
    order.status = status;
  }
  return order;
};

export const getActiveOrders = (venueId: string): Order[] => {
  return orders.filter(
    (o) => o.venueId === venueId && o.status !== 'completed'
  );
};

export const generateOrderId = (): string => {
  return Math.random().toString(36).substring(2, 10).toUpperCase();
};

export const generateQRCode = (orderId: string, total: number, itemCount: number): string => {
  return JSON.stringify({
    orderId,
    total,
    items: itemCount,
    timestamp: Date.now(),
    signature: Math.random().toString(36).substring(2, 20),
  });
};
