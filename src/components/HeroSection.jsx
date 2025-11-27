import React from "react";
import '../styles/HeroSection.css';

export default function HeroSection() {
    return (
        <section className="hero-section">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="bg-video"
      >
        <source src="/videos/34.mp4" type="video/mp4" />
        Seu navegador não suporta vídeo em HTML5.
      </video>

      <div className="overlay"></div>

      <div className="conteudo">
        <h1>Planejando Sonhos e Construindo Realizações</h1>
      </div>
    </section>
    )
}
