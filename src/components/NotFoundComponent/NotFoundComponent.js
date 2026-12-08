import React from 'react';
import { Link } from 'react-router-dom';
import RobotOnMars from './../../img/robotonmars.gif';

export const NotFoundComponent = ({ titulo = 'ERROR 404 - PAGE NOT FOUND', alt = 'Robot perdido en Marte', etiquetaBoton = 'VOLVER AL INICIO' }) => (
  <section className="notfound pixel-frame">
    <h1 className="glitch" data-text={titulo}>{titulo}</h1>
    <img src={RobotOnMars} alt={alt} title={alt} />
    <Link to="/" className="btn8">{etiquetaBoton}</Link>
  </section>
);
