import React, { useState } from "react";
import { Send } from "lucide-react";

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log(formData);

    alert("Thank you! Your message has been submitted.");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="rounded-lg border border-gray-300 bg-white p-6 lg:p-7">
      {/* HEADER */}
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EEF4FF]">
          <Send className="h-5 w-5 text-primary" />
        </div>

        <div>
          <h2 className="text-xl font-extrabold text-[#0F1F3D]">
            Send Us A Message
          </h2>

          <p className="mt-1 text-sm text-[#60789B]">
            Fill out the form below and we'll get back to you.
          </p>
        </div>
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        {/* NAME + EMAIL */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-semibold text-[#0F1F3D]"
            >
              Full Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="h-11 w-full rounded-lg border border-gray-300 px-4 text-sm text-[#0F1F3D] outline-none placeholder:text-[#94A3B8] focus:border-[#2563EB]"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-[#0F1F3D]"
            >
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="h-11 w-full rounded-lg border border-gray-300 px-4 text-sm text-[#0F1F3D] outline-none placeholder:text-[#94A3B8] focus:border-[#2563EB]"
            />
          </div>
        </div>

        {/* SUBJECT */}
        <div>
          <label
            htmlFor="subject"
            className="mb-2 block text-sm font-semibold text-[#0F1F3D]"
          >
            Subject
          </label>

          <select
            id="subject"
            name="subject"
            required
            value={formData.subject}
            onChange={handleChange}
            className="h-11 w-full rounded-lg border border-gray-300 bg-white px-4 text-sm text-[#60789B] outline-none focus:border-[#2563EB]"
          >
            <option value="">Select a Subject</option>
            <option value="general">General Question</option>
            <option value="business">Business Partnership</option>
            <option value="offer">Offer Related Question</option>
            <option value="account">Account Support</option>
            <option value="feedback">Feedback</option>
          </select>
        </div>

        {/* MESSAGE */}
        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-sm font-semibold text-[#0F1F3D]"
          >
            Message
          </label>

          <textarea
            id="message"
            name="message"
            required
            rows={6}
            value={formData.message}
            onChange={handleChange}
            placeholder="Type your message..."
            className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm text-[#0F1F3D] outline-none placeholder:text-[#94A3B8] focus:border-[#2563EB]"
          />
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#1D4ED8]v
          "
        >
          Send Message
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
