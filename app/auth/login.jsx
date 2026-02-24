import React, { useState, useContext, useRef } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';

import Mail from '../../assets/icons/mail';
import Lock from '../../assets/icons/Lock';

import BackButton from '../components/BackButton';
import Button from '../components/Button';
import ScreenWrapper from '../components/ScreenWrapper';
import TextField from '../components/TextField';

import { theme } from '../constants/theme';
import { hp, wp } from '../../assets/helper/common';
import { AppwriteContext } from '../appwrite/AppwriteContext';
import GuestOnly from '../components/GuestOnly';

export default function Login() {
  const navigation = useNavigation();
  const { login } = useContext(AppwriteContext);

  const emailRef = useRef('');
  const passwordRef = useRef('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!emailRef.current || !passwordRef.current) {
      Alert.alert('Login', 'Please provide email and password');
      return;
    }

    setLoading(true);
    try {
      await login(emailRef.current.trim(), passwordRef.current);
      // stack switches automatically (same as original)
    } catch (err) {
      Alert.alert('Login Failed', err.message || 'Unable to log in');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = () => {
    navigation.navigate('register');
  };

  return (
    <GuestOnly>
      <ScreenWrapper bg="white">
        <StatusBar style="dark" />

        <View style={styles.container}>
          <BackButton />

          {/* Welcome */}
          <View>
            <Text style={styles.welcomeText}>Hey,</Text>
            <Text style={styles.welcomeText}>Welcome Back</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <Text style={styles.subtitle}>Please login to continue</Text>

            <TextField
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              placeholder="Enter your email"
              icon={<Mail size={26} strokeWidth={1.6} />}
              onChangeText={(value) => (emailRef.current = value)}
            />

            <TextField
              placeholder="Enter your password"
              secureTextEntry
              icon={<Lock size={26} strokeWidth={1.6} />}
              onChangeText={(value) => (passwordRef.current = value)}
            />

            <Button title="Login" loading={loading} onPress={handleSubmit} />
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account?</Text>
            <Pressable onPress={handleRegister}>
              <Text style={styles.signupText}>Sign Up</Text>
            </Pressable>
          </View>
        </View>
      </ScreenWrapper>
    </GuestOnly>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 45,
    paddingHorizontal: wp(5),
  },
  welcomeText: {
    fontSize: hp(4),
    fontWeight: theme.fonts.bold,
    color: theme.colors.text,
  },
  subtitle: {
    fontSize: hp(1.5),
    color: theme.colors.text,
  },
  form: {
    gap: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
  },
  footerText: {
    fontSize: hp(1.6),
    color: theme.colors.text,
  },
  signupText: {
    fontSize: hp(1.6),
    color: theme.colors.primary,
    fontWeight: theme.fonts.semibold,
  },
});
