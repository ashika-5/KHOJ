
import type { LoginResponse } from "../types/loginTypes";

export async function googleLoginService(
  _token: string,
  _rememberMe = true
): Promise<LoginResponse> {
  throw new Error("Google authentication is not connected yet.");
}
