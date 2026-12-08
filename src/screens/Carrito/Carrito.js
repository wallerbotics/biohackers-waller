import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Order } from './../../order/Order';
import { CarritoContext } from './../../context/ContextoCarrito';
import RobotOnMars from './../../img/robotonmars.gif';

const TablaDeProductos = () => {
  const { productosCarrito, removeProducto } = useContext(CarritoContext);
  return (
    <table className="cart-table">
      <thead><tr><th>PRODUCTO</th><th>PRECIO</th><th>CANTIDAD</th><th>SUBTOTAL</th><th><span className="sr-only">QUITAR</span></th></tr></thead>
      <tbody>
        {productosCarrito.map(({ item, quantity }) => (
          <tr key={item.id} className="reveal">
            <td className="t" data-label="PRODUCTO">{item.title}</td>
            <td data-label="PRECIO">${item.price}</td>
            <td data-label="CANTIDAD">{quantity}</td>
            <td className="sub" data-label="SUBTOTAL">${quantity * item.price}</td>
            <td data-label=""><button type="button" className="btn8 red sm" aria-label={`Quitar ${item.title}`} onClick={() => removeProducto(item.id)}>✕</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export const Carrito = () => {
  const { productosCarrito, subtotal } = useContext(CarritoContext);
  return (
    <section className="cart pixel-frame">
      <h1>TU CARRITO</h1>
      {productosCarrito.length === 0 ? (
        <div className="empty">
          <p style={{ color: 'var(--green)' }}>NO HAY PRODUCTOS EN EL CARRITO :(</p>
          <img src={RobotOnMars} alt="" />
          <Link to="/" className="btn8">VOLVER AL CATÁLOGO</Link>
        </div>
      ) : (
        <>
          <TablaDeProductos />
          <Order totalPrice={subtotal} />
        </>
      )}
    </section>
  );
};
