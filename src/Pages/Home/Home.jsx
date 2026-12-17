
import SectionContainer from "../../Components/SectionWrapper/SectionContainer";
import useNews from "../../Hooks/useNews";
import FeaturedNewsBanner from "../../Ui/FeaturedNewsBanner";
import NewsCard from "../../Ui/NewsCard";

const Home = () => {
  const { data, isPending, error } = useNews();

  const NewsCardData = data?.news ?? [];

  const FeaturesNews = NewsCardData[0];
  const RemainingNews = NewsCardData?.slice(1);

  if (isPending) {
    return (
      <SectionContainer>
        <p className="py-20 text-center text-gray-500">
          Loading latest news...
        </p>
      </SectionContainer>
    );
  }

  if (error) {
    return (
      <SectionContainer>
        <p className="py-20 text-center text-red-500">
          Failed to load news: {error.message}
        </p>
      </SectionContainer>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-10">

      {/* Featured News Section */}
      {FeaturesNews && (
        <SectionContainer>
          <div className="mb-12">
            <FeaturedNewsBanner
              FeaturedNewsDataBanner={FeaturesNews}
            />
          </div>
        </SectionContainer>
      )}

      {/* Remaining News Section */}
      <SectionContainer>
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Stay Updated
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Latest News
          </h1>

          <p className="mt-2 text-gray-500">
            Discover the latest stories and updates from around the world.
          </p>
        </div>

        {RemainingNews.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {RemainingNews.map((NewsData) => (
              <NewsCard
                key={NewsData.id}
                cardItemsDetails={NewsData}
              />
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-gray-500">
            No more news articles found.
          </p>
        )}
      </SectionContainer>

    </main>
  );
};

export default Home;
