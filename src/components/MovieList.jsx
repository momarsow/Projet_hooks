// src/components/MovieList.jsx

import React from "react";
import MovieCard from "./MovieCard";

function MovieList({ movies }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      {movies.length === 0 ? (
        <p>Aucun film trouvé.</p>
      ) : (
        movies.map((movie) => <MovieCard key={movie.id} {...movie} />)
      )}
    </div>
  );
}

export default MovieList;
