import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface RandomNumberState {
  numbers: number[];
}

const initialState: RandomNumberState = {
  numbers: [],
};

const randomNumberSlice = createSlice({
  name: "randomNumber",
  initialState,
  reducers: {
    addRandomNumber: (state, action: PayloadAction<number>) => {
      state.numbers.push(action.payload);
    },
    clearNumbers: (state) => {
      state.numbers = [];
    },
  },
});

export const { addRandomNumber, clearNumbers } = randomNumberSlice.actions;
export default randomNumberSlice.reducer;
