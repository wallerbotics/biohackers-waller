import React, { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import CamBot1 from './../../img/camrobot1.gif';
import CamBot2 from './../../img/camrobot2.gif';
import { ItemList } from './components/ItemList/ItemList';
import { database } from './../../firebase/Firebase';
import { useTypewriter } from '../../hooks/useTypewriter';
import { Loading, OfflineState } from '../../components/States/States';

const BIENVENIDA = 'BIENVENIDOS A LA PRIMERA TIENDA DE PRODUCTOS BIOTECNOLÓGICOS DE ARGENTINA 2045';

export const ItemListContainer = () => {
  const { category } = useParams();
  const [productos, setProductos] = useState(null);
  const [error, setError] = useState(null);
  const texto = useTypewriter(BIENVENIDA);

  const cargar = useCallback(() => {
    setProductos(null);
    setError(null);
    const col = database.collection('productos');
    const query = category ? col.where('category', '==', category) : col;
    query.get()
      .then((res) => setProductos(res.docs.map((doc) => ({ id: doc.id, ...doc.data() }))))
      .catch((e) => setError(e && e.code ? e.code : 'unknown'));
  }, [category]);

  useEffect(() => { cargar(); }, [cargar]);

  return (
    <section>
      <div className="welcome">
        <img src={CamBot1} alt="" />
        <div className="welcome-text pixel-frame">
          <h2 aria-label={BIENVENIDA}>{texto}<span className="cursor" aria-hidden="true" /></h2>
        </div>
        <img src={CamBot2} alt="" />
      </div>

      <nav className="filters" aria-label="Categorías">
        <Link to="/" className={`chip8${!category ? ' on' : ''}`}>TODO</Link>
        <Link to="/category/tangibles" className={`chip8${category === 'tangibles' ? ' on' : ''}`}>TANGIBLES</Link>
        <Link to="/category/intangibles" className={`chip8${category === 'intangibles' ? ' on' : ''}`}>INTANGIBLES</Link>
      </nav>

      {error ? <OfflineState code={error} onRetry={cargar} />
        : productos === null ? <Loading />
          : productos.length === 0 ? (
            <div className="state pixel-frame"><h2>SIN PRODUCTOS EN ESTA CATEGORÍA</h2><p>EL LABORATORIO ESTÁ FABRICANDO NUEVOS IMPLANTES.</p></div>
          ) : <ItemList productos={productos} />}
    </section>
  );
};
