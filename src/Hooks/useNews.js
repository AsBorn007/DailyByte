import { useQuery } from "@tanstack/react-query";
import { getNewsData } from "../Api/NewsApi";

const useNews = () => {
  return useQuery({
    queryKey: ["news"],
    queryFn: getNewsData,
    staleTime: 1000 * 60 * 10,
  });
};

export default useNews;