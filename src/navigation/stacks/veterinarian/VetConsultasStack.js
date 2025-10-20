import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ConsultasScreen from '../../../screens/VeterinarioScreen';
import DetalhesConsultaSharedScreen from '../../../screens/DetalhesConsultaSharedScreen';
import { newHeaderOptions } from '../../config/theme';

const Stack = createNativeStackNavigator();

export const VetConsultasStack = () => (
  <Stack.Navigator screenOptions={newHeaderOptions} initialRouteName="Consultas">
    <Stack.Screen
      name="Consultas"
      component={ConsultasScreen}
      options={{ title: 'Minhas Consultas' }}  // Consultas DO veterinário
    />
    <Stack.Screen
      name="DetalhesConsulta"
      component={DetalhesConsultaSharedScreen}
      options={{ title: 'Detalhes da Consulta', headerBackVisible: true, headerLeft: undefined }}
    />
  </Stack.Navigator>
);