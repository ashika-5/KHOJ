import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const ContactFAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How can I submit my business or offer on NepSave?",
      answer:
        "Register as a business, verify your account, and then you can publish your offers from the Business Dashboard.",
    },
    {
      question: "Is NepSave free to use?",
      answer:
        "Yes. Shoppers can browse and discover available offers without paying a platform fee.",
    },
    {
      question: "How do I redeem an offer?",
      answer:
        "Open the offer you want to use, review its terms and validity, and follow the redemption instructions provided by the business.",
    },
    {
      question: "How can I contact customer support?",
      answer:
        "You can contact our support team using the contact form, email address, or phone number provided above.",
    },
  ];

  return (
    <section className="py-6">
      <div className="mx-auto w-full max-w-[1400px] px-6 pb-8 lg:px-10">
        {/* HEADER */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EEF4FF]">
              <HelpCircle className="h-6 w-6 text-[#2563EB]" />
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-[#0F1F3D]">
                Frequently Asked Questions
              </h2>

              <p className="mt-1 text-sm text-[#60789B]">
                Find answers to common questions.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="text-sm font-semibold text-secondary hover:underline"
          >
            View All FAQs →
          </button>
        </div>

        {/* QUESTIONS */}
        <div className="mt-6 space-y-2">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-lg border border-gray-300"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left"
                >
                  <span className="text-sm font-semibold text-[#0F1F3D]">
                    {faq.question}
                  </span>

                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#0F1F3D] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-gray-300 px-4 py-4">
                    <p className="text-sm leading-6 text-[#60789B]">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactFAQ;
