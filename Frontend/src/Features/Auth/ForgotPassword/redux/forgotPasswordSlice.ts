import { createSlice } from "@reduxjs/toolkit";

import {
  forgotPasswordThunk,
  verifyOtpThunk,
  resetPasswordThunk,
} from "./forgotPasswordThunk";

interface ForgotPasswordState { //yesle chai slice le kasto data store garxa vanera describe garxa
  loading: boolean;
  success: boolean;
  error: string | null;

  email: string;
  otp: string;
}

const initialState: ForgotPasswordState = {
  loading: false,
  success: false,
  error: null,

  email: "",
  otp: "",
};

const forgotPasswordSlice = createSlice({
  name: "forgotPassword",

  initialState,

  reducers: {
    clearForgotPasswordState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
      state.email = "";
      state.otp = "";
    },

    setEmail: (state, action) => {
      state.email = action.payload;
    },

    setOtp: (state, action) => {
      state.otp = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder

      // ==========================
      // Send Verification Code
      // ==========================

      .addCase(forgotPasswordThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })

      .addCase(forgotPasswordThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        state.email = action.meta.arg.email;
      })

      .addCase(forgotPasswordThunk.rejected, (state, action) => {
        state.loading = false;
        state.success = false;

        state.error =
          action.payload ??
          action.error.message ??
          "Failed to send verification code.";
      })

      // ==========================
      // Verify OTP
      // ==========================

      .addCase(verifyOtpThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(verifyOtpThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        state.email = action.meta.arg.email;
        state.otp = action.meta.arg.otp;
      })

      .addCase(verifyOtpThunk.rejected, (state, action) => {
        state.loading = false;
        state.success = false;

        state.error =
          action.payload ?? action.error.message ?? "OTP verification failed.";
      })

      // ==========================
      // Reset Password
      // ==========================

      .addCase(resetPasswordThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(resetPasswordThunk.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })

      .addCase(resetPasswordThunk.rejected, (state, action) => {
        state.loading = false;
        state.success = false;

        state.error =
          action.payload ?? action.error.message ?? "Password reset failed.";
      });
  },
});

export const { clearForgotPasswordState, setEmail, setOtp } =
  forgotPasswordSlice.actions;

export default forgotPasswordSlice.reducer;
