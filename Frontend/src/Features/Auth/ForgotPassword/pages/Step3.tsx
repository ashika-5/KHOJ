import { Link } from "react-router-dom";
import { FiShield } from "react-icons/fi";

import Logo from "../../../../assets/logo.png";
import ResetImage from "../../../../assets/AuthImage/forgot 3.png";

import BackButton from "../components/BackButton";
import ResetPasswordForm from "../components/ResetPassword";
import Stepper from "../components/Stepper";

const ResetPassword = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-violet-100 px-4 py-6">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-5xl items-center justify-center">

        <div className="grid w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm lg:grid-cols-2 lg:min-h-[610px]">

          {/* ================= Left Side ================= */}
          <div className="hidden lg:flex flex-col border-r border-gray-100 bg-gradient-to-br from-violet-50 via-white to-violet-50">

            {/* Logo */}
            <div className="px-8 pt-8">
              <img
                src={Logo}
                alt="OfferHub"
                className="h-12 w-auto"
              />
            </div>

            {/* Image */}
            <div className="flex flex-1 items-center justify-center px-8 py-2">
              <img
                src={ResetImage}
                alt="Reset Password"
                className="max-h-[450px] w-full object-contain"
              />
            </div>

            {/* Security Card */}
            <div className="px-8 pb-8">
              <div className="rounded-xl border border-violet-100 bg-white p-4 shadow-sm">

                <div className="flex items-start gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100">
                    <FiShield className="text-lg text-violet-600" />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">
                      Secure Password Recovery
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      Create a strong password to protect your account.
                      Use at least 8 characters with uppercase, lowercase,
                      numbers and symbols.
                    </p>
                  </div>

                </div>

              </div>
            </div>

          </div>

          {/* ================= Right Side ================= */}
          <div className="flex items-center justify-center bg-white px-8 py-6">

            <div className="w-full max-w-[420px]">

              {/* Back Button */}
              <Link to="/verify-code">
                <BackButton text="Back to Verification" />
              </Link>

              {/* Stepper */}
              <div className="">
                <Stepper currentStep={3} />
              </div>

              {/* Heading */}
              <div className="mt-6">

                <h1 className="text-2xl font-bold text-gray-900">
                  Reset Password
                </h1>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Create a new password for your account. Make sure it is
                  strong, secure, and different from your previous password.
                </p>

              </div>

              {/* Form */}
              <div className="mt-5">
                <ResetPasswordForm />
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default ResetPassword;