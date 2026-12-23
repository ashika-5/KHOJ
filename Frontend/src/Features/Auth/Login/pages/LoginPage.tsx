import { Link } from "react-router-dom";
import LoginForm from "../components/LoginForm";

function LoginPage() {
  return (
    <section className="min-h-[650px] bg-background flex items-center justify-center px-5 py-16">

      <div className="w-full max-w-md">

        {/* Login Card */}
        <div className="bg-surface border border-border rounded-2xl p-7 sm:p-10">

          {/* Heading */}
          <div className="text-center mb-8">

            <h1 className="text-2xl sm:text-3xl font-semibold text-text-primary">
              Welcome Back!
            </h1>

            <p className="text-sm text-text-secondary mt-3 leading-6">
              Login to your Khoj account and discover amazing deals around you.
            </p>

          </div>

          {/* Login Form */}
          <LoginForm />

        </div>

        {/* Back to Home */}
        <p className="text-center text-sm text-text-secondary mt-6">
          Want to explore first?{" "}
          <Link
            to="/"
            className="text-primary font-medium hover:underline"
          >
            Back to Home
          </Link>
        </p>

      </div>

    </section>
  );
}

export default LoginPage;