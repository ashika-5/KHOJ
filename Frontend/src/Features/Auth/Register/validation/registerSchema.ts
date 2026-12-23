
import type { RegisterFormData } from "../types/registerTypes";

export type RegisterErrors = Partial<
  Record<keyof RegisterFormData, string>
>;

export const validateRegister = (
  values: RegisterFormData
): RegisterErrors => {
  const errors: RegisterErrors = {};

  if (!values.full_name.trim()) {
    errors.full_name = "Full name is required.";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  } else if (values.password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }

  if (!values.confirm_password) {
    errors.confirm_password = "Please confirm your password.";
  } else if (values.password !== values.confirm_password) {
    errors.confirm_password = "Passwords do not match.";
  }

  return errors;
};
