import favouritesSlice, {
  favouriteAdded,
  favouriteRemoved,
  favouritesHydrated,
  favouriteToggled,
  initialFavouritesState,
  type FavouriteCountry,
  type FavouritesState,
} from '../favouritesSlice';

const reducer = favouritesSlice.reducer;

const sriLanka: FavouriteCountry = {
  code: 'LKA',
  name: 'Sri Lanka',
  flagUrl: 'https://flags.example/lk.png',
  region: 'Asia',
  capital: 'Sri Jayawardenepura Kotte',
};
const japan: FavouriteCountry = {
  code: 'JPN',
  name: 'Japan',
  flagUrl: 'https://flags.example/jp.png',
  region: 'Asia',
  capital: 'Tokyo',
};

const codes = (state: FavouritesState) => state.items.map(item => item.code);

describe('favouritesSlice', () => {
  it('starts empty', () => {
    expect(reducer(undefined, { type: 'unknown' })).toEqual(
      initialFavouritesState,
    );
  });

  it('adds new favourites to the top of the list', () => {
    let state = reducer(initialFavouritesState, favouriteAdded(sriLanka));
    state = reducer(state, favouriteAdded(japan));
    expect(codes(state)).toEqual(['JPN', 'LKA']);
  });

  it('never adds the same country twice', () => {
    let state = reducer(initialFavouritesState, favouriteAdded(sriLanka));
    state = reducer(state, favouriteAdded(sriLanka));
    expect(codes(state)).toEqual(['LKA']);
  });

  it('removes a favourite by code and ignores unknown codes', () => {
    let state = reducer(initialFavouritesState, favouriteAdded(sriLanka));
    state = reducer(state, favouriteAdded(japan));
    state = reducer(state, favouriteRemoved('LKA'));
    expect(codes(state)).toEqual(['JPN']);
    expect(codes(reducer(state, favouriteRemoved('XXX')))).toEqual(['JPN']);
  });

  it('toggle adds when missing and removes when present', () => {
    let state = reducer(initialFavouritesState, favouriteToggled(sriLanka));
    expect(codes(state)).toEqual(['LKA']);
    state = reducer(state, favouriteToggled(sriLanka));
    expect(codes(state)).toEqual([]);
  });

  it('hydrates from storage and drops duplicate entries', () => {
    const state = reducer(
      initialFavouritesState,
      favouritesHydrated([sriLanka, japan, sriLanka]),
    );
    expect(codes(state)).toEqual(['LKA', 'JPN']);
  });

  it('selectIsFavourite reflects the current list', () => {
    const state = { favourites: reducer(undefined, favouriteAdded(japan)) };
    const { selectIsFavourite } = favouritesSlice.selectors;
    expect(selectIsFavourite(state, 'JPN')).toBe(true);
    expect(selectIsFavourite(state, 'LKA')).toBe(false);
  });
});
