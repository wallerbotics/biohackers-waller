import React from 'react';
import { Link } from 'react-router-dom';

export const Item = ({ producto, index = 0 }) => {
  const { id, pictureUrl, title, price, description } = producto;
  return (
    <Link to={`/product/${id}`} className="card pixel-frame reveal" style={{ '--i': index }}>
      <div className="thumb"><img src={pictureUrl} alt={title} loading="lazy" /></div>
      <h3>{title}</h3>
      <div className="price">${price}</div>
      <p>{description}</p>
      <span className="more">VER IMPLANTE</span>
    </Link>
  );
};
