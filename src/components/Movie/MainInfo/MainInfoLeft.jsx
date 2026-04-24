import { useDispatch, useSelector } from "react-redux";
import { Rating } from "../Rating";
import {
  addFavoritesMovie,
  removeFavoritesMovie,
} from "../../../Redux/Slices/favoritesSlice";

export function MainInfoLeft() {
  const searchFilm = useSelector((store) => store.movies.searchFilm.film);
  const dispatch = useDispatch();
  console.log(searchFilm);

  return (
    <div className="main__info-left">
      <button
        className="main__info-left-favorite"
        onClick={() => {
          dispatch(addFavoritesMovie(searchFilm));
        }}
      >
        Favorite
      </button>
      <button
        className="main__info-left-favorite"
        onClick={() => {
          dispatch(removeFavoritesMovie(searchFilm));
        }}
      >
        Remove Favorite
      </button>
      <div className="main__info-left-title">
        <p>{searchFilm?.title}</p>
        <Rating />
      </div>
      <div className="main__info-left-categoryes">
        {searchFilm?.categoryes.map((value) => (
          <p>{value}</p>
        ))}
      </div>
      <div className="main__info-left-about">
        <p>Description</p>
        <p>{searchFilm?.description}</p>
      </div>
    </div>
  );
}
