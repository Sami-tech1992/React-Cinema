import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import { Header } from "./components/Layout/Header";
import { Footer } from "./components/Layout/Footer";
import { Movie } from "./Pages/Movie";
import { Favorites } from "./Pages/Favorites";
import { Home } from "./Pages/Home";
import { Error } from "./Pages/Error";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchMovies } from "./Redux/Slices/moviesSlice";

function AppMain() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchMovies());
  }, []);

  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/movie/:id" element={<Movie />} />
          <Route path="*" element={<Error />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default AppMain;
