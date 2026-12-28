  import { Link } from "react-router-dom";
  import { FiShield } from "react-icons/fi";

  import Logo from "../../../../assets/logo.png";
  import OTPImage from "../../../../assets/AuthImage/forgot 2.png";

  import BackButton from "../components/BackButton";
  import OTPForm from "../components/OTPForm";
  import Stepper from "../components/Stepper";

  const VerifcationOTP = () => {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50">
        <div className="mx-auto flex min-h-screen max-w-4xl items-center justify-center">

          <div className="grid h-[680px] w-full overflow-hidden rounded-lg border border-gray-200 bg-white lg:grid-cols-2">

            {/* ================= Left Side ================= */}
            <div className="hidden lg:flex flex-col border-r border-gray-100 bg-gradient-to-br from-violet-50 via-white to-violet-50">

              {/* Logo */}
              <div className="px-8 pt-8">
                <img
                  src={Logo}
                  alt="OfferHub"
                  className="h-15 w-auto"
                />
              </div>

              {/* Illustration */}
              <div className="flex flex-1 items-center justify-center px-8">
                <img
                  src={OTPImage}
                  alt="OTP Verification"
                  className="max-h-[420px] object-contain"
                />
              </div>

              {/* Security Card */}
              <div className="px-8 pb-8">
                <div className="flex items-start gap-3 rounded-lg border border-violet-100 bg-white p-4">

                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100">
                    <FiShield className="text-lg text-violet-600" />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">
                      Verify Your Identity
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      Enter the verification code sent to your registered email to
                      securely continue resetting your password.
                    </p>
                  </div>

                </div>
              </div>

            </div>

            {/* ================= Right Side ================= */}
            <div className="flex items-center justify-center bg-white p-2 pt-10">

              <div className="w-full max-w-[390px]">

                {/* Back Button */}
                <Link to="/forgot-password" >
                  <BackButton text="Back to Email" />
                </Link>

                {/* Stepper */}
                <div className="mb-8">
                  <Stepper currentStep={2} />
                </div>

                {/* Heading */}
                <div className="mb-8">

                  <h1 className="text-2xl font-bold text-gray-900">
                    Verify Code
                  </h1>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    Enter the 6-digit verification code sent to your registered
                    email address.
                  </p>

                </div>

                {/* OTP Form */}
                <div className="mt-6">
                  <OTPForm />
                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    );
  };

  export default VerifcationOTP;