import { useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

const SingleNewsPage = () => {
  const { id } = useParams();

  const queryClient = useQueryClient();
  const cachedNews = queryClient.getQueryData(["news"]);

  console.log("News ID:", id);
  console.log("Cached News:", cachedNews?.news);

  return (
    <main>
      <h1>News ID: {id}</h1>
    </main>
  );
};

export default SingleNewsPage;