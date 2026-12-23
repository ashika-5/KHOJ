
import { useState } from "react";
import type { RegisterFormData } from "../types/registerTypes";
import { validateRegister } from "../validation/registerSchema";
import { registerUser } from "../services/RegisterServices";

export function useRegister() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");

  const submitRegister = async (values: RegisterFormData) => {
    const validationErrors = validateRegister(values);

    setErrors(validationErrors);
    setServerError("");

    if (Object.keys(validationErrors).length > 0) {
      return false;
    }

    setLoading(true);

    try {
      await registerUser(values);
      return true;
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : "Registration failed."
      );
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    errors,
    serverError,
    submitRegister,
  };
}
