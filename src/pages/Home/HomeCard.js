import React from "react";
import "./HomeCard.css";

export default function LocalProductCard({ image, category, title, description }) {
  return (
    <div className="card">
      <img src={image} alt={title} className="card-image" />
      <div className="card-content">
        <p className="card-category">{category}</p>
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
      </div>
    </div>
  );
}
