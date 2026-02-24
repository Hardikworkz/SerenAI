import React, { FC } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

import Icon from '../../assets/icons/ArrowLeft';
import { theme } from '../constants/theme';
import { hp } from '../../assets/helper/common';

const BackButton = ({ size = 26 }) => {
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.back()}
      style={styles.button}
      android_ripple={{ color: 'rgba(0,0,0,0.1)', borderless: true }}
      accessibilityLabel="Go back"
    >
      <Icon
        name="arrowLeft"
        size={size}
        strokeWidth={2.5}
        color={theme.colors.text}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0, 0, 0, 0.07)',
    borderRadius: theme.radius.sm,
    paddingVertical: hp(0.6),
    paddingHorizontal: (1.5),
  },
});

export default BackButton;
