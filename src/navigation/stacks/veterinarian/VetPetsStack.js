import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PetList from '../../../screens/PetList';
import PetsScreen from '../../../screens/Petscreen';
import { newHeaderOptions, slideTransition } from '../../config/theme';

const Stack = createNativeStackNavigator();

export const VetPetsStack = () => (
  <Stack.Navigator screenOptions={{ ...newHeaderOptions, ...slideTransition }}>
    <Stack.Screen
      name="PetList"
      component={PetList}
      options={{ title: 'Pets dos Clientes' }}  // Perspectiva diferente!
    />
    <Stack.Screen
      name="PetDetails"
      component={PetsScreen}
      options={{ title: 'Detalhes do Pet' }}
    />
  </Stack.Navigator>
);