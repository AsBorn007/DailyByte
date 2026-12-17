import { useQuery } from "@tanstack/react-query";
import { getNewsData } from "../Api/NewsApi";

const useNews = () => {
  return useQuery({
    queryKey: ["news"],
    queryFn: getNewsData,
  });
};

export default useNews;