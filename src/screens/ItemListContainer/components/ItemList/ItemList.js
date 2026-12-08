import React from 'react';
import { Item } from '../Item/Item';

export const ItemList = ({ productos }) => (
  <div className="grid">
    {productos.map((p, i) => <Item key={p.id} producto={p} index={i} />)}
  </div>
);
