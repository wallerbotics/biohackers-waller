import React, { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ItemDetail } from './components/ItemDetail/ItemDetail';
import { database } from './../../firebase/Firebase';
import { Loading, OfflineState } from '../../components/States/States';
import { NotFoundComponent } from '../../components/NotFoundComponent/NotFoundComponent';

export const ItemDetailContainer = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState(null);

  const cargar = useCallback(() => {
    setItem(null);
    setError(null);
    database.collection('productos').doc(id).get()
      .then((doc) => (doc.exists ? setItem({ id: doc.id, ...doc.data() }) : setError('not-found')))
      .catch((e) => setError(e && e.code ? e.code : 'unknown'));
  }, [id]);

  useEffect(() => { cargar(); }, [cargar]);

  if (error === 'not-found') return <NotFoundComponent titulo="IMPLANTE NO ENCONTRADO" />;
  return (
    <section>
      <Link to="/" className="back">◀ VOLVER AL CATÁLOGO</Link>
      {error ? <OfflineState code={error} onRetry={cargar} /> : item === null ? <Loading /> : <ItemDetail producto={item} />}
    </section>
  );
};
