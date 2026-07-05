export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'admin' | 'editor';
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  image: string;
  status: 'active' | 'draft' | 'archived';
  createdAt: string;
}

export interface OrderProduct {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface OrderTimelineEvent {
  status: 'pending' | 'confirmed' | 'processing' | 'packed' | 'shipped' | 'out_for_delivery' | 'delivered' | 'cancelled';
  date: string;
  description?: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerAvatar?: string;
  shippingAddress: string;
  billingAddress: string;
  products: OrderProduct[];
  subtotal: number;
  tax: number;
  shippingCharge: number;
  discount: number;
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'processing' | 'packed' | 'shipped' | 'out_for_delivery' | 'delivered' | 'cancelled';
  paymentStatus: 'paid' | 'pending' | 'failed' | 'refunded';
  paymentMethod: string;
  timeline: OrderTimelineEvent[];
  createdAt: string;
  updatedAt?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: string;
  avatar: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalSales: number;
  activeUsers: number;
  totalProducts: number;
  salesChartData: { month: string; revenue: number; sales: number }[];
  categoryChartData: { name: string; value: number; color: string }[];
  recentOrders: Order[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  description: string;
  totalProducts: number;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface InventoryStats {
  totalStock: number;
  lowStockItems: number;
  outOfStockItems: number;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  discountValue: number;
  usageLimit: number;
  usageCount: number;
  expiryDate: string;
  status: 'active' | 'inactive' | 'expired';
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  productName: string;
  customerId: string;
  customerName: string;
  customerAvatar?: string;
  rating: number;
  comment: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'order' | 'inventory' | 'customer' | 'system';
  isRead: boolean;
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  subject: string;
  message: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: string;
  updatedAt: string;
}
