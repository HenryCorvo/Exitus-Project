import React from 'react';
import './Header.css';


export default function Header() {
  return (
    <header>
      <a href="/" className="nameInHeader">
        <img src="/img/nameHeader.svg" alt="logoExitusHeader" />
      </a>
    </header>
  );
}