import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { FavoriteItem } from '../types';
import { loadFromStorage } from './storage';
import { loggedOut } from './authSlice';

interface FavoritesState {
  items: FavoriteItem[];
}

const initialState: FavoritesState = {
  items: loadFromStorage<FavoriteItem[]>('favorites', []),
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<FavoriteItem>) {
      const index = state.items.findIndex((item) => item.id === action.payload.id);
      if (index >= 0) {
        state.items.splice(index, 1);
      } else {
        state.items.push(action.payload);
      }
    },
    mergeFavorites(state, action: PayloadAction<FavoriteItem[]>) {
      for (const remote of action.payload) {
        if (!state.items.some((item) => item.id === remote.id)) {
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

export const { toggleFavorite, mergeFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
