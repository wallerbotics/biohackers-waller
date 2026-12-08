import React, { useEffect, useState } from 'react';

export const Counter = ({ stock, initial = 1, agregarProductos }) => {
  const [count, setCount] = useState(Math.min(initial, stock));
  useEffect(() => { setCount((c) => Math.min(Math.max(c, stock > 0 ? 1 : 0), stock)); }, [stock]);

  return (
    <>
      <div className="counter">
        <button type="button" className="btn8 cyan" aria-label="Restar uno" onClick={() => setCount(Math.max(count - 1, 1))} disabled={count <= 1}>−</button>
        <span className="qty" aria-live="polite">{count}</span>
        <button type="button" className="btn8 cyan" aria-label="Sumar uno" onClick={() => setCount(Math.min(count + 1, stock))} disabled={count >= stock}>+</button>
      </div>
      <button type="button" className="btn8" onClick={() => agregarProductos(count)} disabled={stock === 0 || count === 0}>
        {stock === 0 ? 'SIN STOCK' : 'AGREGAR AL CARRITO'}
      </button>
    </>
  );
};
