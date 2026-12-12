import React, { useEffect, useState } from 'react';

// React version of the original homepage text-scramble. Render text, never HTML.
export default function Scramble({ text }) {
  const [display, setDisplay] = useState(text);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const symbols = '.-';
    let first, frame;
    function update(time) {
      first ??= time;
      const done = Math.min(text.length, Math.floor((time - first) / 18));
      setDisplay(text.split('').map((letter, index) => index < done || letter === ' ' ? letter : symbols[Math.floor(Math.random() * symbols.length)]).join(''));
      if (done < text.length) frame = requestAnimationFrame(update);
    }
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [text]);
  return <><span className="sr-only">{text}</span><span aria-hidden="true">{display}</span></>;
}
