import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartItem, Product } from '../types';
import { loadFromStorage } from './storage';
import { loggedOut } from './authSlice';

export interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: loadFromStorage<CartItem[]>('cart', []),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<Product>) {
      const product = action.payload;
      const existing = state.items.find((item) => item.id === product.id);

      if (existing) {
        existing.quantity = Math.min(existing.quantity + 1, existing.stock);
      } else if (product.stock > 0) {
        state.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          stock: product.stock,
          quantity: 1,
        });
      }
    },
    setQuantity(state, action: PayloadAction<{ id: number; quantity: number }>) {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (!item) return;
      item.quantity = Math.max(1, Math.min(action.payload.quantity, item.stock));
    },
    removeFromCart(state, action: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clearCart(state) {
      state.items = [];
    },
    mergeCart(state, action: PayloadAction<CartItem[]>) {
      for (const remote of action.payload) {
        const local = state.items.find((item) => item.id === remote.id);
        if (local) {
          local.quantity = Math.min(Math.max(local.quantity, remote.quantity), local.stock);
        } else {
          state.items.push(remote);
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loggedOut, (state) => {
      state.items = [];
    });
  },
});

export const { addToCart, setQuantity, removeFromCart, clearCart, mergeCart } = cartSlice.actions;

export const selectCartCount = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectCartTotal = (state: { cart: CartState }) =>
  Math.round(state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100) /
  100;

export default cartSlice.reducer;
