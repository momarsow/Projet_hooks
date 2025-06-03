// src/components/AddMovie.jsx

import React, { useState } from "react";

function AddMovie({ addMovie }) {
  // États locaux pour le formulaire
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [rating, setRating] = useState(0);

  // Gestion du submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !description || !posterURL || rating <= 0) {
      alert("Veuillez remplir tous les champs correctement !");
      return;
    }

    // Création du nouveau film
    const newMovie = {
      id: Date.now(),
      title,
      description,
      posterURL,
      rating,
    };

    addMovie(newMovie);

    // Réinitialiser le formulaire
    setTitle("");
    setDescription("");
    setPosterURL("");
    setRating(0);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ margin: "20px", textAlign: "center" }}
    >
      <input
        type="text"
        placeholder="Titre"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ margin: "5px", padding: "8px", width: "200px" }}
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{ margin: "5px", padding: "8px", width: "200px" }}
      />
      <input
        type="text"
        placeholder="URL de l'affiche"
        value={posterURL}
        onChange={(e) => setPosterURL(e.target.value)}
        style={{ margin: "5px", padding: "8px", width: "200px" }}
      />
      <input
        type="number"
        placeholder="Note (1-5)"
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
        min="1"
        max="5"
        style={{ margin: "5px", padding: "8px", width: "80px" }}
      />
      <button
        type="submit"
        style={{ margin: "5px", padding: "8px 16px", cursor: "pointer" }}
      >
        Ajouter Film
      </button>
    </form>
  );
}

export default AddMovie;
