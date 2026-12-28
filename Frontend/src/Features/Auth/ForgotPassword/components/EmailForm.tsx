import { FiMail } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import type { AppDispatch } from "../../../../Store/store";

import { forgotPasswordThunk } from "../redux/forgotPasswordThunk";

import {
  forgotPasswordSchema,
  type ForgotPasswordSchema,
} from "../validation/forgotSchema";

const EmailForm = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordSchema>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onChange",
  });

  const onSubmit = async (
    data: ForgotPasswordSchema
  ) => {
    const result = await dispatch(
      forgotPasswordThunk({
        email: data.email,
      })
    );

    if (forgotPasswordThunk.fulfilled.match(result)) {
      sessionStorage.setItem(
        "resetEmail",
        data.email
      );

      toast.success(result.payload.message);

      setTimeout(() => {
        navigate("/verify-code");
      }, 1500);
    } else {
      toast.error(
        (result.payload as string) ||
          "Failed to send verification code."
      );
    }
  };

  return (
    <form
      className="space-y-8"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Email Address
        </label>

        <div
          className={`flex items-center rounded-lg border px-4 py-3 transition-all ${
            errors.email
              ? "border-red-500 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-100"
              : "border-gray-300 focus-within:border-violet-600 focus-within:ring-2 focus-within:ring-violet-100"
          }`}
        >
          <FiMail className="mr-3 text-lg text-violet-600" />

          <input
            type="email"
            placeholder="Enter your registered email"
            {...register("email")}
            className="w-full bg-transparent outline-none"
          />
        </div>

        {/* {errors.email && (
          <p className="mt-1 text-xs text-red-500">
            {errors.email.message}
          </p>
        )} */}
      </div>

      <button
        type="submit"
        className="flex h-11 w-full items-center justify-center rounded-lg bg-gradient-to-r from-violet-600 to-purple-500 font-semibold text-white transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
      >
        Send Verification Code
      </button>
    </form>
  );
};

export default EmailForm;