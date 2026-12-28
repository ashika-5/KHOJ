import { FaCheck } from "react-icons/fa";

interface StepperProps {
  currentStep: number;
}

const steps = [
  {
    id: 1,
    title: "Verify Email",
  },
  {
    id: 2,
    title: "Verify Code",
  },
  {
    id: 3,
    title: "New Password",
  },
];

const Stepper = ({ currentStep }: StepperProps) => {
  return (
    <div className="mb-6 flex items-start justify-center">

      {steps.map((step, index) => (
        <div
          key={step.id}
          className="flex flex-1 flex-col last:flex-none"
        >
          <div className="flex items-center gap-2">

            {/* Step Circle */}
            <div className="flex flex-col items-center">

              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-semibold transition-all duration-300
                  ${
                    step.id < currentStep
                      ? "border-violet-600 bg-violet-600 text-white"
                      : step.id === currentStep
                      ? "border-violet-600 bg-violet-600 text-white"
                      : "border-gray-300 bg-white text-gray-400"
                  }`}
              >
                {step.id < currentStep ? (
                  <FaCheck size={11} />
                ) : (
                  step.id
                )}
              </div>

              <p
                className={`mt-2 text-xs font-medium whitespace-nowrap transition-colors
                  ${
                    step.id <= currentStep
                      ? "text-violet-600"
                      : "text-gray-500"
                  }`}
              >
                {step.title}
              </p>

            </div>

            {/* Connector */}
            {index !== steps.length - 1 && (
              <div className="-mt-5 flex-1">
                <div className="h-[2px] w-full rounded-full bg-gray-200">
                  <div
                    className={`h-full rounded-full bg-violet-600 transition-all duration-300
                      ${
                        step.id < currentStep
                          ? "w-full"
                          : "w-0"
                      }`}
                  />
                </div>
              </div>
            )}

          </div>
        </div>
      ))}

    </div>
  );
};

export default Stepper;