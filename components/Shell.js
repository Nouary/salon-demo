'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const links = [['/', 'Accueil'], ['/services/', 'Services'], ['/galerie/', 'Galerie'], ['/reservation/', 'Réserver']];

export default function Shell({ children }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    setOpen(false);
    const io = new IntersectionObserver(
      es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.12 }
    );
    const watch = () => document.querySelectorAll('.reveal:not(.in), .curtain:not(.in)').forEach(el => io.observe(el));
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });
    const onScroll = () => setSolid(scrollY > 40);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); mo.disconnect(); removeEventListener('scroll', onScroll); };
  }, [path]);

  const home = path === '/';
  return (
    <>
      <div className="demo">Démo · salon fictif · aucune réservation réelle</div>
      <header className={(solid || !home ? 'solid ' : '') + (open ? 'open' : '')}>
        <Link href="/" className="logo">Éclat <i>de</i> Rose</Link>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </header>

      <nav className={'overlay' + (open ? ' show' : '')} aria-hidden={!open}>
        {links.map(([h, t], i) => (
          <Link key={h} href={h} style={{ transitionDelay: open ? 0.1 + i * 0.07 + 's' : '0s' }}
            className={path === h ? 'on' : ''}>
            <small>0{i + 1}</small>{t}
          </Link>
        ))}
        <p>Fès · Mardi au dimanche, 10h – 20h</p>
      </nav>

      <main key={path}>{children}</main>

      <footer>
        <p className="logo big">Éclat <i>de</i> Rose</p>
        <div className="rule" />
        <p>Site de démonstration · Fès</p>
        <p className="credit">Photos : Unsplash</p>
      </footer>
    </>
  );
}
