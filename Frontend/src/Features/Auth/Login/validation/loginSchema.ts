
type LoginFormData = {
  email: string;
  password: string;
};

export function validateLogin(values: LoginFormData) {
  const errors: Record<string, string> = {};

  if (!values.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  }

  return errors;
}
