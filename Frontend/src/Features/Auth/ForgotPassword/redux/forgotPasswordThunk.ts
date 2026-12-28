import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  forgotPassword,
  verifyOtp,
  resetPassword,
} from "../services/forgotPasswordServices";

import type {
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  VerifyOtpRequest,
  VerifyOtpResponse,
  ResetPasswordRequest,
  ResetPasswordResponse,
} from "../types/forgotPasswordType";

// ============================
// Send Verification Code
// ============================

export const forgotPasswordThunk = createAsyncThunk<
  ForgotPasswordResponse,
  ForgotPasswordRequest,
  {
    rejectValue: string;
  }
>("forgotPassword/sendOtp", async (data, { rejectWithValue }) => {
  try {
    return await forgotPassword(data);
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message ?? "Failed to send verification code.",
    );
  }
});

// ============================
// Verify OTP
// ============================

export const verifyOtpThunk = createAsyncThunk<
  VerifyOtpResponse,
  VerifyOtpRequest,
  {
    rejectValue: string;
  }
>("forgotPassword/verifyOtp", async (data, { rejectWithValue }) => {
  try {
    return await verifyOtp(data);
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message ?? "OTP verification failed.",
    );
  }
});

// ============================
// Reset Password
// ============================

export const resetPasswordThunk = createAsyncThunk<
  ResetPasswordResponse,
  ResetPasswordRequest,
  {
    rejectValue: string;
  }
>("forgotPassword/resetPassword", async (data, { rejectWithValue }) => {
  try {
    return await resetPassword(data);
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message ?? "Password reset failed.",
    );
  }
});
