import React from 'react';
import { useHistory } from 'react-router-dom';

export const BotonCompraFinal = ({ clickCancelar }) => {
  const history = useHistory();
  return (
    <div style={{ marginTop: 18 }}>
      <button type="button" className="btn8 red" onClick={clickCancelar}>QUITAR DEL CARRITO</button>
      <button type="button" className="btn8 green" onClick={() => history.push('/carrito')}>FINALIZAR COMPRA</button>
    </div>
  );
};
