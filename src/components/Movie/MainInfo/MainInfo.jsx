import { useParams } from "react-router-dom";
import { MainInfoLeft } from "./MainInfoLeft";
import { MainInfoRight } from "./MainInfoRight";
import { useDispatch, useSelector } from "react-redux";
import { searchFilmInState } from "../../../Redux/Slices/moviesSlice";
import { useEffect } from "react";
export function MainInfo() {
  const id = useParams();
  const dispatch = useDispatch();

  const { searchFilm, status } = useSelector((store) => store.movies);

  useEffect(() => {
    if (status === "fullfilled") {
      dispatch(searchFilmInState(id));
    }
  }, [dispatch, status]);

  return (
    <div className="main__info">
      {searchFilm.status === "loading" ? (
        <p>Loading...</p>
      ) : (
        <>
          <MainInfoLeft filmInfo={{ ...searchFilm }} />
          <MainInfoRight filmInfo={{ ...searchFilm }} />
        </>
      )}
    </div>
  );
}
