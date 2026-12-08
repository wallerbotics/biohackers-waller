import React from 'react';

export const Loading = ({ texto = 'CARGANDO...' }) => (
  <div className="state loading pixel-frame" role="status">
    <h2>{texto}</h2>
    <div className="loader" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div>
  </div>
);

export const OfflineState = ({ code, onRetry }) => (
  <div className="state pixel-frame" role="alert">
    <h2>CONEXIÓN CON EL MAINFRAME PERDIDA</h2>
    <p>
      {code === 'permission-denied'
        ? 'LA BASE DE DATOS RECHAZÓ LA LECTURA (PERMISOS DE FIRESTORE). REINTENTÁ EN UNOS MINUTOS.'
        : 'NO SE PUDIERON DESCARGAR LOS PRODUCTOS. REVISÁ TU CONEXIÓN Y VOLVÉ A INTENTAR.'}
    </p>
    <button className="btn8 cyan" type="button" onClick={onRetry}>REINTENTAR</button>
  </div>
);
