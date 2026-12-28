import apiClient from "../../../../api/apiClient";

import type {
  ForgotPasswordRequest,
  VerifyOtpRequest,
  ResetPasswordRequest,
} from "../types/forgetPasswordType";

// Send OTP
export const forgotPassword = async (
  data: ForgotPasswordRequest
) => {
  const response = await apiClient.post(
    "/user/auth/forgot-password/",
    data
  );

  return response.data;
};

// Verify OTP
export const verifyOtp = async (
  data: VerifyOtpRequest
) => {
  const response = await apiClient.post(
    "/user/auth/verify-otp/",
    data
  );

  return response.data;
};

// Reset Password
export const resetPassword = async (
  data: ResetPasswordRequest
) => {
  const response = await apiClient.post(
    "/user/auth/reset-password/",
    data
  );

  return response.data;
};