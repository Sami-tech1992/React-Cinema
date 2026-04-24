import { MoviesScroll } from "../components/Movies/MoviesScroll";
import { Banner } from "../components/Home/Banner";
import { Filter } from "../components/Filter/Filter";
import { MoviesList } from "../components/Movies/MoviesList";
import { useSelector } from "react-redux";

export function Home() {
  const count = useSelector((state) => state.movies.value);
  console.log(count);

  return (
    <div>
      <Banner />
      <div className="container">
        <Filter />
        <MoviesList />
        <MoviesScroll />
      </div>
    </div>
  );
}
