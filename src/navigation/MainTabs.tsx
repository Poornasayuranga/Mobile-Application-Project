import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAppSelector } from '@/app/hooks';
import { selectFavouriteCount } from '@/features/favourites/favouritesSlice';
import { ProfileScreen } from '@/features/profile/screens/ProfileScreen';
import { Icon, type IconName } from '@/shared/components';
import { FavouritesStack } from './FavouritesStack';
import { HomeStack } from './HomeStack';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

const tabIcons: Record<keyof MainTabParamList, IconName> = {
  HomeTab: 'compass',
  FavouritesTab: 'heart',
  ProfileTab: 'user',
};

const renderTabIcon =
  (name: keyof MainTabParamList) =>
  ({ color, size }: { color: string; size: number }) =>
    <Icon name={tabIcons[name]} color={color} size={size} />;

export function MainTabs() {
  const favouriteCount = useAppSelector(selectFavouriteCount);
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: renderTabIcon(route.name),
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{ title: 'Explore' }}
      />
      <Tab.Screen
        name="FavouritesTab"
        component={FavouritesStack}
        options={{
          title: 'Wishlist',
          tabBarBadge: favouriteCount > 0 ? favouriteCount : undefined,
          tabBarAccessibilityLabel: `Wishlist, ${favouriteCount} saved`,
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{ title: 'Profile', headerShown: true }}
      />
    </Tab.Navigator>
  );
}
