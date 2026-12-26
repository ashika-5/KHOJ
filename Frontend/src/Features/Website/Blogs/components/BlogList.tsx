
import BlogCard from "./BlogCard";

const articles = [
  {
    category: "Shopping Tips",
    date: "December 10, 2026",
    title: "How to Find the Best Deals Without Wasting Time",
    description:
      "Discover practical ways to search for offers, compare discounts, and make better shopping decisions.",
    readTime: "4 min",
  },
  {
    category: "Offers & Deals",
    date: "December 05, 2026",
    title: "Why Comparing Offers Can Help You Save More",
    description:
      "Learn why checking different offers before making a purchase can help you get better value.",
    readTime: "3 min",
  },
  {
    category: "Business Insights",
    date: "November 28, 2026",
    title: "Why Businesses Should Make Their Offers More Visible",
    description:
      "Explore how sharing promotions effectively can help businesses reach customers and improve visibility.",
    readTime: "5 min",
  },
  {
    category: "KHOJ Updates",
    date: "November 20, 2026",
    title: "Introducing KHOJ: A Simpler Way to Discover Offers",
    description:
      "Get to know the idea behind KHOJ and our goal of bringing offers together in one place.",
    readTime: "3 min",
  },
];

function BlogList() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Latest Articles
          </p>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            Explore our stories
          </h2>
        </div>

        <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
          {articles.map((article) => (
            <BlogCard key={article.title} {...article} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BlogList;
