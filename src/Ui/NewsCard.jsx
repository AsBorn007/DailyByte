import { Link } from "react-router-dom";

const NewsCard = ({ cardItemsDetails }) => {
  const {
    author,
    category,
    description,
    image,
    published,
    title,
    url,
  } = cardItemsDetails;

  return (
    <article className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* News Image */}
      <Link
        to={url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-[16/10] overflow-hidden bg-gray-100"
      >
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Category Badge */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {category?.map((cateItem, i) => (
            <span
              key={i}
              className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold capitalize text-gray-800 shadow-sm"
            >
              {cateItem}
            </span>
          ))}
        </div>
      </Link>

      {/* News Content */}
      <div className="p-4">
        <Link
          to={url}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          <h2 className="mb-2 line-clamp-2 text-lg font-bold leading-snug text-gray-900 transition-colors group-hover:text-blue-600">
            {title}
          </h2>

          <p className="line-clamp-3 text-sm leading-relaxed text-gray-600">
            {description}
          </p>
        </Link>

        {/* Author & Date */}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-gray-100 pt-3 text-xs text-gray-500">
          <span className="truncate font-medium">
            {author || "Unknown Author"}
          </span>

          <time className="shrink-0">
            {published
              ? new Date(published).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })
              : ""}
          </time>
        </div>
      </div>
    </article>
  );
};

export default NewsCard;