import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AppUser } from '../types';

interface AuthState {
  user: AppUser | null;
  initialized: boolean;
}

const initialState: AuthState = {
  user: null,
  initialized: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<AppUser | null>) {
      state.user = action.payload;
      state.initialized = true;
    },
    loggedOut(state) {
      state.user = null;
    },
  },
});

export const { setUser, loggedOut } = authSlice.actions;
export default authSlice.reducer;
