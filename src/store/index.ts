import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import productReducer from './productSlice';
import orderReducer from './orderSlice';
import uiReducer from './uiSlice';
import categoryReducer from './categorySlice';
import brandReducer from './brandSlice';
import inventoryReducer from './inventorySlice';
import couponReducer from './couponSlice';
import reviewReducer from './reviewSlice';
import analyticsReducer from './analyticsSlice';
import notificationReducer from './notificationSlice';
import supportReducer from './supportSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productReducer,
    orders: orderReducer,
    ui: uiReducer,
    categories: categoryReducer,
    brands: brandReducer,
    inventory: inventoryReducer,
    coupons: couponReducer,
    reviews: reviewReducer,
    analytics: analyticsReducer,
    notifications: notificationReducer,
    support: supportReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
