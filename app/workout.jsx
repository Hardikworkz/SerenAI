import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { workoutService } from '../api/services/workoutServices';
import { useNavigation } from '@react-navigation/native';
import {AppFooter} from './components/Footer';

const USER_ID = 1; // temporary hardcoded

export default function WorkoutScreen() {
  const navigation = useNavigation();
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    loadWorkouts();
  }, []);

  const loadWorkouts = async () => {
    try {
      const data = await workoutService.getUserWorkouts(USER_ID);
      setWorkouts(data);
    } catch (err) {
      console.log(err);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.date}>{item.workout_date}</Text>
    </View>
  );

  return (
    <>
    <View style={styles.container}>
      <Text style={styles.header}>Workout Logs</Text>

      <FlatList
        data={workouts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />

      <TouchableOpacity
        style={styles.startButton}
        onPress={() => navigation.navigate('workoutLogs')}
      >
        <Text style={styles.startText}>Start Workout</Text>
      </TouchableOpacity>
    
    </View>
      <AppFooter />
    </>
  );
}

const styles = StyleSheet.create({
  
  container: { flex: 1, padding: 20, backgroundColor: '#111', paddingTop: 50 },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#1e1e1e',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  title: { color: '#fff', fontSize: 18 },
  date: { color: '#aaa', marginTop: 4 },

  startButton: {
    backgroundColor: '#4CAF50',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  startText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});