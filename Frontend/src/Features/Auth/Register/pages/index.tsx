import AuthGoogle from "../components/AuthGoogle";
import { Link } from "react-router-dom";
import RegisterForm from "../components/RegisterForm";

const RegisterPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4 py-6">
      <div className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white p-7">
        {/* Header */}
        <div className="mb-5">
          <h2 className="text-3xl font-semibold text-gray-900">
            Create Account
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Register to discover exclusive offers near you.
          </p>
        </div>

        {/* Form */}
        <div className="space-y-4">
          <RegisterForm />

          <AuthGoogle />

          <p className="pt-1 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-violet-600 transition hover:text-violet-700"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
