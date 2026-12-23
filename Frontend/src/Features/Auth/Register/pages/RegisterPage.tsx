
import { Link } from "react-router-dom";
import RegisterForm from "../components/RegisterForm";

function RegisterPage() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-xl border border-border bg-white p-8">
        <div className="mb-7 text-center">
          <h1 className="mb-2 text-3xl font-bold">
            Create Your Account
          </h1>

          <p className="text-sm text-text-secondary">
            Join Khoj and start discovering amazing offers.
          </p>
        </div>

        <RegisterForm />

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

export default RegisterPage;
