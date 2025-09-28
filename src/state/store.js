import { configureStore } from '@reduxjs/toolkit';
import habitsReducer from '@/state/habits/habitsSlice';
import exploreReducer from '@/state/explore/exploreSlice';
export const store = configureStore({ reducer: { habits: habitsReducer, explore: exploreReducer } });
