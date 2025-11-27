import React from 'react';
import './Footer.css'; // vamos criar esse css já já

export default function Footer() {
  function logoinFooter() {
    window.location.href = 'https://www.grupoexitus.com';
  }

  function instaFooter() {
    window.location.href = 'https://www.instagram.com/exitus_empreendimentos/';
  }

  function wttFooter() {
    window.location.href = 'https://wa.me/5511996564678';
  }

  return (
    <footer>
      <section className="menuFooter">
        <img src="/img/exi.svg" alt="logo" onClick={logoinFooter} className="iconFooter" />
        <img src="/img/insta.svg" alt="instagram" onClick={instaFooter} className="iconFooter" />
        <img src="/img/wtts.svg" alt="whatsapp" onClick={wttFooter} className="iconFooter" />
      </section>
    </footer>
  );
}