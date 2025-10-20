import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image } from 'react-native';
import { VetPetsStack } from '../stacks/veterinarian/VetPetsStack';
import { VetChatStack } from '../stacks/veterinarian/VetChatStack';
import { VetHomeStack } from '../stacks/veterinarian/VetHomeStack';
import { VetConsultasStack } from '../stacks/veterinarian/VetConsultasStack';
import { VetConfigStack } from '../stacks/veterinarian/VetConfigStack';
import { tabBarOptions } from '../config/theme';

// Ícones
import iconeHome from '../../assets/icone.png';
import iconePet from '../../assets/pet.png';
import iconeMao from '../../assets/Chat.png.png';
import iconePessoa from '../../assets/pessoa.png';
import iconeVeterinario from '../../assets/veterinario.png';

const Tab = createBottomTabNavigator();

export const VeterinarianTabs = ({ route }) => {
  const { initialTab } = route.params || {};

  return (
    <Tab.Navigator
      initialRouteName={initialTab || "Home"}
      screenOptions={tabBarOptions}
    >
      <Tab.Screen
        name="Home"
        component={VetPetsStack}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Image
              source={iconeHome}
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
        component={VetChatStack}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Image
              source={iconeMao}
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
        name="Pets"
        component={VetHomeStack}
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
        name="Veterinario"
        component={VetConsultasStack}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Image
              source={iconeVeterinario}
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
        component={VetConfigStack}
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
};