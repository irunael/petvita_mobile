import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PetList from '../../../screens/PetList';
import AdicionarPetScreen from '../../../screens/User/AdicionarPetScreen';
import PetsScreen from '../../../screens/Petscreen';
import { newHeaderOptions, slideTransition } from '../../config/theme';

const Stack = createNativeStackNavigator();

export const UserPetsStack = () => (
  <Stack.Navigator screenOptions={{ ...newHeaderOptions, ...slideTransition }}>
    <Stack.Screen
      name="PetList"
      component={PetList}
      options={{ title: 'Meus Pets' }}
    />
    <Stack.Screen
      name="AddPet"
      component={AdicionarPetScreen}
      options={{ title: 'Adicionar Pet' }}
    />
    <Stack.Screen
      name="PetDetails"
      component={PetsScreen}
      options={{ title: 'Detalhes do Pet' }}
    />
  </Stack.Navigator>
);