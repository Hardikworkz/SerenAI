import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
 import { useRouter, usePathname } from 'expo-router';

import {  BarChart3, Zap, Dumbbell, Settings } from 'lucide-react-native';
import Home from '../../assets/icons/Home';
export function AppFooter() {
  const router = useRouter();
  const pathname = usePathname();
  
  

  const navItems = [
    { id: 'home', label: 'Home', icon:{ Home}, path: '/dashboard' },
    { id: 'analytic', label: 'Analytic', icon: BarChart3, path: '/analytics' },
    { id: 'action', label: '', icon: Zap, path: '/assistance', isCenter: true },
    { id: 'workout', label: 'Workout', icon: Dumbbell, path: '/workout' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/profile' },
  ];

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <View style={styles.nav}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;

            if (item.isCenter) {
              return (
                <Pressable
                  key={item.id}
                  onPress={() => router.push(item.path)}
                  style={styles.centerButton}
                >
                  <Icon size={24} color="#fff" strokeWidth={2.5} />
                </Pressable>
              );
            }

            return (
              <Pressable
                key={item.id}
                onPress={() => router.push(item.path)}
                style={styles.tab}
              >
                <Icon
                  size={22}
                  strokeWidth={isActive ? 2.5 : 2}
                  color={isActive ? '#fff' : '#9CA3AF'}
                />
                <Text
                  style={[
                    styles.label,
                    isActive && styles.activeLabel,
                  ]}
                >
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
  },
  container: {
    maxWidth: 430,
    alignSelf: 'center',
    width: '100%',
  },
  nav: {
    backgroundColor: '#000',
    borderRadius: 35,
    paddingHorizontal: 24,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 10,
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 60,
  },
  label: {
    fontSize: 10,
    marginTop: 4,
    color: '#9CA3AF',
  },
  activeLabel: {
    color: '#fff',
    fontWeight: '600',
  },
  centerButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F97316',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -24,
    elevation: 12,
  },
});