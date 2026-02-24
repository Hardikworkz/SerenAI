import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import Button from './components/Button';
import ScreenWrapper from './components/ScreenWrapper';
import { hp, wp } from '../assets/helper/common';
import imgWelcome from '../assets/images/welcome.png';

const Welcome = () => {
  const router = useRouter();

  return (
    <ScreenWrapper bg={'white'}>
      <StatusBar style={'dark'} />
      <View style={styles.container}>
        {/* Welcome Image */}
        <Image 
          resizeMode={'contain'}
          source={imgWelcome}
          style={styles.welcomeImage}
        />

        {/* Title */}
        <View>
          <Text style={styles.title}>{'LinkUp!'}</Text>
          <Text style={styles.punchLine}>
            {'Let’s Build Your Fitness Journey Together!'}
          </Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Button
            buttonStyle={{ marginHorizontal: wp(3) }}
            onPress={() => router.push('/auth/register')}
            title={'Getting Started'}
          />

          <View style={styles.bottomTextContainer}>
            <Text style={styles.loginText}>{'Already have an account!'}</Text>

            <Pressable onPress={() => router.push('/auth/login')}>
              <Text
                style={[
                  styles.loginText,
                  { color:'#00C26F', fontWeight: 600 },
                ]}
              >
                {'Login'}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  bottomTextContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 5,
  },
  container: {
    alignItems: 'center',
    backgroundColor: 'white',
    flex: 1,
    justifyContent: 'space-around',
    paddingHorizontal: wp(4),
  },
  footer: {
    gap: 30,
    width: '100%',
  },
  loginText: {
    color: '#494949',
    fontSize: hp(1.6),
    textAlign: 'center',
  },
  punchLine: {
    color: '#494949',
    fontSize: hp(1.7),
    paddingHorizontal: wp(10),
    textAlign: 'center',
  },
  title: {
    color: '#494949',
    fontSize: hp(4),
    fontWeight: 800,
    textAlign: 'center',
  },
  
  welcomeImage: {
    alignSelf: 'center',
    height: hp(30),
    width: wp(100),
  },
});

export default Welcome;
