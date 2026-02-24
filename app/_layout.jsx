import { View, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { AppwriteProvider } from './appwrite/AppwriteContext';

export default function RootLayout() {
  return (
    <AppwriteProvider>
      <View style={styles.container}>
        <Stack screenOptions={{ headerShown: false }} />
      </View>
    </AppwriteProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
