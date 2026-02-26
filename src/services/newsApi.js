const API_KEY = import.meta.env.VITE_NEWS_API_KEY;

export const fetchNews = async (query = "technology", page = 1) => {
  // Prevent empty query
  const safeQuery = query && query.trim() !== "" ? query : "technology";

  const response = await fetch(
    `https://newsapi.org/v2/everything?q=${safeQuery}&page=${page}&pageSize=6&apiKey=${API_KEY}`
  );

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to fetch news");
  }

  const data = await response.json();
  return data.articles || [];
};