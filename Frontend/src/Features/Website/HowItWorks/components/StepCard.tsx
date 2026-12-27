import React from "react";

interface StepCardProps {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  reverse?: boolean;
}

const StepCard = ({
  number,
  title,
  description,
  icon,
  reverse = false,
}: StepCardProps) => {
  return (
    <div
      className={`flex w-full items-center gap-4 ${
        reverse ? "md:flex-row-reverse" : "md:flex-row"
      }`}
    >
      {/* Step Number */}
      <div className="hidden shrink-0 md:flex md:h-12 md:w-12 md:items-center md:justify-center md:rounded-full md:bg-red-50 md:text-sm md:font-bold md:text-red-600 md:border md:border-red-200">
        {number}
      </div>

      {/* Card */}
      <div className="w-full rounded-lg border border-gray-300 bg-white px-5 py-4 transition-all duration-200 hover:border-red-300">
        <div className="flex items-start gap-4">
          {/* Mobile Number + Icon */}
          <div className="flex shrink-0 flex-col items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-xs font-bold text-red-600 md:hidden">
              {number}
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-red-600">
              {icon}
            </div>
          </div>

          {/* Content */}
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex items-center gap-2">
              <span className="hidden text-xs font-semibold text-red-500 md:inline">
                STEP {number}
              </span>

              <h3 className="text-base font-semibold text-gray-900 md:text-lg">
                {title}
              </h3>
            </div>

            <p className="text-xs leading-5 text-gray-600 md:text-sm">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepCard;