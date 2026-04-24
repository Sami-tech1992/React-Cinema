import { configureStore } from "@reduxjs/toolkit";
import movies from "./Slices/moviesSlice";
import favorites from "./Slices/favoritesSlice";

const store = configureStore({
  reducer: {
    movies,
    favorites,
  },
});

export default store;
