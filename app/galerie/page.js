'use client';
import { useState, useEffect } from 'react';
import { img } from '../../components/data';

const photos = [
  ['salon2', 'Le salon'], ['coiffure', 'Coloration'], ['ongles2', 'Nail art'], ['soins', 'Soin du visage'],
  ['pinceaux', 'Maquillage'], ['hero', 'Brushing'], ['ongles', 'Manucure'], ['hammam', 'Hammam'], ['salon', 'Espace coiffure'],
];

export default function Galerie() {
  const [open, setOpen] = useState(null);
  const go = d => setOpen((open + d + photos.length) % photos.length);

  useEffect(() => {
    const k = e => {
      if (open === null) return;
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  });

  return (
    <div className="page">
      <section className="page-head">
        <p className="kicker fade">Inspirations</p>
        <h1><span className="line"><span>La <i>galerie</i></span></span></h1>
        <div className="rule draw" />
      </section>

      <div className="masonry">
        {photos.map(([p, t], i) => (
          <button key={p} className="tile fade" style={{ animationDelay: i * 0.08 + 's' }} onClick={() => setOpen(i)}>
            <img src={img(p)} alt={t} />
            <span>{t}</span>
          </button>
        ))}
      </div>

      {open !== null && (
        <div className="lightbox" onClick={() => setOpen(null)}>
          <img key={open} src={img(photos[open][0])} alt={photos[open][1]} />
          <p>{photos[open][1]} · {open + 1}/{photos.length}</p>
          <button className="lb-prev" aria-label="Précédente" onClick={e => { e.stopPropagation(); go(-1); }}>‹</button>
          <button className="lb-next" aria-label="Suivante" onClick={e => { e.stopPropagation(); go(1); }}>›</button>
        </div>
      )}
    </div>
  );
}
