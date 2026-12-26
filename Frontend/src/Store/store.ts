import { configureStore } from "@reduxjs/toolkit";

import loginReducer from "../Features/Auth/Login/redux/authSlice";

export const store = configureStore({
  reducer: {
    login: loginReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;