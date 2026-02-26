import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../../redux/slices/themeSlice";
import { useEffect, useState } from "react";

function Header({ setQuery }) {
  const dispatch = useDispatch();
  const darkMode = useSelector((state) => state.theme.darkMode);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (setQuery) {
        setQuery(search.trim() === "" ? "technology" : search);
      }
    }, 500);

    return () => clearTimeout(timeout);
  }, [search]);

  return (
    <div className="bg-white dark:bg-gray-800 dark:text-white shadow-sm p-4 flex justify-between items-center">
      <input
        type="text"
        placeholder="Search news..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border px-3 py-2 rounded w-1/3 dark:bg-gray-700"
      />

      <button
        onClick={() => dispatch(toggleTheme())}
        className="bg-gray-200 dark:bg-gray-700 px-4 py-2 rounded"
      >
        Toggle Theme
      </button>
    </div>
  );
}

export default Header;