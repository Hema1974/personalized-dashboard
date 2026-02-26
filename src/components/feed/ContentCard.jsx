import { useDispatch, useSelector } from "react-redux";
import {
  addFavorite,
  removeFavorite,
} from "../../redux/slices/favoritesSlice";

function ContentCard({ title, imageUrl }) {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.items);

  const id = title;
  const isFavorite = favorites.find((item) => item.id === id);

  const handleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite(id));
    } else {
      dispatch(addFavorite({ id, title }));
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
      
      {/* Show image only if available */}
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-40 object-cover"
        />
      )}

      <div className="p-4">
        <h2 className="font-semibold text-lg mb-4 line-clamp-2">
          {title}
        </h2>

        <div className="flex justify-between items-center">
          <button className="text-blue-500 hover:underline">
            Read More
          </button>

          <button
            onClick={handleFavorite}
            className={`text-xl ${
              isFavorite ? "text-red-500" : "text-gray-400"
            }`}
          >
            ♥
          </button>
        </div>
      </div>
    </div>
  );
}

export default ContentCard;