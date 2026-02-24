 
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from '../dashboard.jsx';

const Stack = createNativeStackNavigator();

export const AppStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        headerTitleAlign: 'center',
        headerBackTitleVisible: false,
      }}
    >
       <Stack.Screen name="dashboard" component={Home} />
    </Stack.Navigator>
  );
};
