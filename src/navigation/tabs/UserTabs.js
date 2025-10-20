import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image } from 'react-native';
import { UserAgendaStack } from '../stacks/user/UserAgendaStack';
import { UserConsultasStack } from '../stacks/user/UserConsultasStack';
import { UserPetsStack } from '../stacks/user/UserPetsStack';
import { UserChatStack } from '../stacks/user/UserChatStack';
import { UserConfigStack } from '../stacks/user/UserConfigStack';
import { tabBarOptions } from '../config/theme';

// Ícones
import icone from '../../assets/icone.png';
import iconeVeterinario from '../../assets/veterinario.png';
import iconePet from '../../assets/pet.png';
import iconeChat from '../../assets/Chat.png.png';
import iconePessoa from '../../assets/pessoa.png';

const Tab = createBottomTabNavigator();

export const UserTabs = () => (
  <Tab.Navigator screenOptions={tabBarOptions}>
    <Tab.Screen
      name="Agenda"
      component={UserAgendaStack}
      options={{
        tabBarIcon: ({ color, size }) => (
          <Image
            source={icone}
            style={{
              width: size * 1.2,
              height: size * 1.2,
              tintColor: color,
            }}
            resizeMode="contain"
          />
        ),
      }}
    />

    <Tab.Screen
      name="Minhas Consultas"
      component={UserConsultasStack}
      options={{
        tabBarIcon: ({ color, size }) => (
          <Image
            source={iconeVeterinario}
            style={{
              width: size * 1.2,
              height: size * 1.2,
              tintColor: color,
            }}
            resizeMode="contain"
          />
        ),
      }}
    />

    <Tab.Screen
      name="Home"
      component={UserPetsStack}
      options={{
        tabBarIcon: ({ color, size }) => (
          <Image
            source={iconePet}
            style={{
              width: size,
              height: size,
              tintColor: color,
            }}
            resizeMode="contain"
          />
        ),
      }}
    />

    <Tab.Screen
      name="Chat"
      component={UserChatStack}
      options={{
        tabBarIcon: ({ color, size }) => (
          <Image
            source={iconeChat}
            style={{
              width: size,
              height: size,
              tintColor: color,
            }}
            resizeMode="contain"
          />
        ),
      }}
    />

    <Tab.Screen
      name="Configurações"
      component={UserConfigStack}
      options={{
        tabBarIcon: ({ color, size }) => (
          <Image
            source={iconePessoa}
            style={{
              width: size,
              height: size,
              tintColor: color,
            }}
            resizeMode="contain"
          />
        ),
      }}
    />
  </Tab.Navigator>
);