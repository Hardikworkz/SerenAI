import React from 'react';
import { Stack } from 'expo-router';
import GuestOnly from '../components/GuestOnly';

const AuthLayout = () => {
  return (
    <GuestOnly>
      <Stack screenOptions={{ headerShown: false }}>
         <Stack.Screen name="login" />
        <Stack.Screen name="register" />
      </Stack>
    </GuestOnly>
  );
};

export default AuthLayout;
