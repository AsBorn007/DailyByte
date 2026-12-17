
import { useEffect, useState } from "react";
import { getNewsData } from "../../Api/NewsApi";

const Home = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const data = await getNewsData();
        setNews(data.news || []);
      } catch (error) {
        setError("Unable to load news. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) return <p>Loading latest news...</p>;
  if (error) return <p>{error}</p>;

  const featuredNews = news[0];
  const remainingNews = news.slice(1);

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">

      {/* Featured News */}
      {featuredNews && (
        <div>
          <h2 className="text-2xl font-bold mb-5">
            Top Stories
          </h2>

          <div>
            <img
              src={featuredNews.image}
              alt={featuredNews.title}
              className="w-full h-[400px] object-cover rounded-xl"
            />

            <h1 className="text-3xl font-bold mt-4">
              {featuredNews.title}
            </h1>

            <p className="text-gray-600 mt-2">
              {featuredNews.description}
            </p>
          </div>
        </div>
      )}

      {/* Remaining News */}
      
{/* Remaining News */}
<div className="mt-14">
  <div className="flex items-center justify-between mb-6">
    <h2 className="text-2xl font-bold text-gray-900">
      Latest News
    </h2>
    <span className="text-sm text-gray-500">
      {remainingNews.length} Articles
    </span>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

    {remainingNews.map((article) => (
      <article
        key={article.id}
        className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300"
      >

        {/* Image */}
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block relative overflow-hidden"
        >
          <div className="h-56 overflow-hidden bg-gray-100">
            <img
              src={article.image || "/placeholder-news.jpg"}
              alt={article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Category */}
          {article.category?.[0] && (
            <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
              {article.category[0]}
            </span>
          )}
        </a>

        {/* Content */}
        <div className="p-5">

          <p className="text-xs text-gray-500 mb-3">
            {article.author || "News Desk"}
          </p>

          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <h3 className="text-lg font-bold text-gray-900 leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
              {article.title}
            </h3>
          </a>

          <p className="text-sm text-gray-600 mt-3 leading-relaxed line-clamp-3">
            {article.description}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
            <span className="text-xs text-gray-400">
              {article.published
                ? new Date(article.published).toLocaleDateString()
                : "Latest"}
            </span>

            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-blue-600 hover:text-blue-800"
            >
              Read Article →
            </a>
          </div>

        </div>
      </article>
    ))}

  </div>
</div>


    </section>
  );
};

export default Home;
