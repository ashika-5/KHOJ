import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import type { AppDispatch } from "../../../../Store/store";
import { verifyOtpThunk } from "../redux/forgotPasswordThunk";

const OTPForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const email = sessionStorage.getItem("resetEmail") || "";

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) return;

    const updated = [...otp];
    updated[index] = value;

    setOtp(updated);

    if (value && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();

    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6)
      .split("");

    const updated = [...otp];

    pasted.forEach((char, i) => {
      updated[i] = char;
    });

    setOtp(updated);

    const last = Math.min(pasted.length - 1, 5);

    if (last >= 0) {
      inputs.current[last]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const otpCode = otp.join("");

    if (otpCode.length !== 6) {
      alert("Please enter the complete OTP.");
      return;
    }

    const result = await dispatch(
      verifyOtpThunk({
        email,
        otp: otpCode,
      }),
    );

    if (verifyOtpThunk.fulfilled.match(result)) {
      sessionStorage.setItem("resetOTP", otpCode);

      navigate("/change-password");
    } else {
      alert(result.payload as string);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="rounded-lg border border-violet-100 bg-violet-50 p-3">
        <p className="text-sm text-gray-600">
          Enter the 6 digit verification code sent to your email.
        </p>
      </div>

      <div>
        <label className="mb-3 block text-sm font-semibold">
          Verification Code
        </label>

        <div className="flex justify-between gap-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputs.current[index] = el;
              }}
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onPaste={handlePaste}
              type="text"
              inputMode="numeric"
              maxLength={1}
              className="h-12 w-12 rounded-lg border text-center text-lg font-semibold outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-100"
            />
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-violet-600 py-3 font-semibold text-white hover:bg-violet-700"
      >
        Verify Code
      </button>
    </form>
  );
};

export default OTPForm;
