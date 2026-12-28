import axios from "axios";
import type { RegisterPayload } from "../types/registerType";

const BASE_URL =
  "https://offer-platform-backend.onrender.com/api/v1";

export const registerService = async (
  data: RegisterPayload
) => {
  const response = await axios.post(
    `${BASE_URL}/user/auth/register/`,
    data
  );

  return response.data;
};