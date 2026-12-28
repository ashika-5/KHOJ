import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

import { registerService } from "../services/RegisterServices";

type RegisterPayload = Parameters<typeof registerService>[0];

export const registerUser = createAsyncThunk(
  "auth/register",
  async (
    data: RegisterPayload,
    { rejectWithValue }
  ) => {
    try {
      const response = await registerService(data);
      return response;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const data = error.response?.data;

        // Backend returned a message
        if (typeof data?.message === "string") {
          return rejectWithValue(data.message);
        }

        // Email error
        if (data?.email?.length) {
          return rejectWithValue(data.email[0]);
        }

        // Username error
        if (data?.username?.length) {
          return rejectWithValue(data.username[0]);
        }

        // Validation errors
        if (typeof data === "object") {
          const firstError = Object.values(data)
            .flat()
            .find(Boolean);

          if (firstError) {
            return rejectWithValue(String(firstError));
          }
        }

        return rejectWithValue("Registration failed.");
      }

      return rejectWithValue(
        "Something went wrong. Please try again."
      );
    }
  }
);