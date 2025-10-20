import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ConfigurationScreen from '../../../screens/ConfigurationScreen';
import SecurityScreen from '../../../screens/SecurityScreen';
import { newHeaderOptions, slideTransition } from '../../config/theme';

const Stack = createNativeStackNavigator();

export const UserConfigStack = () => (
  <Stack.Navigator screenOptions={{ ...newHeaderOptions, ...slideTransition }}>
    <Stack.Screen 
      name="Configuration" 
      component={ConfigurationScreen} 
      options={{ title: 'Configurações' }} 
    />
    <Stack.Screen 
      name="Security" 
      component={SecurityScreen} 
      options={{ title: 'Segurança' }} 
    />
  </Stack.Navigator>
);