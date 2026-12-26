
const categories = [
  { name: "Food & Dining", description: "Restaurants, cafes and more" },
  { name: "Fashion", description: "Clothing and accessories" },
  { name: "Electronics", description: "Gadgets and technology" },
  { name: "Beauty & Wellness", description: "Care and relaxation" },
  { name: "Travel", description: "Trips and experiences" },
  { name: "Lifestyle", description: "Everyday shopping and more" },
];

function CategorySection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Explore categories
          </p>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            Something for every interest.
          </h2>
          <p className="mt-4 max-w-xl text-gray-600">
            Explore offers across different categories and discover
            something worth enjoying.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <div
              key={category.name}
              className="group rounded-xl border border-gray-200 p-7 transition hover:border-primary"
            >
              <span className="text-sm font-medium text-primary">
                0{index + 1}
              </span>

              <h3 className="mt-5 text-xl font-semibold text-gray-900 transition group-hover:text-primary">
                {category.name}
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                {category.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default CategorySection;
