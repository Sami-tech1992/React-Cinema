import { MoviesCard } from "./MoviesCard";

const FavoriteMoviesList = ({ favorites }) => {
  // favoritesMovies,
  // filteredMovies,
  // filteredMoviesCategoryes,

  let moviesToShow = [];

  if (favorites.filteredMovies.length > 0) {
    moviesToShow = favorites.filteredMovies.filter((searchFilms) => {
      return favorites.favoritesMovies.some(
        (searchTtitle) => searchTtitle.title === searchFilms.title
      );
    });
  } else if (favorites.filteredMoviesCategoryes.length > 0) {
    moviesToShow = favorites.filteredMoviesCategoryes.filter((searchFilms) => {
      return favorites.favoritesMovies.some(
        (searchTtitle) => searchTtitle.title === searchFilms.title
      );
    });
  } else if (favorites.favoritesMovies.length === 0) {
    return <h1 style={{ color: "White" }}>У вас нету избранных фильмов</h1>;
  } else {
    moviesToShow = favorites.favoritesMovies;
  }

  return moviesToShow.map((film, index) => (
    <MoviesCard key={index} {...film} />
  ));
};

export default FavoriteMoviesList;
