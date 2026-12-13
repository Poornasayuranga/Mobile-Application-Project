import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type {
  CompositeScreenProps,
  NavigatorScreenParams,
} from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

// ---- Auth flow -------------------------------------------------------------

export type AuthStackParamList = {
  /** registeredUsername is set when we arrive here right after sign-up. */
  Login: { registeredUsername?: string } | undefined;
  Register: undefined;
};

// ---- Country stacks ----------------------------------------------------------

/**
 * Details only receives the country's ISO alpha-3 code (e.g. "LKA"), never
 * the whole object: the screen loads its own data.
 */
export type DetailsParams = { code: string };

/** Routes shared by every stack that can open a country. */
export type CountryStackParamList = {
  Details: DetailsParams;
};

export type HomeStackParamList = CountryStackParamList & {
  Home: undefined;
};

export type FavouritesStackParamList = CountryStackParamList & {
  Favourites: undefined;
};

// ---- Main tabs and root ------------------------------------------------------

export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  FavouritesTab: NavigatorScreenParams<FavouritesStackParamList>;
  ProfileTab: undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};

// ---- Screen prop helpers -----------------------------------------------------

export type AuthScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;

export type HomeScreenProps<T extends keyof HomeStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<HomeStackParamList, T>,
    BottomTabScreenProps<MainTabParamList>
  >;

export type FavouritesScreenProps<T extends keyof FavouritesStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<FavouritesStackParamList, T>,
    BottomTabScreenProps<MainTabParamList>
  >;

export type DetailsScreenProps = NativeStackScreenProps<
  CountryStackParamList,
  'Details'
>;

export type ProfileScreenProps = BottomTabScreenProps<
  MainTabParamList,
  'ProfileTab'
>;

// Lets useNavigation() without generics know every route in the app.
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
