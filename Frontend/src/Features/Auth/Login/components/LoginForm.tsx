import { useState } from "react";
import { Link } from "react-router-dom";

function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Backend login integration will be added here.
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-text-primary mb-2"
        >
          Email Address
        </label>

        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email address"
          autoComplete="email"
          required
          className="w-full px-4 py-3 rounded-lg border border-border bg-surface text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
        />
      </div>

      {/* Password */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label
            htmlFor="password"
            className="text-sm font-medium text-text-primary"
          >
            Password
          </label>

          <Link
            to="/forgot-password"
            className="text-xs font-medium text-primary hover:text-primary-hover"
          >
            Forgot Password?
          </Link>
        </div>

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            id="password"
            name="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            className="w-full px-4 py-3 pr-12 rounded-lg border border-border bg-surface text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-primary text-xs font-medium"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      {/* Remember Me */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="remember"
          name="remember"
          className="w-4 h-4 accent-primary cursor-pointer"
        />

        <label
          htmlFor="remember"
          className="text-sm text-text-secondary cursor-pointer"
        >
          Remember me
        </label>
      </div>

      {/* Login Button */}
      <button
        type="submit"
        className="w-full bg-primary hover:bg-primary-hover text-white font-medium py-3 rounded-lg transition-colors duration-200"
      >
        Login
      </button>

      {/* Registration Link */}
      <p className="text-sm text-center text-text-secondary pt-2">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="text-primary font-semibold hover:text-primary-hover"
        >
          Sign Up
        </Link>
      </p>

    </form>
  );
}

export default LoginForm;