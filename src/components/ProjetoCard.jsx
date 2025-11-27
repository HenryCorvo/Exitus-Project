import React from 'react';
import './ProjetoCard.css'; // vamos criar o css depois

export default function ProjetoCard({ link, imagem, titulo }) {
  return (
    <div className="projeto-card">
      <a href={link}>
        <img src={imagem} alt={`Logo ${titulo}`} className="projeto-img" />
        <h1>{titulo}</h1>
      </a>
    </div>
  );
}