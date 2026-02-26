import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Reorder } from "framer-motion";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import ContentCard from "../components/feed/ContentCard";
import { fetchNews } from "../services/newsApi";

function Dashboard() {

  const [activeSection, setActiveSection] = useState("feed");
  const [articles, setArticles] = useState([]);
  const [query, setQuery] = useState("technology");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(false);   
  const [error, setError] = useState(null);        

  const favorites = useSelector((state) => state.favorites.items);
  useEffect(() => {
  if (activeSection !== "feed") return;

  const loadNews = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await fetchNews(query, page);

      setArticles((prev) =>
        page === 1 ? data : [...prev, ...data]
      );
    } catch (err) {
      setError("Failed to fetch news");
    } finally {
      setLoading(false);
    }
  };

  loadNews();
}, [query, page, activeSection]);

useEffect(() => {
  if (articles.length > 0) {
    localStorage.setItem("savedArticles", JSON.stringify(articles));
  }
}, [articles]);

useEffect(() => {
  const saved = localStorage.getItem("savedArticles");
  if (saved) {
    setArticles(JSON.parse(saved));
  }
}, []);
  const renderSection = () => {
    switch (activeSection) {
      case "feed":
  return (
    <>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      <Reorder.Group
        axis="y"
        values={articles}
        onReorder={setArticles}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {articles.map((article, index) => (
          <Reorder.Item
            key={index}
            value={article}
            className="cursor-grab active:cursor-grabbing"
          >
            <ContentCard
              title={article.title}
              imageUrl={article.urlToImage}
            />
          </Reorder.Item>
        ))}
      </Reorder.Group>

      <div className="mt-6 text-center">
        <button
          onClick={() => setPage((prev) => prev + 1)}
          className="bg-blue-500 text-white px-6 py-2 rounded"
        >
          Load More
        </button>
      </div>
    </>
  );
      case "trending":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <ContentCard key={item} title={`Trending Item ${item}`} />
            ))}
          </div>
        );

      case "favorites":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.length === 0 ? (
              <p className="text-gray-500">
                No favorites added yet.
              </p>
            ) : (
              favorites.map((item) => (
                <ContentCard key={item.id} title={item.title} />
              ))
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex">
      <Sidebar setActiveSection={setActiveSection} />
      <div className="flex-1 min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white">
        <Header />
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-6 capitalize">
            {activeSection}
          </h1>
          {renderSection()}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;