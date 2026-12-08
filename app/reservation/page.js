'use client';
import { useState } from 'react';
import { categories, services } from '../../components/data';

const days = ['Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const times = ['10:00', '11:30', '14:00', '15:30', '17:00', '18:30'];

export default function Reservation() {
  const [picked, setPicked] = useState([]);
  const [day, setDay] = useState('');
  const [time, setTime] = useState('');
  const [sent, setSent] = useState(false);

  const chosen = services.filter(s => picked.includes(s.name));
  const total = chosen.reduce((t, s) => t + s.price, 0);
  const min = chosen.reduce((t, s) => t + s.min, 0);
  const reset = f => (...a) => { setSent(false); f(...a); };
  const toggle = reset(n => setPicked(p => p.includes(n) ? p.filter(x => x !== n) : [...p, n]));

  return (
    <div className="page">
      <section className="page-head">
        <p className="kicker fade">Sur mesure</p>
        <h1><span className="line"><span>Votre <i>rendez-vous</i></span></span></h1>
        <div className="rule draw" />
      </section>

      <section className="book">
        <h3><small>01</small> Choisissez vos soins</h3>
        {categories.map(c => (
          <div key={c.id} className="group">
            <p>{c.name}</p>
            <div className="chips">
              {services.filter(s => s.cat === c.id).map(s => (
                <button key={s.name} aria-pressed={picked.includes(s.name)} onClick={() => toggle(s.name)}>
                  {s.name} <small>{s.price} DH</small>
                </button>
              ))}
            </div>
          </div>
        ))}

        <h3><small>02</small> Le jour</h3>
        <div className="chips">
          {days.map(d => <button key={d} aria-pressed={day === d} onClick={reset(() => setDay(d))}>{d}</button>)}
        </div>

        <h3><small>03</small> L’heure</h3>
        <div className="chips">
          {times.map(t => <button key={t} aria-pressed={time === t} onClick={reset(() => setTime(t))}>{t}</button>)}
        </div>

        <div className="ticket">
          <small className="kicker">Récapitulatif</small>
          <p className="total" key={total}>{total} DH</p>
          <p>{chosen.length} soin(s) · {Math.floor(min / 60)}h{String(min % 60).padStart(2, '0')}</p>
          <button className="btn" disabled={!chosen.length || !day || !time} onClick={() => setSent(true)}>
            Confirmer sur WhatsApp
          </button>
        </div>

        {sent && (
          <div className="bubble">
            Bonjour, je souhaite réserver {day} à {time} : {chosen.map(s => s.name).join(', ')}. Total : {total} DH.
            <small>Démo : aucun message n’est envoyé.</small>
          </div>
        )}
      </section>
    </div>
  );
}
