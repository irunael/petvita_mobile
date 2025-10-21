import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AgendaScreen from '../../../screens/Vet/AgendaScreen';
import AgendamentoScreen from '../../../screens/User/AgendamentoScreen';
import ScheduleFormScreen from '../../../screens/ScheduleFormScreen';
import SelectVetScreen from '../../../screens/SelectVetScreen';
import ReviewScreen from '../../../screens/ReviewScreen';
import SuccessScreen from '../../../screens/SuccessScreen';
import { newHeaderOptions, slideTransition } from '../../config/theme';

const Stack = createNativeStackNavigator();

export const UserAgendaStack = () => (
  <Stack.Navigator screenOptions={{ ...newHeaderOptions, ...slideTransition }}>
    <Stack.Screen
      name="Agenda"
      component={AgendaScreen}
      options={{ title: 'Agenda' }}
    />
    <Stack.Screen
      name="Agendamento"
      component={AgendamentoScreen}
      options={{ title: 'Agendar Consulta', headerBackVisible: true, headerLeft: undefined }}
    />
    <Stack.Screen
      name="ScheduleFormScreen"
      component={ScheduleFormScreen}
      options={{ title: 'Detalhes do Agendamento', headerBackVisible: true, headerLeft: undefined }}
    />
    <Stack.Screen
      name="SelectVetScreen"
      component={SelectVetScreen}
      options={{ title: 'Selecionar Veterinário', headerBackVisible: true, headerLeft: undefined }}
    />
    <Stack.Screen
      name="ReviewScreen"
      component={ReviewScreen}
      options={{ title: 'Revisar Agendamento' }}
    />
    <Stack.Screen
      name="SuccessScreen"
      component={SuccessScreen}
      options={{ title: 'Agendamento Concluído' }}
    />
  </Stack.Navigator>
);