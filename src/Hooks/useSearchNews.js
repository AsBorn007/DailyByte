import { useQuery } from "@tanstack/react-query";
import { SearchNewsData } from "../Api/NewsApi";

const useSearchNews =  (searchItem) => useQuery({
    queryKey: ["search-news" , searchItem],
    queryFn: () => {
       return SearchNewsData(searchItem)
    },
     enabled: !!searchItem, 
})

export {
    useSearchNews
}