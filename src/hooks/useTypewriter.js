import { useEffect, useState } from 'react';

const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Escribe el texto letra por letra, como una terminal. */
export const useTypewriter = (text, speed = 32) => {
  const [out, setOut] = useState(reduce ? text : '');
  useEffect(() => {
    if (reduce) { setOut(text); return undefined; }
    setOut('');
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return out;
};
