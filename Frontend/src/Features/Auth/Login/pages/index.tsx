
import { Link } from "react-router-dom";
import LoginForm from "../components/LoginForm";

function LoginPage() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-xl border border-border bg-white p-8">

        <div className="mb-7 text-center">
          <h1 className="mb-2 text-3xl font-bold">
            Welcome Back
          </h1>

          <p className="text-sm text-text-secondary">
            Login to your KHOJ account and discover amazing offers.
          </p>
        </div>

        <LoginForm />

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="text-sm text-text-secondary hover:text-primary"
          >
            ← Back to Home
          </Link>
        </div>

      </div>
    </section>
  );
}

export default LoginPage;
