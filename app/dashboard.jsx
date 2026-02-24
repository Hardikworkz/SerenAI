import { StyleSheet, Text, View, SafeAreaView, Image, Pressable } from 'react-native';
import React from 'react';

import { useAuth } from './hooks/useAuth';
import UserOnly from './components/UserOnly';
import {AppFooter} from './components/Footer';

const Home = () => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <UserOnly>
      <SafeAreaView style={styles.container}>
        <View style={styles.welcomeContainer}>
          <Image
            source={{
              uri: 'https://appwrite.io/images-ee/blog/og-private-beta.png',
              width: 400,
              height: 300,
              cache: 'default',
            }}
            resizeMode="contain"
          />
          <Text style={styles.message}>
            Build Fast. Scale Big. All in One Place.
          </Text>
          {user && (
            <View style={styles.userContainer}>
              <Text style={styles.userDetails}>Name: {user.name}</Text>
              <Text style={styles.userDetails}>Email: {user.email}</Text>
            </View>
          )}
        </View>
        <Pressable onPress={handleLogout} style={{ padding: 16 }}>
          <Text style={{ color: 'white', fontSize: 18 }}>Logout</Text>
        </Pressable>
        <AppFooter/>
      </SafeAreaView>

    </UserOnly>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0D32',
  },
  welcomeContainer: {
    padding: 12,
    flex: 1,
    alignItems: 'center',
  },
  message: {
    fontSize: 26,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  userContainer: {
    marginTop: 24,
  },
  userDetails: {
    fontSize: 20,
    color: '#FFFFFF',
  },
});

export default Home;
