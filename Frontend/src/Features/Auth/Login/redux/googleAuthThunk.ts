import { createAsyncThunk } from "@reduxjs/toolkit";
import { googleLoginService } from "../services/googleLoginService";
import type { LoginResponse } from "../types/loginTypes";

interface GoogleLoginRequest {
  token: string;
  rememberMe?: boolean;
}

const googleAuthThunk = createAsyncThunk<
  LoginResponse,
  GoogleLoginRequest,
  { rejectValue: string }
>(
  "login/googleLogin",
  async ({ token, rememberMe = true }, { rejectWithValue }) => {
    try {
      return await googleLoginService(token, rememberMe);
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Google login failed."
      );
    }
  }
);

export default googleAuthThunk;