import { useState } from "react";
import {
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiUser,
} from "react-icons/fi";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import TermsCondition from "./TermsCondition";
import SignInButton from "./SignInButton";

import { userRegister } from "../hook/useRegister";

import {
  registerSchema,
  type RegisterSchema,
} from "../validation/registerSchema";

const RegisterForm = () => {
  const navigate = useNavigate();

  const { handleRegister, loading } =
    userRegister();

  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const [agreeTerms, setAgreeTerms] =
    useState(false);

  const [termsError, setTermsError] =
    useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
  });

  const onSubmit = async (
    data: RegisterSchema
  ) => {
    if (!agreeTerms) {
      setTermsError(
        "Please accept the Terms & Conditions."
      );
      return;
    }

    setTermsError("");

    const result = await handleRegister(data);

    if (
      result.type ===
      "auth/register/fulfilled"
    ) {
      toast.success(
        "Registration completed successfully!"
      );

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } else {
      toast.error(
        typeof result.payload === "string"
          ? result.payload
          : "Registration failed."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
    >
      {/* First & Last Name */}

      <div className="grid grid-cols-2 gap-4">

        {/* First Name */}

        <div>
          <label className="mb-1 block text-sm font-medium">
            First Name
          </label>

          <div
            className={`flex h-11 items-center rounded-lg border px-3 transition-all ${
              errors.first_name
                ? "border-red-500 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-100"
                : "border-gray-300 focus-within:border-violet-600 focus-within:ring-2 focus-within:ring-violet-100"
            }`}
          >
            <FiUser className="mr-2 text-violet-600" />

            <input
              type="text"
              placeholder="First Name"
              {...register("first_name")}
              className="w-full bg-transparent outline-none"
            />
          </div>

          {errors.first_name && (
            <p className="mt-1 text-xs text-red-500">
              {errors.first_name.message}
            </p>
          )}
        </div>

        {/* Last Name */}

        <div>
          <label className="mb-1 block text-sm font-medium">
            Last Name
          </label>

          <div
            className={`flex h-11 items-center rounded-lg border px-3 transition-all ${
              errors.last_name
                ? "border-red-500 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-100"
                : "border-gray-300 focus-within:border-violet-600 focus-within:ring-2 focus-within:ring-violet-100"
            }`}
          >
            <FiUser className="mr-2 text-violet-600" />

            <input
              type="text"
              placeholder="Last Name"
              {...register("last_name")}
              className="w-full bg-transparent outline-none"
            />
          </div>

          {errors.last_name && (
            <p className="mt-1 text-xs text-red-500">
              {errors.last_name.message}
            </p>
          )}
        </div>

      </div>

      {/* Email */}

      <div>
        <label className="mb-1 block text-sm font-medium">
          Email
        </label>

        <div
          className={`flex h-11 items-center rounded-lg border px-3 transition-all ${
            errors.email
              ? "border-red-500 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-100"
              : "border-gray-300 focus-within:border-violet-600 focus-within:ring-2 focus-within:ring-violet-100"
          }`}
        >
          <FiMail className="mr-2 text-violet-600" />

          <input
            type="email"
            placeholder="Email"
            {...register("email")}
            className="w-full bg-transparent outline-none"
          />
        </div>

        {errors.email && (
          <p className="mt-1 text-xs text-red-500">
            {errors.email.message}
          </p>
        )}
      </div>
            {/* Password */}

      <div>
        <label className="mb-1 block text-sm font-medium">
          Password
        </label>

        <div
          className={`flex h-11 items-center rounded-lg border px-3 transition-all ${
            errors.password
              ? "border-red-500 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-100"
              : "border-gray-300 focus-within:border-violet-600 focus-within:ring-2 focus-within:ring-violet-100"
          }`}
        >
          <FiLock className="mr-2 text-violet-600" />

          <input
            type={
              showPassword
                ? "text"
                : "password"
            }
            placeholder="Create password"
            {...register("password")}
            className="w-full bg-transparent outline-none"
          />

          {showPassword ? (
            <FiEyeOff
              className="cursor-pointer text-gray-500 hover:text-violet-600"
              onClick={() =>
                setShowPassword(false)
              }
            />
          ) : (
            <FiEye
              className="cursor-pointer text-gray-500 hover:text-violet-600"
              onClick={() =>
                setShowPassword(true)
              }
            />
          )}
        </div>

        {errors.password && (
          <p className="mt-1 text-xs text-red-500">
            {errors.password.message}
          </p>
        )}
      </div>

      {/* Confirm Password */}

      <div>
        <label className="mb-1 block text-sm font-medium">
          Confirm Password
        </label>

        <div
          className={`flex h-11 items-center rounded-lg border px-3 transition-all ${
            errors.confirm_password
              ? "border-red-500 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-100"
              : "border-gray-300 focus-within:border-violet-600 focus-within:ring-2 focus-within:ring-violet-100"
          }`}
        >
          <FiLock className="mr-2 text-violet-600" />

          <input
            type={
              showConfirmPassword
                ? "text"
                : "password"
            }
            placeholder="Confirm password"
            {...register(
              "confirm_password"
            )}
            className="w-full bg-transparent outline-none"
          />

          {showConfirmPassword ? (
            <FiEyeOff
              className="cursor-pointer text-gray-500 hover:text-violet-600"
              onClick={() =>
                setShowConfirmPassword(
                  false
                )
              }
            />
          ) : (
            <FiEye
              className="cursor-pointer text-gray-500 hover:text-violet-600"
              onClick={() =>
                setShowConfirmPassword(
                  true
                )
              }
            />
          )}
        </div>

        {errors.confirm_password && (
          <p className="mt-1 text-xs text-red-500">
            {
              errors.confirm_password
                .message
            }
          </p>
        )}
      </div>

      {/* Terms */}

      <TermsCondition
        agreeTerms={agreeTerms}
        setAgreeTerms={(value) => {
          setAgreeTerms(value);

          if (value) {
            setTermsError("");
          }
        }}
      />

      {termsError && (
        <p className="text-xs text-red-500">
          {termsError}
        </p>
      )}

      <SignInButton
        loading={loading}
      />
    </form>
  );
};

export default RegisterForm;