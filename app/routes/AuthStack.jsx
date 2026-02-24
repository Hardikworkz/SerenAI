 
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Welcome from '../welcome.jsx';
import Signup from '../auth/register.jsx';
import Login from '../auth/login.jsx';

const Stack = createNativeStackNavigator();

export const AuthStack = () => {
  return (
    <Stack.Navigator 
      screenOptions={{
        headerShown: false,
        headerTitleAlign: 'center',
        headerBackTitleVisible: false,
      }}
    >
      <Stack.Screen name="welcome" component={Welcome} />
      <Stack.Screen name="login" component={Login} />
      <Stack.Screen name="register" component={Signup} />
    </Stack.Navigator>
  );
};
