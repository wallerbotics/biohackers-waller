import React, { useContext, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import ChicaVR from './../../img/chicavr.gif';
import { CarritoContext } from '../../context/ContextoCarrito';

const CATEGORIAS = [
  { slug: 'tangibles', label: 'TANGIBLES' },
  { slug: 'intangibles', label: 'INTANGIBLES' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const { productosQuantity } = useContext(CarritoContext);
  const location = useLocation();
  const navRef = useRef(null);

  useEffect(() => { setOpen(false); setDrop(false); }, [location]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); setDrop(false); } };
    const onClick = (e) => { if (navRef.current && !navRef.current.contains(e.target)) { setOpen(false); setDrop(false); } };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick); };
  }, []);

  return (
    <header className={`nav${open ? ' open' : ''}`} ref={navRef}>
      <div className="nav-inner">
        <Link to="/" className="brand" aria-label="Biohackers, ir al inicio">
          <img src={ChicaVR} alt="" />
          <div className="brand-text">
            <h1 className="glitch" data-text="BIOHACKERS">BIOHACKERS</h1>
            <p className="tagline">E-COMMERCE TRANSHUMANISTA</p>
          </div>
        </Link>

        <button className="burger" type="button" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <i /><i /><i />
        </button>

        <ul className="menu" id="menu">
          <li><NavLink exact to="/" activeClassName="active">HOME</NavLink></li>
          <li className={`dropdown${drop ? ' open' : ''}`}>
            <button className="link" type="button" aria-expanded={drop} onClick={() => setDrop(!drop)}>PRODUCTOS ▾</button>
            <div className="dropdown-panel pixel-frame">
              {CATEGORIAS.map((c) => (
                <NavLink key={c.slug} to={`/category/${c.slug}`} activeClassName="active">{c.label}</NavLink>
              ))}
            </div>
          </li>
          <li>
            <NavLink to="/carrito" activeClassName="active">
              CARRITO{productosQuantity > 0 && <span className="cart-count">{productosQuantity}</span>}
            </NavLink>
          </li>
        </ul>
      </div>
    </header>
  );
}
