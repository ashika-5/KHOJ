import { configureStore } from "@reduxjs/toolkit";

import authLogin from "../Features/Auth/Login/redux/authSlice";
import authReducer from "../Features/Auth/Register/redux/authSlice";

export const Store = configureStore({
  reducer: {
   

    login: authLogin,
  
    auth: authReducer,
   
  },
});

export type RootState = ReturnType<typeof Store.getState>;
export type AppDispatch = typeof Store.dispatch;

export default Store;
