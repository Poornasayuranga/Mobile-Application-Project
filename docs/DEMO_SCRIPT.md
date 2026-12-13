# Demo video script (≤ 3 minutes)

## Part 1: app flow (~1 min, no narration needed)

1. Open the app → Login. Tap **Sign in** empty to show validation errors.
2. Tap **Use demo account** → **Sign in** → Home greets "Hi, Emily".
3. Scroll the list → open a country → Details (flag, facts, borders).
4. Tap the heart → back → open the **Wishlist** tab (badge shows 1).
5. **Kill the app** (recent apps → swipe away) → reopen → still signed in,
   wishlist still there.
6. Explore tab: **type fast** "united" (the spinner shows; the list only
   changes after the pause) → tap **Europe** → tap **Landlocked** → type
   "xyz" → empty state → **Clear filters**.
7. Profile → toggle **Dark mode** (optional: restart to show it is kept).

## Part 2: code walkthrough (~2 min, narrated)

| Time | Show | Say |
|---|---|---|
| 0:00 | `src/` tree | Feature-based folders: app, navigation, features, shared, theme |
| 0:15 | `navigation/types.ts`, `RootNavigator.tsx` | Typed params; root swaps AuthStack/MainTabs on auth status; Details gets only `code` |
| 0:35 | `app/store.ts`, `countriesApi.ts` | Redux Toolkit store; RTK Query endpoints, pagination, caching |
| 0:55 | `auth/tokenStorage.ts`, `authThunks.ts` | Session only in Keychain; restore + refresh + sign out |
| 1:15 | `app/listenerMiddleware.ts`, `favourites/persistence.ts` | Favourites saved to AsyncStorage on change, hydrated in `bootstrapApp` |
| 1:30 | `shared/hooks/useDebounce.ts`, `hooks/useCountrySearch.ts` | Twist: 400 ms debounce, raw vs debounced text |
| 1:45 | `filterCountries.ts` | Pure filter, accent-insensitive, chips combine with AND, empty-state message |
| 1:55 | Terminal: `npm run check` | Typecheck, lint, 48 Jest tests |
