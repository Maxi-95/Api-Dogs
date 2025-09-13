import React from "react";
import "./Card.css"; // O tu archivo de estilos

const Card = ({ dog }) => {
  return (
    <div className="card-container">
      <h3>{dog.name}</h3>
      <p>Temperamento: {dog.temperament}</p>
      <p>Esperanza de vida: {dog.life_span}</p>
      {/* Puedes agregar más información aquí, como la imagen si la tienes */}
    </div>
  );
};

export default Card;
