import { MoviesCard } from "./MoviesCard";

const MoviesCards = ({ films }) => {
  let moviesToShow = [];
  // const moviesToShow = films.filteredMovies.length > 0 ? films.filteredMovies : films.films;

  if (films.filteredMovies.length > 0) {
    moviesToShow = films.filteredMovies;
  } else if (films.filteredMoviesCategoryes.length > 0) {
    moviesToShow = films.filteredMoviesCategoryes;
  } else {
    moviesToShow = films.films;
  }
  return moviesToShow.map((film, index) => (
    <MoviesCard key={index} {...film} />
  ));
};

export default MoviesCards;
