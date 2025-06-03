// src/components/MovieFilter.jsx

import React from "react";

function MovieFilter({
  filterTitle,
  setFilterTitle,
  filterRating,
  setFilterRating,
}) {
  return (
    <div style={{ margin: "20px", textAlign: "center" }}>
      <input
        type="text"
        placeholder="Filtrer par titre..."
        value={filterTitle}
        onChange={(e) => setFilterTitle(e.target.value)}
        style={{ padding: "8px", width: "200px", marginRight: "10px" }}
      />
      <select
        value={filterRating}
        onChange={(e) => setFilterRating(Number(e.target.value))}
        style={{ padding: "8px" }}
      >
        <option value={0}>Note minimale</option>
        <option value={1}>1 étoile</option>
        <option value={2}>2 étoiles</option>
        <option value={3}>3 étoiles</option>
        <option value={4}>4 étoiles</option>
        <option value={5}>5 étoiles</option>
      </select>
    </div>
  );
}

export default MovieFilter;
