
import { useState, type FormEvent } from "react";

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <div className="bg-white p-8 md:p-12">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          Send a Message
        </p>

        <h2 className="mt-3 text-2xl font-bold text-gray-900">
          How can we help you?
        </h2>

        <p className="mt-3 text-sm leading-7 text-gray-500">
          Fill out the form below and let us know what's on your mind.
        </p>
      </div>

      {submitted && (
        <div className="mt-6 rounded-md border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          Thank you for reaching out! Your message has been
          submitted in this demo.
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              required
              placeholder="Your name"
              className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none transition focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              required
              placeholder="Your email"
              className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none transition focus:border-primary"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Subject
          </label>

          <input
            type="text"
            name="subject"
            required
            placeholder="What is your message about?"
            className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none transition focus:border-primary"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Message
          </label>

          <textarea
            name="message"
            required
            rows={5}
            placeholder="Write your message here..."
            className="w-full resize-none rounded-md border border-gray-300 px-4 py-3 outline-none transition focus:border-primary"
          />
        </div>

        <button
          type="submit"
          className="rounded-md bg-primary px-8 py-3 font-medium text-white transition hover:opacity-90"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}

export default ContactForm;
