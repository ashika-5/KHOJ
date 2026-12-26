import { createAsyncThunk } from "@reduxjs/toolkit";
import type { AxiosError } from "axios";

import { loginService } from "../services/LoginServices";
import type { LoginRequest, LoginResponse } from "../types/loginTypes";

export const loginThunk = createAsyncThunk<
  LoginResponse,
  LoginRequest,
  { rejectValue: string }
>(
  "login/loginUser",
  async (loginData, { rejectWithValue }) => {
    try {
      return await loginService(loginData);
    } catch (error) {
      const axiosError = error as AxiosError<{
        message?: string;
        detail?: string;
      }>;

      return rejectWithValue(
        axiosError.response?.data?.message ||
        axiosError.response?.data?.detail ||
        (error instanceof Error ? error.message : "Login failed.")
      );
    }
  }
);