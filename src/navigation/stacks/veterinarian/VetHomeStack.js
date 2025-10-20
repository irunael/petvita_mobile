import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PrincipalScreen from '../../../screens/PrincipalScreen';
import { newHeaderOptions, slideTransition } from '../../config/theme';

const Stack = createNativeStackNavigator();

export const VetHomeStack = () => (
  <Stack.Navigator screenOptions={{ ...newHeaderOptions, ...slideTransition }}>
    <Stack.Screen 
      name="HomeTab" 
      component={PrincipalScreen} 
      options={{ title: 'Home Veterinário' }}  // Home específico para vet
    />
  </Stack.Navigator>
);