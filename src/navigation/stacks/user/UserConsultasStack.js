import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import UserConsultasScreen from '../../../screens/UserConsultasScreen';
import DetalhesConsultaScreen from '../../../screens/Vet/DetalhesConsultaScreen';
import { newHeaderOptions, slideTransition } from '../../config/theme';

const Stack = createNativeStackNavigator();

export const UserConsultasStack = () => (
  <Stack.Navigator screenOptions={{ ...newHeaderOptions, ...slideTransition }}>
    <Stack.Screen 
      name="MinhasConsultas" 
      component={UserConsultasScreen} 
      options={{ title: 'Minhas Consultas' }} 
    />
    <Stack.Screen 
      name="DetalhesConsulta" 
      component={DetalhesConsultaScreen} 
      options={{ title: 'Detalhes da Consulta', headerBackVisible: true, headerLeft: undefined }} 
    />
  </Stack.Navigator>
);