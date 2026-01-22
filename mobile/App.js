import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Dashboard from './screens/Dashboard';
import ClientesScreen from './screens/ClientesScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#0066cc'
          },
          headerTintColor: 'white',
          headerTitleStyle: {
            fontWeight: 'bold'
          },
          tabBarActiveTintColor: '#0066cc',
          tabBarInactiveTintColor: '#999'
        }}
      >
        <Tab.Screen
          name="Dashboard"
          component={Dashboard}
          options={{
            title: 'Inicio',
            tabBarLabel: 'Inicio'
          }}
        />
        <Tab.Screen
          name="Clientes"
          component={ClientesScreen}
          options={{
            title: 'Clientes',
            tabBarLabel: 'Clientes'
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
