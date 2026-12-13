import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { User } from './types';

/**
 * - restoring: app just started, we are reading the Keychain
 * - authenticated / unauthenticated: decides which navigator is shown
 */
export type AuthStatus = 'restoring' | 'authenticated' | 'unauthenticated';

export type AuthState = {
  status: AuthStatus;
  user: User | null;
};

export const initialAuthState: AuthState = {
  status: 'restoring',
  user: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState: initialAuthState,
  reducers: {
    sessionStarted(state, action: PayloadAction<User>) {
      state.status = 'authenticated';
      state.user = action.payload;
    },
    userUpdated(state, action: PayloadAction<User>) {
      if (state.status === 'authenticated') {
        state.user = action.payload;
      }
    },
    sessionEnded(state) {
      state.status = 'unauthenticated';
      state.user = null;
    },
  },
  selectors: {
    selectAuthStatus: state => state.status,
    selectCurrentUser: state => state.user,
    selectIsAuthenticated: state => state.status === 'authenticated',
  },
});

export const { sessionStarted, userUpdated, sessionEnded } = authSlice.actions;
export const { selectAuthStatus, selectCurrentUser, selectIsAuthenticated } =
  authSlice.selectors;
export default authSlice;
