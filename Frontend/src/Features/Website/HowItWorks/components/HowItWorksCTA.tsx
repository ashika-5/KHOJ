
import { Link } from "react-router-dom";

function HowItWorksCTA() {
  return (
    <section className="bg-white px-6 py-24 text-center">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
          Start Exploring
        </p>

        <h2 className="mt-5 text-3xl font-bold leading-tight text-gray-900 md:text-5xl">
          Your next great deal is waiting to be discovered.
        </h2>

        <p className="mx-auto mt-6 max-w-xl leading-8 text-gray-600">
          Join KHOJ and make discovering offers a simpler experience.
        </p>

        <Link
          to="/register"
          className="mt-9 inline-block rounded-md bg-primary px-9 py-3.5 font-medium text-white transition hover:opacity-90"
        >
          Get Started
        </Link>
      </div>
    </section>
  );
}

export default HowItWorksCTA;
