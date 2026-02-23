// App.js
import React from 'react';
import './App.css';
import { MainContent, Card } from './Components/Components'; // Importação múltipla

function App() {
  return (
    <div className="App">
      {/* Passando props simples para o MainContent */}
      <MainContent 
        title="Bem-vindo ao Projeto" 
        subtitle="Explorando o poder das Props e Children" 
      />

      <section className="container">
        {/* Card 1: Passando texto simples como children */}
        <Card header="Notícia Urgente">
          <p>Este é um conteúdo passado via props.children!</p>
        </Card>

        {/* Card 2: Passando elementos complexos como children */}
        <Card header="Lista de Tarefas">
          <ul>
            <li>Aprender Import/Export</li>
            <li>Dominar Props</li>
            <li>Praticar Children</li>
          </ul>
          <button onClick={() => alert('Feito!')}>Concluir</button>
        </Card>
      </section>
    </div>
  );
}

export default App;