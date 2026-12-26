
interface BlogCardProps {
  category: string;
  date: string;
  title: string;
  description: string;
  readTime: string;
}

function BlogCard({
  category,
  date,
  title,
  description,
  readTime,
}: BlogCardProps) {
  return (
    <article className="group border-b border-gray-200 pb-8">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          {category}
        </span>
        <span className="text-sm text-gray-500">{date}</span>
      </div>

      <h3 className="mt-5 text-xl font-semibold leading-snug text-gray-900 transition group-hover:text-primary md:text-2xl">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-gray-600">
        {description}
      </p>

      <p className="mt-5 text-sm text-gray-500">{readTime} read</p>
    </article>
  );
}

export default BlogCard;
