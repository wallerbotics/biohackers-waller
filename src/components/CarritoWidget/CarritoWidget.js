import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Drone from './../../img/drone.gif';
import { CarritoContext } from '../../context/ContextoCarrito';

export const CarritoWidget = () => {
  const { productosQuantity } = useContext(CarritoContext);
  const { pathname } = useLocation();
  if (productosQuantity === 0 || pathname === '/carrito') return null;
  return (
    <Link to="/carrito" className="drone-widget" aria-label={`Ir al carrito, ${productosQuantity} productos`}>
      <img src={Drone} alt="" />
      <span>TU COMPRA ({productosQuantity})</span>
    </Link>
  );
};
