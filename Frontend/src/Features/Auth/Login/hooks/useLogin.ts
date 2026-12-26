
import { useState } from "react";
import { validateLogin } from "../validation/loginSchema";
import { useAppDispatch, useAppSelector } from "../../../../Store/hooks";
import { loginThunk } from "../redux/authThunk";
import {
  selectLoading,
  selectError,
} from "../redux/authSelector";

interface LoginFormData {
  email: string;
  password: string;
}

export function useLogin() {
  const dispatch = useAppDispatch();
  const loading = useAppSelector(selectLoading);
  const serverError = useAppSelector(selectError);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const submitLogin = async (values: LoginFormData) => {
    const validationErrors = validateLogin(values);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return false;
    }

    const result = await dispatch(loginThunk(values));

    return loginThunk.fulfilled.match(result);
  };

  return {
    loading,
    errors,
    serverError,
    submitLogin,
  };
}
