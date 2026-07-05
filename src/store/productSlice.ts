import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product } from '@/types';

interface ProductState {
  items: Product[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  categoryFilter: string;
  statusFilter: string;
  dateRange: { start: string; end: string };
}

const mockProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'AcousticMax Wireless Headphones',
    description: 'High-fidelity audio with hybrid active noise cancellation, 40 hours battery life, and memory foam earcups.',
    price: 249.99,
    category: 'Audio',
    stock: 42,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&h=400&q=80',
    status: 'active',
    createdAt: '2026-06-15T10:30:00Z',
  },
  {
    id: 'prod-2',
    name: 'ClickPro Mechanical Keyboard',
    description: 'Custom hot-swappable mechanical switches, RGB backlighting, aluminum frame, and wireless connectivity.',
    price: 139.99,
    category: 'Peripherals',
    stock: 18,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=400&h=400&q=80',
    status: 'active',
    createdAt: '2026-06-20T14:15:00Z',
  },
  {
    id: 'prod-3',
    name: 'Optima 34" Curved Monitor',
    description: 'UltraWide WQHD display with 144Hz refresh rate, HDR400, and fully adjustable ergonomic stand.',
    price: 499.99,
    category: 'Displays',
    stock: 7,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=400&h=400&q=80',
    status: 'active',
    createdAt: '2026-06-22T08:00:00Z',
  },
  {
    id: 'prod-4',
    name: 'FitTrack Activist Smartwatch',
    description: 'Heart rate tracking, GPS integration, blood oxygen monitoring, and 5 ATM water resistance.',
    price: 89.99,
    category: 'Wearables',
    stock: 0,
    image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=400&h=400&q=80',
    status: 'draft',
    createdAt: '2026-06-28T16:45:00Z',
  },
  {
    id: 'prod-5',
    name: 'Nomad Leather Backpack',
    description: 'Water-resistant full-grain leather, padded 16" laptop sleeve, and hidden pocket for travel security.',
    price: 189.00,
    category: 'Accessories',
    stock: 25,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&h=400&q=80',
    status: 'active',
    createdAt: '2026-06-01T11:20:00Z',
  },
  {
    id: 'prod-6',
    name: 'DeskShield Felt Desk Mat',
    description: 'Premium merino wool felt desk pad, non-slip backing, protecting desks from scratches.',
    price: 34.99,
    category: 'Office',
    stock: 120,
    image: 'https://images.unsplash.com/photo-1616440347437-b1c73416efc2?auto=format&fit=crop&w=400&h=400&q=80',
    status: 'active',
    createdAt: '2026-06-10T09:00:00Z',
  },
  {
    id: 'prod-7',
    name: 'HyperCharge 100W USB-C Cable',
    description: 'Braided nylon cable supporting PD 3.0 up to 100W charging and 10Gbps data speeds. Archived model.',
    price: 19.99,
    category: 'Cables',
    stock: 0,
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=400&h=400&q=80',
    status: 'archived',
    createdAt: '2025-12-05T12:00:00Z',
  }
];

const getInitialProducts = (): Product[] => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('dashboard_products');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return mockProducts;
      }
    }
  }
  return mockProducts;
};

const initialState: ProductState = {
  items: typeof window !== 'undefined' ? getInitialProducts() : mockProducts,
  isLoading: false,
  error: null,
  searchQuery: '',
  categoryFilter: 'All',
  statusFilter: 'All',
  dateRange: { start: '', end: '' },
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    fetchStart(state) {
      state.isLoading = true;
      state.error = null;
    },
    fetchSuccess(state, action: PayloadAction<Product[]>) {
      state.items = action.payload;
      state.isLoading = false;
    },
    fetchFailure(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },
    addProduct(state, action: PayloadAction<Product>) {
      state.items.unshift(action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('dashboard_products', JSON.stringify(state.items));
      }
    },
    updateProduct(state, action: PayloadAction<Product>) {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
        if (typeof window !== 'undefined') {
          localStorage.setItem('dashboard_products', JSON.stringify(state.items));
        }
      }
    },
    deleteProduct(state, action: PayloadAction<string>) {
      state.items = state.items.filter(item => item.id !== action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('dashboard_products', JSON.stringify(state.items));
      }
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setCategoryFilter(state, action: PayloadAction<string>) {
      state.categoryFilter = action.payload;
    },
    setStatusFilter(state, action: PayloadAction<string>) {
      state.statusFilter = action.payload;
    },
    setDateRange(state, action: PayloadAction<{ start: string; end: string }>) {
      state.dateRange = action.payload;
    }
  }
});

export const {
  fetchStart,
  fetchSuccess,
  fetchFailure,
  addProduct,
  updateProduct,
  deleteProduct,
  setSearchQuery,
  setCategoryFilter,
  setStatusFilter,
  setDateRange,
} = productSlice.actions;

export default productSlice.reducer;
