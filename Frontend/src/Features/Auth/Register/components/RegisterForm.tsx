
import { useState } from "react";
import { Link } from "react-router-dom";

function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // We will connect the registration API later.
    console.log("Registration submitted");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Full Name */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Full Name
        </label>
        <input
          type="text"
          placeholder="Enter your full name"
          required
          className="w-full rounded-lg border border-border bg-white px-4 py-3 outline-none focus:border-primary"
        />
      </div>

      {/* Email */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Email Address
        </label>
        <input
          type="email"
          placeholder="Enter your email"
          required
          className="w-full rounded-lg border border-border bg-white px-4 py-3 outline-none focus:border-primary"
        />
      </div>

      {/* Phone */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Phone Number
        </label>
        <input
          type="tel"
          placeholder="Enter your phone number"
          className="w-full rounded-lg border border-border bg-white px-4 py-3 outline-none focus:border-primary"
        />
      </div>

      {/* Password */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Password
        </label>

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Create a password"
            required
            className="w-full rounded-lg border border-border bg-white px-4 py-3 pr-20 outline-none focus:border-primary"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-text-secondary"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      {/* Confirm Password */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Confirm Password
        </label>

        <div className="relative">
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm your password"
            required
            className="w-full rounded-lg border border-border bg-white px-4 py-3 pr-20 outline-none focus:border-primary"
          />

          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-text-secondary"
          >
            {showConfirmPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      {/* Terms */}
      <div className="flex items-start gap-2">
        <input
          type="checkbox"
          id="terms"
          required
          className="mt-1 accent-primary"
        />

        <label htmlFor="terms" className="text-sm text-text-secondary">
          I agree to the Terms and Conditions and Privacy Policy.
        </label>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full rounded-lg bg-primary py-3 font-semibold text-white transition hover:bg-primary-hover"
      >
        Create Account
      </button>

      <p className="text-center text-sm text-text-secondary">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-primary hover:underline">
          Login
        </Link>
      </p>
    </form>
  );
}

export default RegisterForm;
