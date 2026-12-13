import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { authApi } from '@/features/auth/authApi';
import authSlice from '@/features/auth/authSlice';
import { countriesApi } from '@/features/countries/countriesApi';
import favouritesSlice from '@/features/favourites/favouritesSlice';
import themeSlice from '@/features/settings/themeSlice';
import { listenerMiddleware } from './listenerMiddleware';

const rootReducer = combineReducers({
  [authSlice.reducerPath]: authSlice.reducer,
  [favouritesSlice.reducerPath]: favouritesSlice.reducer,
  [themeSlice.reducerPath]: themeSlice.reducer,
  [authApi.reducerPath]: authApi.reducer,
  [countriesApi.reducerPath]: countriesApi.reducer,
});

export function setupStore(preloadedState?: Partial<RootState>) {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: getDefaultMiddleware =>
      getDefaultMiddleware()
        .prepend(listenerMiddleware.middleware)
        .concat(authApi.middleware, countriesApi.middleware),
  });
}

export const store = setupStore();

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore['dispatch'];
