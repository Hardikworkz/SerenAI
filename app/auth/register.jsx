import React, { useState, useContext, useRef } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';

import Mail from '../../assets/icons/mail';
import Lock from '../../assets/icons/Lock';
import User from '../../assets/icons/User';
import BackButton from '../components/BackButton';
import Button from '../components/Button';
import ScreenWrapper from '../components/ScreenWrapper';
import TextField from '../components/TextField';

import { theme } from '../constants/theme';
import { hp, wp } from '../../assets/helper/common';
import { AppwriteContext } from '../appwrite/AppwriteContext';

const Register = () => {
  const navigation = useNavigation();
  const { register } = useContext(AppwriteContext);

  const nameRef = useRef('');
  const emailRef = useRef('');
  const passwordRef = useRef('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!nameRef.current || !emailRef.current || !passwordRef.current) {
      Alert.alert('Register', 'All fields are required');
      return;
    }

    if (passwordRef.current.length < 6) {
      Alert.alert('Register', 'Password should be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await register(
        nameRef.current.trim(),
        emailRef.current.trim(),
        passwordRef.current
      );
      // user logs in automatically (same behavior)
    } catch (err) {
      Alert.alert('Registration Failed', err.message || 'Could not register');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper bg="white">
      <StatusBar style="dark" />

      <View style={styles.container}>
        <BackButton />

        {/* Welcome */}
        <View>
          <Text style={styles.welcomeText}>Let's</Text>
          <Text style={styles.welcomeText}>Get Started</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <Text style={styles.subtitle}>
            Please fill the details to create an account
          </Text>

          <TextField
            icon={<User name="user" size={26} strokeWidth={1.6} />}
            placeholder="Enter your name"
            onChangeText={(value) => (nameRef.current = value)}
          />

          <TextField
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            icon={<Mail name="mail" size={26} strokeWidth={1.6} />}
            placeholder="Enter your email"
            onChangeText={(value) => (emailRef.current = value)}
          />

          <TextField
            secureTextEntry
            icon={<Lock name="lock" size={26} strokeWidth={1.6} />}
            placeholder="Enter your password"
            onChangeText={(value) => (passwordRef.current = value)}
          />

          <Button title="Sign Up" loading={loading} onPress={handleSubmit} />
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account?</Text>
          <Pressable onPress={() => navigation.navigate('login')}>
            <Text style={styles.loginText}>Login</Text>
          </Pressable>
        </View>
      </View>
    </ScreenWrapper>
  );
};

export default Register;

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
  loginText: {
    fontSize: hp(1.6),
    color: theme.colors.primary,
    fontWeight: theme.fonts.semibold,
  },
});
