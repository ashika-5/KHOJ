import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../../../../Store/store";

import { registerUser } from "../redux/authThunk";
import { selectAuth } from "../redux/authSelector";
import type { RegisterPayload } from "../types/registerType";

export const userRegister = () => {
  const dispatch = useDispatch<AppDispatch>();

  const auth = useSelector(selectAuth);

  const handleRegister = async (data: RegisterPayload) => {
    return await dispatch(registerUser(data));
  };

  return {
    handleRegister,
    loading: auth.loading,
    user: auth.user,
    error: auth.error,
  };
};
