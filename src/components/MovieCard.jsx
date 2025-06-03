// Importation de React et des composants de la bibliothèque React-Bootstrap
import React from "react";
import Card from "react-bootstrap/Card";

// Composant MovieCard qui prend les props : title, description, posterURL, rating
const MovieCard = ({ title, description, posterURL, rating }) => {
  return (
    <Card
      style={{
        width: "18rem",
        margin: "1rem",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
      }}
    >
      {/* Affiche l'image de l'affiche du film */}
      <Card.Img
        variant="top"
        src={posterURL}
        alt={title}
        style={{ height: "400px", objectFit: "cover" }}
      />

      {/* Corps de la carte avec le titre, la description et le classement */}
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{description}</Card.Text>
        <Card.Text>
          <strong>Note :</strong> {rating}/5
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

// Export du composant MovieCard pour qu’il puisse être utilisé ailleurs
export default MovieCard;
