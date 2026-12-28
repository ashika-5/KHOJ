import { Link } from "react-router-dom";
import { FiShield } from "react-icons/fi";

import Logo from "../../../../assets/logo.png";
import ForgotImage from "../../../../assets/AuthImage/forgot 1.png";

import BackButton from "../components/BackButton";
import EmailForm from "../components/EmailForm";
import Stepper from "../components/Stepper";

const ForgotPassword = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50   ">
      <div className="mx-auto flex min-h-screen max-w-4xl items-center justify-center">

        <div className="grid h-[580px] w-full overflow-hidden rounded-lg border border-gray-200 bg-white lg:grid-cols-2">

          {/* Left Side */}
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
            <div className="flex flex-1 items-center justify-center px-8">
              <img
                src={ForgotImage}
                alt="Forgot Password"
                className="max-h-[320px] object-contain"
              />
            </div>

            {/* Security Card */}
            <div className="px-8 pb-8 ">
              <div className="flex items-start gap-3 rounded-lg border border-violet-100 bg-white p-2 ">

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100">
                  <FiShield className="text-lg text-violet-600" />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-900">
                    Secure Password Recovery
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    Your information is encrypted and securely verified before
                    allowing you to reset your password.
                  </p>
                </div>

              </div>
            </div>

          </div>

          {/* Right Side */}
          <div className="flex items-center justify-center bg-white px-8">

            <div className="w-full max-w-[390px]">

              <Link to="/login">
                <BackButton text="Back to Login" />
              </Link>

              <div className="mb-10">
                <Stepper currentStep={1} />
              </div>

              <div className="mb-8">

                <h1 className="text-2xl font-bold text-gray-900">
                  Forgot Password?
                </h1>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Enter your registered email address and we'll send a verification code to reset your password.
                </p>

              </div>

              <div className="mt-6">
                <EmailForm />
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default ForgotPassword;