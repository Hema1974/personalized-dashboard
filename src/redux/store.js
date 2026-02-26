import { configureStore } from "@reduxjs/toolkit";
import favoritesReducer from "./slices/favoritesSlice";
import themeReducer from "./slices/themeSlice";

const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    theme: themeReducer,
  },
});

export default store;