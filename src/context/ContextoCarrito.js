import React, { createContext, useMemo, useState } from 'react';

export const CarritoContext = createContext();

export const CarritoComponentContext = (props) => {
  const [productosCarrito, setProductosCarrito] = useState([]);

  const addProducto = ({ item, quantity }) => {
    setProductosCarrito((prev) => {
      const existe = prev.find((p) => p.item.id === item.id);
      if (existe) return prev.map((p) => (p.item.id === item.id ? { ...p, quantity: p.quantity + quantity } : p));
      return [...prev, { item, quantity }];
    });
  };

  const removeProducto = (id) => setProductosCarrito((prev) => prev.filter((p) => p.item.id !== id));
  const clear = () => setProductosCarrito([]);

  const { subtotal, productosQuantity } = useMemo(() => productosCarrito.reduce(
    (acc, p) => ({ subtotal: acc.subtotal + p.item.price * p.quantity, productosQuantity: acc.productosQuantity + p.quantity }),
    { subtotal: 0, productosQuantity: 0 },
  ), [productosCarrito]);

  return (
    <CarritoContext.Provider value={{ addProducto, removeProducto, subtotal, clear, productosCarrito, productosQuantity }}>
      {props.children}
    </CarritoContext.Provider>
  );
};
