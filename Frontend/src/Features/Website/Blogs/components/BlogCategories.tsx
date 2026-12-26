
const categories = [
  "All Articles",
  "Shopping Tips",
  "Offers & Deals",
  "Business Insights",
  "KHOJ Updates",
];

function BlogCategories() {
  return (
    <section className="border-b border-gray-200 bg-white px-6">
      <div className="mx-auto flex max-w-6xl flex-wrap gap-3 py-6">
        {categories.map((category, index) => (
          <button
            key={category}
            className={`rounded-md px-5 py-2.5 text-sm font-medium transition ${
              index === 0
                ? "bg-primary text-white"
                : "border border-gray-200 text-gray-600 hover:border-primary hover:text-primary"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  );
}

export default BlogCategories;
