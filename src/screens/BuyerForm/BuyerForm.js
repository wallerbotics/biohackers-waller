import React, { useState } from 'react';

const REGLAS = {
  nombre: { re: /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ][a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]*$/, msg: 'EL NOMBRE SOLO PUEDE TENER LETRAS' },
  apellido: { re: /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ][a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]*$/, msg: 'EL APELLIDO SOLO PUEDE TENER LETRAS' },
  email: { re: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, msg: 'INGRESÁ UN CORREO VÁLIDO' },
};

export const BuyerForm = ({ addOrden, totalPrice }) => {
  const [datos, setDatos] = useState({ nombre: '', apellido: '', email: '', confirmacionEmail: '' });
  const [tocado, setTocado] = useState({});

  const error = (campo) => {
    if (campo === 'confirmacionEmail') return datos.confirmacionEmail !== datos.email ? 'LOS DOS CORREOS DEBEN COINCIDIR' : '';
    return REGLAS[campo].re.test(datos[campo].trim()) ? '' : REGLAS[campo].msg;
  };
  const campos = ['nombre', 'apellido', 'email', 'confirmacionEmail'];
  const valido = campos.every((c) => !error(c));

  const enviar = (e) => {
    e.preventDefault();
    setTocado({ nombre: true, apellido: true, email: true, confirmacionEmail: true });
    if (valido) addOrden({ nombre: datos.nombre.trim(), apellido: datos.apellido.trim(), email: datos.email.trim() });
  };

  const input = (campo, label, type = 'text', auto) => (
    <div className="field">
      <label htmlFor={campo}>{label}</label>
      <input id={campo} name={campo} type={type} autoComplete={auto} value={datos[campo]}
        aria-invalid={tocado[campo] && !!error(campo)}
        onChange={(e) => setDatos({ ...datos, [campo]: e.target.value })}
        onBlur={() => setTocado({ ...tocado, [campo]: true })} />
      {tocado[campo] && error(campo) && <span className="err">{error(campo)}</span>}
    </div>
  );

  return (
    <form onSubmit={enviar} noValidate>
      {input('nombre', 'NOMBRE', 'text', 'given-name')}
      {input('apellido', 'APELLIDO', 'text', 'family-name')}
      {input('email', 'EMAIL', 'email', 'email')}
      {input('confirmacionEmail', 'CONFIRMAR EMAIL', 'email', 'off')}
      <div className="form-total">TOTAL: ${totalPrice}</div>
      <button className="btn8 violet" type="submit">CONFIRMAR PAGO</button>
    </form>
  );
};
