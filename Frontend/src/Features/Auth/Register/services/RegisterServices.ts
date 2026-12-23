
import type {
  RegisterFormData,
  RegisterResponse,
} from "../types/registerTypes";

export const registerUser = async (
  data: RegisterFormData
): Promise<RegisterResponse> => {
  // Backend API integration will be added later.
  // Do not send confirm_password unless the backend requires it.

  console.log("Registration data:", data);

  throw new Error("Registration API is not connected yet.");
};
