
const FeaturedNewsBanner = ({ FeaturedNewsDataBanner }) => {
  if (!FeaturedNewsDataBanner) return null;

  const {
    author,
    category,
    description,
    image,
    published,
    title,
    url,
  } = FeaturedNewsDataBanner;

  return (
    <article className="group grid overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl md:grid-cols-2">

      {/* Featured Image */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block min-h-64 overflow-hidden bg-gray-100 md:min-h-[400px]"
      >
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Category */}
        <div className="absolute left-5 top-5 flex flex-wrap gap-2">
          {category?.map((cateItem, i) => (
            <span
              key={i}
              className="rounded-full bg-blue-600 px-3 py-1.5 text-xs font-semibold capitalize text-white"
            >
              {cateItem}
            </span>
          ))}
        </div>

        <span className="absolute bottom-5 left-5 rounded-md bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-gray-900">
          Featured Story
        </span>
      </a>

      {/* Featured Content */}
      <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">

        <span className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-600">
          Top Story
        </span>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          <h1 className="mb-4 text-2xl font-extrabold leading-tight text-gray-900 transition-colors group-hover:text-blue-600 sm:text-3xl lg:text-4xl">
            {title}
          </h1>

          <p className="line-clamp-4 text-sm leading-7 text-gray-600 sm:text-base">
            {description}
          </p>
        </a>

        {/* Author & Date */}
        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-gray-100 pt-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
            {author?.charAt(0)?.toUpperCase() || "N"}
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-900">
              {author || "Unknown Author"}
            </p>

            <time className="text-xs text-gray-500">
              {published
                ? new Date(published).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })
                : ""}
            </time>
          </div>
        </div>

      </div>
    </article>
  );
};

export default FeaturedNewsBanner;
