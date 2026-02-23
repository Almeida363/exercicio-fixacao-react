// Components.js
import React from 'react';

// Exemplo de componente que utiliza props simples
export function MainContent({ title, subtitle }) {
  return (
    <main className="main-content">
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </main>
  );
}

// Exemplo de componente que utiliza props.children
export function Card({ header, children }) {
  return (
    <div className="card">
      <div className="card-header">
        <h3>{header}</h3>
      </div>
      <div className="card-body">
        {children} {/* Aqui será renderizado o conteúdo aninhado */}
      </div>
    </div>
  );
}