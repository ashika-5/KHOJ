
import { Link } from "react-router-dom";

function BlogCTA() {
  return (
    <section className="bg-secondary px-6 py-20 text-center">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
          Ready to discover more?
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-8 text-gray-600">
          Explore available offers and find deals that match
          your interests.
        </p>

        <Link
          to="/"
          className="mt-8 inline-block rounded-md bg-primary px-9 py-3.5 font-medium text-white transition hover:opacity-90"
        >
          Explore Offers
        </Link>
      </div>
    </section>
  );
}

export default BlogCTA;
