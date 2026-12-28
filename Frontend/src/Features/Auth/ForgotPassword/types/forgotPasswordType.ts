// Send OTP Request
export interface ForgotPasswordRequest {
  email: string;
}

// Send OTP Response
export interface ForgotPasswordResponse {
  message: string;
}

// Verify OTP Request
export interface VerifyOtpRequest {
  email: string;
  otp: string;
}

// Verify OTP Response
export interface VerifyOtpResponse {
  message: string;
}

// Reset Password Request
export interface ResetPasswordRequest {
  email: string;
  otp: string;
  new_password: string;
  confirm_password: string;
}

// Reset Password Response
export interface ResetPasswordResponse {
  message: string;
}

// Common Error
export interface ForgotPasswordError {
  message: string;
}
