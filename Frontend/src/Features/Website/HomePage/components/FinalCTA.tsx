
import { Link } from "react-router-dom";

function FinalCTA() {
  return (
    <section className="bg-white py-20 text-center">
      <div className="mx-auto max-w-3xl px-6">

        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
          A better way to discover offers.
        </h2>

        <p className="mt-5 leading-7 text-gray-600">
          Start exploring and find something worth saving on.
          Your next great deal might be closer than you think.
        </p>

        <Link
          to="/register"
          className="mt-8 inline-block rounded-lg bg-primary px-8 py-3 font-semibold text-white transition hover:opacity-90"
        >
          Get Started
        </Link>

      </div>
    </section>
  );
}

export default FinalCTA;
