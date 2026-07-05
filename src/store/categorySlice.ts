import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Category } from '@/types';

interface CategoryState {
  items: Category[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  statusFilter: string;
  dateRange: { start: string; end: string };
}

const mockCategories: Category[] = [
  {
    id: 'cat-1',
    name: 'Audio',
    description: 'Headphones, speakers, and sound systems.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&h=400&q=80',
    productCount: 15,
    status: 'active',
    createdAt: '2026-05-10T10:00:00Z',
  },
  {
    id: 'cat-2',
    name: 'Peripherals',
    description: 'Keyboards, mice, and desk accessories.',
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=400&h=400&q=80',
    productCount: 24,
    status: 'active',
    createdAt: '2026-05-11T11:00:00Z',
  },
  {
    id: 'cat-3',
    name: 'Displays',
    description: 'Monitors, projectors, and screens.',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=400&h=400&q=80',
    productCount: 8,
    status: 'active',
    createdAt: '2026-05-12T09:30:00Z',
  },
  {
    id: 'cat-4',
    name: 'Wearables',
    description: 'Smartwatches, fitness trackers, and VR.',
    image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=400&h=400&q=80',
    productCount: 12,
    status: 'active',
    createdAt: '2026-05-13T14:20:00Z',
  }
];

const getInitialCategories = (): Category[] => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('dashboard_categories');
    if (stored) {
      try { return JSON.parse(stored); } catch { return mockCategories; }
    }
  }
  return mockCategories;
};

const initialState: CategoryState = {
  items: typeof window !== 'undefined' ? getInitialCategories() : mockCategories,
  isLoading: false,
  error: null,
  searchQuery: '',
  statusFilter: 'All',
  dateRange: { start: '', end: '' },
};

const categorySlice = createSlice({
  name: 'categories',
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
    addCategory(state, action: PayloadAction<Category>) {
      state.items.unshift(action.payload);
      if (typeof window !== 'undefined') localStorage.setItem('dashboard_categories', JSON.stringify(state.items));
    },
    updateCategory(state, action: PayloadAction<Category>) {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
        if (typeof window !== 'undefined') localStorage.setItem('dashboard_categories', JSON.stringify(state.items));
      }
    },
    deleteCategory(state, action: PayloadAction<string>) {
      state.items = state.items.filter(item => item.id !== action.payload);
      if (typeof window !== 'undefined') localStorage.setItem('dashboard_categories', JSON.stringify(state.items));
    }
  }
});

export const { setSearchQuery, setStatusFilter, setDateRange, addCategory, updateCategory, deleteCategory } = categorySlice.actions;
export default categorySlice.reducer;
