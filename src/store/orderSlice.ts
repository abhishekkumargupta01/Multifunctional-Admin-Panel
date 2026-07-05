import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Order } from '@/types';

interface OrderState {
  items: Order[];
  isLoading: boolean;
  error: string | null;
  statusFilter: string;
  paymentFilter: string;
  searchQuery: string;
  dateRange: { start: string; end: string };
}

const mockOrders: Order[] = [
  {
    id: 'ORD-89312',
    customerName: 'John Doe',
    customerEmail: 'john.doe@example.com',
    customerAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    shippingAddress: '123 Tech Avenue, San Francisco, CA 94105',
    billingAddress: '123 Tech Avenue, San Francisco, CA 94105',
    products: [
      { productId: 'prod-1', name: 'AcousticMax Wireless Headphones', quantity: 1, price: 249.99 }
    ],
    subtotal: 249.99,
    tax: 20.00,
    shippingCharge: 0,
    discount: 10.00,
    totalAmount: 259.99,
    status: 'delivered',
    paymentStatus: 'paid',
    paymentMethod: 'Credit Card (Visa)',
    timeline: [
      { status: 'pending', date: '2026-06-30T10:00:00Z', description: 'Order placed successfully' },
      { status: 'processing', date: '2026-06-30T10:05:00Z', description: 'Payment confirmed' },
      { status: 'shipped', date: '2026-06-30T16:30:00Z', description: 'Package handed to courier' },
      { status: 'out_for_delivery', date: '2026-07-01T08:15:00Z', description: 'Out for delivery' },
      { status: 'delivered', date: '2026-07-01T14:30:00Z', description: 'Delivered to customer' },
    ],
    createdAt: '2026-06-30T10:00:00Z',
    updatedAt: '2026-07-01T14:30:00Z',
  },
  {
    id: 'ORD-89313',
    customerName: 'Jane Smith',
    customerEmail: 'jane.smith@example.com',
    customerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    shippingAddress: '456 Innovation Blvd, Austin, TX 78701',
    billingAddress: '456 Innovation Blvd, Austin, TX 78701',
    products: [
      { productId: 'prod-2', name: 'ClickPro Mechanical Keyboard', quantity: 1, price: 139.99 },
      { productId: 'prod-5', name: 'Nomad Leather Backpack', quantity: 1, price: 189.00 }
    ],
    subtotal: 328.99,
    tax: 26.32,
    shippingCharge: 15.00,
    discount: 0,
    totalAmount: 370.31,
    status: 'processing',
    paymentStatus: 'paid',
    paymentMethod: 'PayPal',
    timeline: [
      { status: 'pending', date: '2026-07-02T10:10:00Z', description: 'Order placed' },
      { status: 'processing', date: '2026-07-02T10:15:00Z', description: 'Payment verified, preparing items' },
    ],
    createdAt: '2026-07-02T10:10:00Z',
    updatedAt: '2026-07-02T10:15:00Z',
  },
  {
    id: 'ORD-89314',
    customerName: 'Bob Johnson',
    customerEmail: 'bob.johnson@example.com',
    customerAvatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop',
    shippingAddress: '789 Startup Way, Seattle, WA 98109',
    billingAddress: '789 Startup Way, Seattle, WA 98109',
    products: [
      { productId: 'prod-6', name: 'DeskShield Felt Desk Mat', quantity: 2, price: 34.99 }
    ],
    subtotal: 69.98,
    tax: 5.60,
    shippingCharge: 5.00,
    discount: 0,
    totalAmount: 80.58,
    status: 'shipped',
    paymentStatus: 'paid',
    paymentMethod: 'Apple Pay',
    timeline: [
      { status: 'pending', date: '2026-07-02T16:00:00Z', description: 'Order placed' },
      { status: 'confirmed', date: '2026-07-02T16:05:00Z', description: 'Payment confirmed' },
      { status: 'packed', date: '2026-07-02T16:30:00Z', description: 'Items packed' },
      { status: 'shipped', date: '2026-07-02T16:45:00Z', description: 'Tracking generated' },
    ],
    createdAt: '2026-07-02T16:00:00Z',
    updatedAt: '2026-07-02T16:45:00Z',
  },
  {
    id: 'ORD-89315',
    customerName: 'Alice Vance',
    customerEmail: 'alice.v@example.com',
    customerAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    shippingAddress: '321 Cloud Lane, Denver, CO 80202',
    billingAddress: '321 Cloud Lane, Denver, CO 80202',
    products: [
      { productId: 'prod-3', name: 'Optima 34" Curved Monitor', quantity: 1, price: 499.99 }
    ],
    subtotal: 499.99,
    tax: 40.00,
    shippingCharge: 25.00,
    discount: 50.00,
    totalAmount: 514.99,
    status: 'pending',
    paymentStatus: 'pending',
    paymentMethod: 'Bank Transfer',
    timeline: [
      { status: 'pending', date: '2026-07-03T09:00:00Z', description: 'Awaiting payment transfer' },
    ],
    createdAt: '2026-07-03T09:00:00Z',
    updatedAt: '2026-07-03T09:00:00Z',
  },
  {
    id: 'ORD-89316',
    customerName: 'Michael Scott',
    customerEmail: 'michael@dundermifflin.com',
    customerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    shippingAddress: '1725 Slough Avenue, Scranton, PA 18505',
    billingAddress: '1725 Slough Avenue, Scranton, PA 18505',
    products: [
      { productId: 'prod-6', name: 'DeskShield Felt Desk Mat', quantity: 1, price: 34.99 }
    ],
    subtotal: 34.99,
    tax: 2.80,
    shippingCharge: 0,
    discount: 0,
    totalAmount: 37.79,
    status: 'cancelled',
    paymentStatus: 'failed',
    paymentMethod: 'Credit Card (Mastercard)',
    timeline: [
      { status: 'pending', date: '2026-06-25T11:00:00Z', description: 'Order placed' },
      { status: 'cancelled', date: '2026-06-25T11:20:00Z', description: 'Payment declined, order cancelled' },
    ],
    createdAt: '2026-06-25T11:00:00Z',
    updatedAt: '2026-06-25T11:20:00Z',
  }
];

const getInitialOrders = (): Order[] => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('dashboard_orders_advanced');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return mockOrders;
      }
    }
  }
  return mockOrders;
};

const initialState: OrderState = {
  items: typeof window !== 'undefined' ? getInitialOrders() : mockOrders,
  isLoading: false,
  error: null,
  statusFilter: 'All',
  paymentFilter: 'All',
  searchQuery: '',
  dateRange: { start: '', end: '' },
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    fetchOrdersStart(state) {
      state.isLoading = true;
      state.error = null;
    },
    fetchOrdersSuccess(state, action: PayloadAction<Order[]>) {
      state.items = action.payload;
      state.isLoading = false;
    },
    fetchOrdersFailure(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },
    updateOrderStatus(state, action: PayloadAction<{ id: string; status: Order['status']; paymentStatus?: Order['paymentStatus'] }>) {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index].status = action.payload.status;
        state.items[index].updatedAt = new Date().toISOString();
        
        // Add timeline event
        state.items[index].timeline.push({
          status: action.payload.status,
          date: new Date().toISOString(),
          description: `Status updated to ${action.payload.status}`
        });

        if (action.payload.paymentStatus) {
          state.items[index].paymentStatus = action.payload.paymentStatus;
        }
        if (typeof window !== 'undefined') {
          localStorage.setItem('dashboard_orders_advanced', JSON.stringify(state.items));
        }
      }
    },
    bulkUpdateOrderStatus(state, action: PayloadAction<{ ids: string[]; status: Order['status'] }>) {
      action.payload.ids.forEach(id => {
        const index = state.items.findIndex(item => item.id === id);
        if (index !== -1) {
          state.items[index].status = action.payload.status;
          state.items[index].updatedAt = new Date().toISOString();
          state.items[index].timeline.push({
            status: action.payload.status,
            date: new Date().toISOString(),
            description: `Bulk status updated to ${action.payload.status}`
          });
          
          if (action.payload.status === 'delivered') {
            state.items[index].paymentStatus = 'paid';
          } else if (action.payload.status === 'cancelled') {
            state.items[index].paymentStatus = 'refunded';
          }
        }
      });
      if (typeof window !== 'undefined') {
        localStorage.setItem('dashboard_orders_advanced', JSON.stringify(state.items));
      }
    },
    bulkDeleteOrders(state, action: PayloadAction<string[]>) {
      state.items = state.items.filter(item => !action.payload.includes(item.id));
      if (typeof window !== 'undefined') {
        localStorage.setItem('dashboard_orders_advanced', JSON.stringify(state.items));
      }
    },
    deleteOrder(state, action: PayloadAction<string>) {
      state.items = state.items.filter(item => item.id !== action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('dashboard_orders_advanced', JSON.stringify(state.items));
      }
    },
    setStatusFilter(state, action: PayloadAction<string>) {
      state.statusFilter = action.payload;
    },
    setPaymentFilter(state, action: PayloadAction<string>) {
      state.paymentFilter = action.payload;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setDateRange(state, action: PayloadAction<{ start: string; end: string }>) {
      state.dateRange = action.payload;
    },
    addOrder(state, action: PayloadAction<Order>) {
      state.items.unshift(action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('dashboard_orders_advanced', JSON.stringify(state.items));
      }
    }
  }
});

export const {
  fetchOrdersStart,
  fetchOrdersSuccess,
  fetchOrdersFailure,
  updateOrderStatus,
  bulkUpdateOrderStatus,
  bulkDeleteOrders,
  deleteOrder,
  setStatusFilter,
  setPaymentFilter,
  setSearchQuery,
  setDateRange,
  addOrder,
} = orderSlice.actions;

export default orderSlice.reducer;
