import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import cartReducer from './cartSlice';
import favoritesReducer from './favoritesSlice';
import { saveToStorage } from './storage';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    favorites: favoritesReducer,
  },
});

let previous = store.getState();
store.subscribe(() => {
  const state = store.getState();
  if (state.cart.items !== previous.cart.items) saveToStorage('cart', state.cart.items);
  if (state.favorites.items !== previous.favorites.items) {
    saveToStorage('favorites', state.favorites.items);
  }
  previous = state;
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
