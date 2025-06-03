// src/App.jsx

import React, { useState } from "react";
import { moviesData } from "./moviesData";
import MovieList from "./components/MovieList";
import MovieFilter from "./components/MovieFilter";
import AddMovie from "./components/AddMovie";
import "./App.css";

function App() {
  // États principaux
  const [movies, setMovies] = useState(moviesData);
  const [filterTitle, setFilterTitle] = useState("");
  const [filterRating, setFilterRating] = useState(0);

  // Ajouter un film
  const addMovie = (movie) => {
    setMovies([...movies, movie]);
  };

  // Filtrer les films
  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
      movie.rating >= filterRating
  );

  return (
    <div className="App">
      <h1>Ma Movie App 🎬</h1>

      {/* Filtre */}
      <MovieFilter
        filterTitle={filterTitle}
        setFilterTitle={setFilterTitle}
        filterRating={filterRating}
        setFilterRating={setFilterRating}
      />

      {/* Ajouter un film */}
      <AddMovie addMovie={addMovie} />

      {/* Liste des films */}
      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
