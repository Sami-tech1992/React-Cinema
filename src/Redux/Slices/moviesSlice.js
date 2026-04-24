import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  films: [],
  filmsCategory: [],
  status: "loading",
  errors: null,
  searchFilm: {
    film: null,
    error: "loading",
    status: null,
  },
  filteredMovies: [],
  filteredMoviesCategoryes: [],
};

export const fetchMovies = createAsyncThunk("movie/fetchMovies", () => {
  return axios
    .get("https://6953aeb2a319a928023c4192.mockapi.io/movie")
    .then((response) => {
      console.log(`Axios запрос:${response}`);
      return response.data;
    })
    .catch((error) => {
      let errorMessage = "";
      switch (error.status) {
        case 500:
          errorMessage = "Произошла непонятная ошибка на сервере";
          break;
        default:
          break;
      }
      console.error(error);
      throw new Error(errorMessage);
    });
});

const moviesSlice = createSlice({
  name: "movie",
  initialState,
  reducers: {
    searchFilmInState: (state, action) => {
      const { id } = action.payload;
      const searchFilm = state.films.find((film) => film.id === id);
      state.searchFilm.film = searchFilm;
      state.searchFilm.status = "fullfilled";
    },
    filterMovies: (state, action) => {
      if (action.payload === "") {
        state.filteredMovies = [];
      } else {
        const searchTerm = action.payload.toLowerCase();
        state.filteredMovies = state.films.filter((movie) =>
          movie.title.toLowerCase().includes(searchTerm)
        );
      }
    },
    searchCategoryesFilms: (state, action) => {
      if (action.payload === "all") {
        state.filteredMoviesCategoryes = [];
      }
      const searchFilms = state.films.filter((movie) =>
        movie.category.includes(action.payload)
      );
      state.filteredMoviesCategoryes = searchFilms;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.films = action.payload;
        state.filmsCategory = [
          ...new Set(action.payload.flatMap((film) => film.category)),
        ];
        state.status = "fullfilled";
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.status = "loading";
        state.errors = action.error.message;
        console.log(action);
        console.error(action.error.message);
      });
  },
});

export default moviesSlice.reducer;
export const { searchFilmInState, filterMovies, searchCategoryesFilms } =
  moviesSlice.actions;
