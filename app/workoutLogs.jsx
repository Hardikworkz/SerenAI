import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { workoutService } from '../api/services/workoutServices';
export default function WorkoutSessionScreen() {
  const navigation = useNavigation();

    const [note, setNote] = useState('');
    const [exercises, setExercises] = useState([]);
    const [startTime] = useState(Date.now());
    const [currentTime, setCurrentTime] = useState(Date.now());
    const [addingExercise, setAddingExercise] = useState(false);
    const [newExerciseName, setNewExerciseName] = useState('');

  // ⏱ Auto Start Timer
  useEffect(() => {
  const interval = setInterval(() => {
    setCurrentTime(Date.now());
  }, 1000);

  return () => clearInterval(interval);
}, []);

  const formatTime = () => {
    const diffInSeconds = Math.floor((currentTime - startTime) / 1000);

    const mins = Math.floor(diffInSeconds / 60);
    const secs = diffInSeconds % 60;

    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Toggle set completion
  const toggleSetDone = (exerciseId, setId) => {
    setExercises((prev) =>
      prev.map((ex) =>
        ex.id === exerciseId
          ? {
              ...ex,
              sets: ex.sets.map((s) =>
                s.id === setId ? { ...s, done: !s.done } : s
              ),
            }
          : ex
      )
    );
  };

  // Add new set
  const addSet = (exerciseId) => {
    setExercises((prev) =>
      prev.map((ex) =>
        ex.id === exerciseId
          ? {
              ...ex,
              sets: [
                ...ex.sets,
                {
                  id: Date.now(),
                  previous: '-',
                  weight: '',
                  reps: '',
                  done: false,
                },
              ],
            }
          : ex
      )
    );
  };

  // Confirm new exercise
  const confirmAddExercise = () => {
    if (!newExerciseName.trim()) return;

    setExercises((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: newExerciseName,
        sets: [],
      },
    ]);

    setNewExerciseName('');
    setAddingExercise(false);
  };

  // Cancel workout
  const handleCancelWorkout = () => {
    Alert.alert(
      "Cancel Workout?",
      "Your progress will be lost.",
      [
        {
          text: "Resume",
          style: "cancel",
        },
        {
          text: "Cancel Workout",
          style: "destructive",
          onPress: () => {
            setSeconds(0);
            navigation.navigate("workout");
          },
        },
      ]
    );
  };

  // Finish workout (backend integration later)
  const handleFinishWorkout = async () => {
    try {
      if (exercises.length === 0) {
        Alert.alert("Add at least one exercise");
        return;
      }

      const payload = {
        user_id: 1,
        title: "Evening Workout",
        workout_date: new Date().toISOString().split('T')[0],
        duration_seconds: Math.floor((Date.now() - startTime) / 1000),
        note,
        exercises: exercises.map((ex, exIndex) => ({
          exercise_name: ex.name,
          order_index: exIndex,
          sets: ex.sets.map((s, setIndex) => ({
            set_number: setIndex + 1,
            weight: s.weight,
            weight_unit: "kg",
            reps: s.reps,
            order_index: setIndex,
          })),
        })),
      };

      await workoutService.createFullWorkout(payload);

      Alert.alert("Workout Saved ✅");

      navigation.navigate("Workout");

    } catch (err) {
      console.log(err);
      Alert.alert("Error saving workout");
    }
  };


  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>Evening Workout</Text>
        <TouchableOpacity onPress={handleFinishWorkout}>
          <Text style={styles.finish}>FINISH</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.timer}>{formatTime()}</Text>

      {/* NOTE */}
      <TextInput
        placeholder="Workout note"
        placeholderTextColor="#aaa"
        style={styles.note}
        value={note}
        onChangeText={setNote}
      />

      {/* EXERCISES */}
      {exercises.map((exercise) => (
        <View key={exercise.id} style={styles.exerciseContainer}>
          <Text style={styles.exerciseTitle}>{exercise.name}</Text>

          <View style={styles.setHeader}>
            <Text style={[styles.setLabel, styles.colSet]}>SET</Text>
            <Text style={[styles.setLabel, styles.colPrev]}>PREVIOUS</Text>
            <Text style={[styles.setLabel, styles.colKg]}>KG</Text>
            <Text style={[styles.setLabel, styles.colReps]}>REPS</Text>
            <Text style={[styles.setLabel, styles.colCheck]}></Text>
          </View>

          {exercise.sets.map((set, index) => (
            <View key={set.id} style={styles.setRow}>
                <Text style={[styles.setNumber, styles.colSet]}>
                  {index + 1}
                </Text>

                <Text style={[styles.previous, styles.colPrev]}>
                  {set.previous}
                </Text>

              <TextInput
                 style={[styles.input, styles.colKg]}
                keyboardType="numeric"
                value={set.weight}
                onChangeText={(text) => {
                  setExercises((prev) =>
                    prev.map((ex) =>
                      ex.id === exercise.id
                        ? {
                            ...ex,
                            sets: ex.sets.map((s) =>
                              s.id === set.id ? { ...s, weight: text } : s
                            ),
                          }
                        : ex
                    )
                  );
                }}
              />

              <TextInput
                style={[styles.input, styles.colReps]}
                keyboardType="numeric"
                value={set.reps}
                onChangeText={(text) => {
                  setExercises((prev) =>
                    prev.map((ex) =>
                      ex.id === exercise.id
                        ? {
                            ...ex,
                            sets: ex.sets.map((s) =>
                              s.id === set.id ? { ...s, reps: text } : s
                            ),
                          }
                        : ex
                    )
                  );
                }}
              />

              <TouchableOpacity
                style={[
                  styles.check, styles.colCheck,
                  set.done && { backgroundColor: '#4CAF50' },
                ]}
                onPress={() => toggleSetDone(exercise.id, set.id)}
              >
                <Text style={{ color: '#fff' }}>✓</Text>
              </TouchableOpacity>
            </View>
          ))}

          <TouchableOpacity onPress={() => addSet(exercise.id)}>
            <Text style={styles.addBtn}>ADD SET</Text>
          </TouchableOpacity>
        </View>
      ))}

      {/* ADD EXERCISE */}
      {addingExercise ? (
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TextInput
            placeholder="Exercise name"
            placeholderTextColor="#aaa"
            style={[styles.input, { flex: 1, height: '45' }]}
            value={newExerciseName}
            onChangeText={setNewExerciseName}
          />
          <TouchableOpacity onPress={confirmAddExercise}>
            <Text style={{ color: '#4CAF50', fontSize: 18, marginLeft: 10 }}>✓</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity onPress={() => setAddingExercise(true)}>
          <Text style={styles.addExercise}>ADD EXERCISE</Text>
        </TouchableOpacity>
      )}

      {/* CANCEL */}
      <TouchableOpacity onPress={handleCancelWorkout}>
        <Text style={styles.cancel}>CANCEL WORKOUT</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111', padding: 20, paddingTop:50 },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  title: { fontSize: 20, color: '#fff', fontWeight: 'bold' },
  finish: { color: '#4CAF50', fontWeight: 'bold' },

  timer: { color: '#aaa', marginVertical: 8 },

  note: {
    backgroundColor: '#1e1e1e',
    padding: 12,
    borderRadius: 10,
    color: '#fff',
    marginBottom: 20,
  },

  exerciseContainer: { marginBottom: 30  },

  exerciseTitle: { color: '#4FC3F7', fontSize: 16, marginBottom: 10 },

  setHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  setLabel: { color: '#aaa', fontSize: 12},
    colSet: { flex: 0.7 },
    colPrev: { flex: 1.5 },
    colKg: { flex: 1 },
    colReps: { flex: 1 },
    colCheck: { flex: 0.8 },
setRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 8,
  gap: 7,
},
  setNumber: { color: '#4FC3F7' },

  previous: { color: '#aaa'  },

 input: {
  backgroundColor: '#1e1e1e',
  color: '#fff',
  paddingVertical: 6,
  borderRadius: 6,
  textAlign: 'center',
},

check: {
  height: 30,
  borderRadius: 6,
  backgroundColor: '#333',
  alignItems: 'center',
  justifyContent: 'center',
},

  addBtn: { color: '#4FC3F7', marginTop: 8 },

  addExercise: {
    width: '100%',
    color: '#3466d0',
    textAlign: 'center',
    marginBottom: 20,
  },

  cancel: {
    color: '#F44336',
    textAlign: 'center',
    marginBottom: 50,
    position: 'relative',
    top: 5,
  },
});