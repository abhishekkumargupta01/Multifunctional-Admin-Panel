import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Brand } from '@/types';

interface BrandState {
  items: Brand[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  statusFilter: string;
  dateRange: { start: string; end: string };
}

const mockBrands: Brand[] = [
  {
    id: 'brand-1',
    name: 'AcousticMax',
    logo: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?auto=format&fit=crop&w=100&h=100&q=80',
    description: 'Premium audio equipment and headphones.',
    totalProducts: 8,
    status: 'active',
    createdAt: '2026-04-01T10:00:00Z',
  },
  {
    id: 'brand-2',
    name: 'ClickPro',
    logo: 'https://images.unsplash.com/photo-1627398246416-018f698eb419?auto=format&fit=crop&w=100&h=100&q=80',
    description: 'High-performance mechanical keyboards.',
    totalProducts: 12,
    status: 'active',
    createdAt: '2026-04-05T12:00:00Z',
  },
  {
    id: 'brand-3',
    name: 'Optima',
    logo: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=100&h=100&q=80',
    description: 'Next-gen display technology.',
    totalProducts: 5,
    status: 'active',
    createdAt: '2026-04-10T14:30:00Z',
  },
];

const getInitialBrands = (): Brand[] => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('dashboard_brands');
    if (stored) {
      try { return JSON.parse(stored); } catch { return mockBrands; }
    }
  }
  return mockBrands;
};

const initialState: BrandState = {
  items: typeof window !== 'undefined' ? getInitialBrands() : mockBrands,
  isLoading: false,
  error: null,
  searchQuery: '',
  statusFilter: 'All',
  dateRange: { start: '', end: '' },
};

const brandSlice = createSlice({
  name: 'brands',
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setStatusFilter(state, action: PayloadAction<string>) {
      state.statusFilter = action.payload;
    },
    setDateRange(state, action: PayloadAction<{ start: string; end: string }>) {
      state.dateRange = action.payload;
    },
    addBrand(state, action: PayloadAction<Brand>) {
      state.items.unshift(action.payload);
      if (typeof window !== 'undefined') localStorage.setItem('dashboard_brands', JSON.stringify(state.items));
    },
    updateBrand(state, action: PayloadAction<Brand>) {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
        if (typeof window !== 'undefined') localStorage.setItem('dashboard_brands', JSON.stringify(state.items));
      }
    },
    deleteBrand(state, action: PayloadAction<string>) {
      state.items = state.items.filter(item => item.id !== action.payload);
      if (typeof window !== 'undefined') localStorage.setItem('dashboard_brands', JSON.stringify(state.items));
    }
  }
});

export const { setSearchQuery, setStatusFilter, setDateRange, addBrand, updateBrand, deleteBrand } = brandSlice.actions;
export default brandSlice.reducer;
