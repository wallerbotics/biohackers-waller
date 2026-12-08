import React from 'react';
import { HashRouter } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import { CarritoWidget } from './components/CarritoWidget/CarritoWidget';
import { CarritoComponentContext } from './context/ContextoCarrito';
import { Router } from './Router/Router';

const App = () => (
  <div className="App">
    <CarritoComponentContext>
      <HashRouter>
        <Navbar />
        <main>
          <Router />
        </main>
        <CarritoWidget />
        <footer className="foot">
          BIOHACKERS © 2045 · PROYECTO 2021 RENOVADO ·{' '}
          <a href="https://github.com/wallerbotics/biohackers-waller" target="_blank" rel="noreferrer">CÓDIGO EN GITHUB</a>
        </footer>
      </HashRouter>
    </CarritoComponentContext>
  </div>
);

export default App;
