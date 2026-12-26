
import type { LoginRequest, LoginResponse } from "../types/loginTypes";

export async function loginService(
  _loginData: LoginRequest
): Promise<LoginResponse> {
  throw new Error("Login API is not connected yet.");
}
