import { api } from './api';

export const workoutService = {
  createFullWorkout: (data) =>
    api.post('/workouts/full', data),

  getUserWorkouts: (userId) =>
    api.get(`/workouts/user/${userId}`),

  deleteWorkout: (id) =>
    api.delete(`/workouts/${id}`),
};