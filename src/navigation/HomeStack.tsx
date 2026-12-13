import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DetailsScreen } from '@/features/countries/screens/DetailsScreen';
import { HomeScreen } from '@/features/countries/screens/HomeScreen';
import type { HomeStackParamList } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false, title: 'Explore' }}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{ title: '', headerBackButtonDisplayMode: 'minimal' }}
      />
    </Stack.Navigator>
  );
}
