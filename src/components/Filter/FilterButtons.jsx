import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { searchCategoryesFilms } from "../../Redux/Slices/moviesSlice";
export function FilterButtons() {
  const dispatch = useDispatch();

  const { filmsCategory } = useSelector((store) => store.movies);

  const [active, setActive] = useState("All");

  function categoryButtonLogic(category) {
    setActive(category);
    dispatch(searchCategoryesFilms(category));
  }

  return (
    <div className="filter__buttons">
      <button
        onClick={() => categoryButtonLogic("All")}
        className={active === "All" ? "active" : ""}
      >
        All
      </button>
      {filmsCategory.map((category, index) => (
        <button
          key={index}
          onClick={() => categoryButtonLogic(category)}
          className={category === active ? "active" : ""}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
