import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { loginThunk } from "./authThunk";
import googleAuthThunk from "./googleAuthThunk";

import type { LoginResponse, LoginUser } from "../types/loginTypes";

interface LoginState {
  loading: boolean;
  success: boolean;
  initialized: boolean;
  error: string | null;
  user: LoginUser | null;
}

const initialState: LoginState = {
  loading: false,
  success: false,
  initialized: false,
  error: null,
  user: null,
};

const authLogin = createSlice({
  name: "login",
  initialState,

  reducers: {
    setUser: (state, action: PayloadAction<LoginUser | null>) => {
      state.user = action.payload;
      state.success = !!action.payload;
      state.initialized = true;
      state.error = null;
    },

    logout: (state) => {
      state.user = null;
      state.loading = false;
      state.success = false;
      state.initialized = true;
      state.error = null;
    },

    clearError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // Email login
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.initialized = true;
        state.user = action.payload.user;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.initialized = true;
        state.error = action.payload ?? "Login failed.";
      })

      // Google login
      .addCase(googleAuthThunk.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(googleAuthThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.initialized = true;
        state.user = action.payload.user;
      })
      .addCase(googleAuthThunk.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.initialized = true;
        state.error = action.payload ?? "Google login failed.";
      });
  },
});

export const { setUser, logout, clearError } = authLogin.actions;

export default authLogin.reducer;