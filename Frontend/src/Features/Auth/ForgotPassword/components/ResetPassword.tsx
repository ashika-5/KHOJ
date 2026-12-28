import { useState } from "react";
import { FiEye, FiEyeOff, FiLock } from "react-icons/fi";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../../../Store/store";
import { resetPasswordThunk } from "../redux/forgotPasswordThunk";
import { useNavigate } from "react-router-dom";

const ResetPasswordForm = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const email = sessionStorage.getItem("resetEmail") || "";
  const otp = sessionStorage.getItem("resetOTP") || "";

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // ✅ Added these two states
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = await dispatch(
      resetPasswordThunk({
        email,
        otp,
        new_password: newPassword,
        confirm_password: confirmPassword,
      }),
    );

    if (resetPasswordThunk.fulfilled.match(result)) {
      alert("Password Changed Successfully");

      sessionStorage.removeItem("resetEmail");
      sessionStorage.removeItem("resetOTP");

      navigate("/login");
    } else {
      alert(result.payload as string);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      {/* New Password */}
      <div>
        <label>New Password</label>

        <div className="flex items-center rounded-lg border px-4 py-3">
          <FiLock className="mr-3 text-violet-600" />

          <input
            type={showPassword ? "text" : "password"}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full outline-none"
            placeholder="New Password"
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="text-gray-500 hover:text-violet-600"
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </button>
        </div>
      </div>

      {/* Confirm Password */}
      <div>
        <label>Confirm Password</label>

        <div className="flex items-center rounded-lg border px-4 py-3">
          <FiLock className="mr-3 text-violet-600" />

          <input
            type={showConfirmPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full outline-none"
            placeholder="Confirm Password"
          />

          <button
            type="button"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
            className="text-gray-500 hover:text-violet-600"
          >
            {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
          </button>
        </div>
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 py-3 text-white"
      >
        Reset Password
      </button>
    </form>
  );
};

export default ResetPasswordForm;
