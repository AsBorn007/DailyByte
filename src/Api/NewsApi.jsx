
import axios from "axios";

const api = axios.create({
  baseURL: "https://api.currentsapi.services/v1/",
  timeout: 10000,
});

// Get Latest News
const getNewsData = async () => {
  try {
    const response = await api.get("/latest-news", {
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_CURRENTS_API_KEY}`,
      },
    });

    return response.data;

  } catch (error) {
    console.error("News API Error:", error);
    throw error;
  }
};

// Search News
const SearchNewsData = async (searchItem) => {
  try {
    const response = await api.get("/search", {
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_CURRENTS_API_KEY}`,
      },
      params: {
        keywords: searchItem,
      },
    });

    return response.data;

  } catch (error) {
    console.error("Search News API Error:", error);
    throw error;
  }
};

export { api, getNewsData, SearchNewsData };
