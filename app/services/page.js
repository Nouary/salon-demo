import Link from 'next/link';
import { categories, services, img } from '../../components/data';

export default function Services() {
  return (
    <div className="page">
      <section className="page-head">
        <p className="kicker fade">La carte</p>
        <h1><span className="line"><span>Nos <i>services</i></span></span></h1>
        <div className="rule draw" />
      </section>

      {categories.map((c, i) => (
        <section id={c.id} key={c.id} className={'svc' + (i % 2 ? ' flip' : '')}>
          <div className="curtain"><img src={img(c.photo)} alt={c.name} /></div>
          <div className="reveal">
            <small className="num">0{i + 1}</small>
            <h2>{c.name}</h2>
            <ul className="menu">
              {services.filter(s => s.cat === c.id).map(s => (
                <li key={s.name}>
                  <span>{s.name}<small>{s.min} min</small></span>
                  <b className="dots" />
                  <strong>{s.price} DH</strong>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <p className="note">Tarifs fictifs, à titre d’exemple.</p>
      <div className="center"><Link href="/reservation/" className="btn">Réserver</Link></div>
    </div>
  );
}
