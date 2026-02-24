import React, { forwardRef } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { theme } from '../constants/theme.js';
import { hp } from '../../assets/helper/common.js';

const TextField = forwardRef(({ containerStyle, icon, ...props }, ref) => {
  return (
    <View style={[styles.container, containerStyle]}>
      {icon && icon}

      <TextInput
        ref={ref}
        placeholderTextColor={theme.colors.textLight}
        style={{ flex: 1, paddingHorizontal: 0 }}
        {...props}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    borderColor: theme.colors.text,
    borderCurve: 'continuous',
    borderRadius: theme.radius.xxl,
    borderWidth: 0.4,
    flexDirection: 'row',
    gap: 12,
    height: hp(7.2),
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
});

export default TextField;
