import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ChatsListScreen from '../../../screens/ChatsListScreen';
import ChatScreen from '../../../screens/ChatScreen';
import { newHeaderOptions, slideTransition } from '../../config/theme';

const Stack = createNativeStackNavigator();

export const UserChatStack = () => (
  <Stack.Navigator screenOptions={{ ...newHeaderOptions, ...slideTransition }}>
    <Stack.Screen 
      name="ChatsList" 
      component={ChatsListScreen} 
      options={{ title: 'Conversas' }} 
    />
    <Stack.Screen 
      name="ChatScreen" 
      component={ChatScreen} 
      options={({ route }) => ({ 
        title: route.params?.name || 'Chat', 
        headerBackVisible: true, 
        headerLeft: undefined 
      })} 
    />
  </Stack.Navigator>
);