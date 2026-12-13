import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DetailsScreen } from '@/features/countries/screens/DetailsScreen';
import { FavouritesScreen } from '@/features/favourites/screens/FavouritesScreen';
import type { FavouritesStackParamList } from './types';

const Stack = createNativeStackNavigator<FavouritesStackParamList>();

export function FavouritesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Favourites"
        component={FavouritesScreen}
        options={{ title: 'Wishlist' }}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{ title: '', headerBackButtonDisplayMode: 'minimal' }}
      />
    </Stack.Navigator>
  );
}
