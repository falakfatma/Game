import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface Platform {
  x: number;
  y: number;
  width: number;
}

interface GameState {
  marioPosition: {
    x: number;
    y: number;
  };
  velocity: {
    x: number;
    y: number;
  };
  isJumping: boolean;
  platforms: Platform[];
  score: number;
}

const initialState: GameState = {
  marioPosition: {
    x: 50,
    y: 0,
  },
  velocity: {
    x: 0,
    y: 0,
  },
  isJumping: false,
  platforms: [
    // Initial platform configuration
    { x: 0, y: 400, width: 800 }, // Ground
    { x: 300, y: 300, width: 100 }, // Platform 1
    { x: 500, y: 200, width: 100 }, // Platform 2
  ],
  score: 0,
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    setMarioPosition: (state, action: PayloadAction<{ x: number; y: number }>) => {
      state.marioPosition = action.payload;
    },
    setVelocity: (state, action: PayloadAction<{ x: number; y: number }>) => {
      state.velocity = action.payload;
    },
    setJumping: (state, action: PayloadAction<boolean>) => {
      state.isJumping = action.payload;
    },
    updateScore: (state, action: PayloadAction<number>) => {
      state.score = action.payload;
    },
    addPlatform: (state, action: PayloadAction<Platform>) => {
      state.platforms.push(action.payload);
    },
  },
});

export const {
  setMarioPosition,
  setVelocity,
  setJumping,
  updateScore,
  addPlatform,
} = gameSlice.actions;

export default gameSlice.reducer; 