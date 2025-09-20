import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import userListReducer from "./userListSlice";
import counterReducer from "./counterSlice";
import randomNumberReducer from "./randomNumberSlice";
import changeStateReducer from "./changeStateSlice";
import themeReducer from "./themeSlice";
import authReducer from "./authSlice"; 

export const store = configureStore({
  reducer: {
    user: userReducer,
    userList: userListReducer,
    counter: counterReducer,
    randomNumber: randomNumberReducer,
    company: changeStateReducer,
    theme: themeReducer,
    auth: authReducer, 
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
