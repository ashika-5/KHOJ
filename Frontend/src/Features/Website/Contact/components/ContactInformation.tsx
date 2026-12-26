
function ContactInformation() {
  return (
    <div className="flex flex-col justify-between bg-primary p-8 text-white md:p-10">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
          Get in Touch
        </p>

        <h2 className="mt-5 text-3xl font-bold leading-snug">
          We'd love to hear from you.
        </h2>

        <p className="mt-5 leading-8 text-white/80">
          Whether you have a question about an offer, need assistance,
          or want to collaborate with us, feel free to reach out.
        </p>
      </div>

      <div className="mt-14 space-y-8">
        <div className="border-b border-white/20 pb-5">
          <p className="text-sm text-white/60">Email</p>
          <p className="mt-2 font-medium">
            Your project email address
          </p>
        </div>

        <div className="border-b border-white/20 pb-5">
          <p className="text-sm text-white/60">Location</p>
          <p className="mt-2 font-medium">Nepal</p>
        </div>

        <div>
          <p className="text-sm text-white/60">For</p>
          <p className="mt-2 font-medium">
            General Inquiries & Business Partnerships
          </p>
        </div>
      </div>
    </div>
  );
}

export default ContactInformation;
