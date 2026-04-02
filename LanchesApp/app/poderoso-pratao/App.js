import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';

import StudentScreen from './screens/Student/StudentScreen';
import AuthorizationScreen from './screens/Authorization/AuthorizationScreen';
import DeliveredSnacksScreen from './screens/Queries/DeliveredSnacksScreen';
import StudentFormScreen from './screens/Student/StudentFormScreen';
import AuthorizationFormScreen from './screens/Authorization/AuthorizationFormScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function Tabs() {
  return (
    <Tab.Navigator
      initialRouteName="Students"
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Students') {
            iconName = focused ? 'pricetag' : 'pricetag-outline';
          } else if (route.name === 'Authorization') {
            iconName = focused ? 'cart' : 'cart-outline';
          } else if (route.name === 'Student Snacks') {
            iconName = focused ? 'time' : 'time-outline';
          } else if (route.name === 'Delivered Snacks') {
            iconName = focused ? 'time' : 'time-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007bff',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Students" component={StudentScreen} />
      <Tab.Screen name="Authorization" component={AuthorizationScreen} />
      <Tab.Screen name="Delivered Snacks" component={DeliveredSnacksScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Tabs} options={{ headerShown: false }} />
        <Stack.Screen name="StudentFormScreen" component={StudentFormScreen} options={{ title: 'Student' }} />
        <Stack.Screen name="AuthorizationFormScreen" component={AuthorizationFormScreen} options={{ title: 'Authorization' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
