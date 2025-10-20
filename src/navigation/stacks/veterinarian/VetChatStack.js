import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ChatsListScreen from '../../../screens/ChatsListScreen';
import ChatScreen from '../../../screens/ChatScreen';
import { newHeaderOptions, slideTransition } from '../../config/theme';

const Stack = createNativeStackNavigator();

export const VetChatStack = () => (
  <Stack.Navigator screenOptions={{ ...newHeaderOptions, ...slideTransition }}>
    <Stack.Screen 
      name="ChatsList" 
      component={ChatsListScreen} 
      options={{ title: 'Conversas com Clientes' }}  // Perspectiva profissional
    />
    <Stack.Screen 
      name="Chat" 
      component={ChatScreen} 
      options={({ route }) => ({ 
        title: route.params?.vet?.name || 'Chat com Cliente', 
        headerBackVisible: true, 
        headerLeft: undefined 
      })} 
    />
  </Stack.Navigator>
);