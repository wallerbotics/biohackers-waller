import React, { useState, useContext, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { CarritoContext } from './../context/ContextoCarrito';
import { database, docIdFieldPath } from './../firebase/Firebase';
import { BuyerForm } from './../screens/BuyerForm/BuyerForm';
import Waiting from './../img/waiting.gif';

const ordensCollection = database.collection('ordens');
const productosCollection = database.collection('productos');

export const Order = ({ totalPrice }) => {
  const { productosCarrito, clear } = useContext(CarritoContext);
  const [open, setOpen] = useState(false);
  const [estado, setEstado] = useState('form'); // form | enviando | ok | sinStock | error
  const [sinStock, setSinStock] = useState([]);
  const [ordenId, setOrdenId] = useState('');

  const cerrar = () => {
    if (estado === 'ok') clear();
    setOpen(false);
    setEstado('form');
    setSinStock([]);
    setOrdenId('');
  };

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape' && estado !== 'enviando') cerrar(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  const comprar = async (comprador) => {
    setEstado('enviando');
    try {
      const ids = productosCarrito.map((p) => p.item.id);
      const snap = await productosCollection.where(docIdFieldPath, 'in', ids).get();
      const batch = database.batch();
      const faltantes = [];
      snap.docs.forEach((doc) => {
        const pedido = productosCarrito.find((p) => p.item.id === doc.id);
        const { stock = 0, title } = doc.data();
        if (stock >= pedido.quantity) batch.update(doc.ref, { stock: stock - pedido.quantity });
        else faltantes.push({ id: doc.id, title, cantidad: pedido.quantity, stock });
      });
      if (faltantes.length) { setSinStock(faltantes); setEstado('sinStock'); return; }
      await batch.commit();
      const ref = await ordensCollection.add({
        comprador,
        items: productosCarrito.map(({ item, quantity }) => ({ id: item.id, title: item.title, price: item.price, quantity })),
        date: new Date(),
        total: totalPrice,
      });
      setOrdenId(ref.id);
      setEstado('ok');
    } catch (e) {
      setEstado('error');
    }
  };

  return (
    <>
      <div className="cart-total">
        <span className="sum">TOTAL: ${totalPrice}</span>
        <div>
          <button type="button" className="btn8 red" onClick={clear}>VACIAR CARRITO</button>
          <button type="button" className="btn8 green" onClick={() => setOpen(true)}>GENERAR ORDEN</button>
        </div>
      </div>

      {open && createPortal(
        <div className="modal-bg" onClick={(e) => { if (e.target === e.currentTarget && estado !== 'enviando') cerrar(); }}>
          <div className="modal pixel-frame" role="dialog" aria-modal="true" aria-labelledby="orden-titulo">
            <div className="modal-head">
              <h2 id="orden-titulo">
                {estado === 'ok' ? '¡COMPRA REALIZADA CON ÉXITO!' : estado === 'sinStock' ? 'NO FUE POSIBLE COMPRAR' : estado === 'error' ? 'ERROR DE CONEXIÓN' : 'DATOS DEL COMPRADOR'}
              </h2>
              {estado !== 'enviando' && <button type="button" className="btn8 red sm" aria-label="Cerrar" onClick={cerrar}>✕</button>}
            </div>

            {estado === 'form' && <BuyerForm addOrden={comprar} totalPrice={totalPrice} />}
            {estado === 'enviando' && <div className="state loading" style={{ clipPath: 'none', boxShadow: 'none', background: 'none' }}><h2>TRANSMITIENDO ORDEN...</h2><div className="loader" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div></div>}
            {estado === 'ok' && (
              <div className="success">
                <img src={Waiting} alt="" />
                <p style={{ color: 'var(--green)', lineHeight: 1.6 }}>AGUARDÁ LA LLEGADA DEL DRONE CON TU PRODUCTO</p>
                <p className="id">ID DE COMPRA: {ordenId}</p>
              </div>
            )}
            {estado === 'sinStock' && (
              <ul style={{ color: 'var(--ink)', lineHeight: 1.8 }}>
                {sinStock.map((p) => <li key={p.id}>{p.title}: PEDISTE {p.cantidad}, QUEDAN {p.stock}.</li>)}
              </ul>
            )}
            {estado === 'error' && <p style={{ color: 'var(--muted)', lineHeight: 1.6 }}>NO SE PUDO REGISTRAR LA ORDEN EN LA BASE DE DATOS. VOLVÉ A INTENTAR MÁS TARDE.</p>}
          </div>
        </div>,
        document.body,
      )}
    </>
  );
};
