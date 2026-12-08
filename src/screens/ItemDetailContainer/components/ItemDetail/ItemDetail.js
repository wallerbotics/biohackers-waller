import React, { useState, useContext } from 'react';
import { Counter } from './../../../ItemCounter/ItemCounter';
import { CarritoContext } from './../../../../context/ContextoCarrito';
import { BotonCompraFinal } from './../BotonCompraFinal/BotonCompraFinal';

export const ItemDetail = ({ producto }) => {
  const [agregado, setAgregado] = useState(false);
  const { addProducto, productosCarrito, removeProducto } = useContext(CarritoContext);
  const { id, title, description, price, stock = 0, pictureUrl } = producto;

  const enCarrito = (productosCarrito.find((p) => p.item.id === id) || {}).quantity || 0;
  const disponible = Math.max(stock - enCarrito, 0);
  const barras = Math.min(stock, 20);

  const onAdd = (cantidad) => {
    if (cantidad < 1) return;
    addProducto({ item: producto, quantity: cantidad });
    setAgregado(true);
  };

  const cancelar = () => {
    removeProducto(id);
    setAgregado(false);
  };

  return (
    <article className="detail pixel-frame reveal">
      <div className="thumb"><img src={pictureUrl} alt={title} /></div>
      <div>
        <h1>{title}</h1>
        <p className="desc">{description}</p>
        <div className="price">${price}</div>
        {agregado
          ? <BotonCompraFinal clickCancelar={cancelar} />
          : <Counter stock={disponible} initial={1} agregarProductos={onAdd} />}
        <div className="stock">
          {stock} UNIDADES EN STOCK{enCarrito > 0 ? ` · ${enCarrito} EN TU CARRITO` : ''}
          <div className="stock-bar" aria-hidden="true">
            {Array.from({ length: barras }, (_, i) => <i key={i} className={i < Math.round((disponible / Math.max(stock, 1)) * barras) ? 'on' : ''} />)}
          </div>
        </div>
      </div>
    </article>
  );
};
