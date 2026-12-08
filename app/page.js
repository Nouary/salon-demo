import Link from 'next/link';
import { categories, img } from '../components/data';

export default function Home() {
  return (
    <>
      <section className="hero">
        <img src={img('hero')} alt="" className="kenburns" />
        <div className="veil" />
        <div className="hero-text">
          <p className="kicker light fade" style={{ animationDelay: '.3s' }}>Salon de beauté · Fès</p>
          <h1>
            <span className="line"><span>L’élégance</span></span>
            <span className="line"><span style={{ animationDelay: '.15s' }}><i>au naturel</i></span></span>
          </h1>
          <div className="rule draw" />
          <Link href="/reservation/" className="btn light fade" style={{ animationDelay: '1s' }}>Prendre rendez-vous</Link>
        </div>
        <span className="scroll">Défiler</span>
      </section>

      <section className="intro">
        <div className="curtain"><img src={img('salon')} alt="Intérieur d’un salon de beauté" /></div>
        <div className="reveal">
          <p className="kicker">La maison</p>
          <h2>Un lieu pensé <i>pour vous</i></h2>
          <p>Lumière douce, gestes précis et produits choisis avec soin. Chaque visite est un moment rien qu’à vous.</p>
          <Link href="/services/" className="link">Découvrir la carte</Link>
        </div>
      </section>

      <section className="cats">
        <p className="kicker reveal">Nos savoir-faire</p>
        <h2 className="reveal">Cinq univers</h2>
        <div className="cat-list">
          {categories.map((c, i) => (
            <Link href={'/services/#' + c.id} className="cat reveal" key={c.id} style={{ transitionDelay: i * 0.06 + 's' }}>
              <div className="cat-img"><img src={img(c.photo)} alt={c.name} /></div>
              <div className="cat-txt"><small>0{i + 1}</small><h3>{c.name}</h3><p>{c.text}</p></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="quote reveal">
        <span className="mark">“</span>
        <p>La beauté commence au moment où vous décidez d’être vous-même.</p>
        <small>Notre philosophie</small>
      </section>

      <section className="reviews reveal">
        <p className="kicker">Avis clientes</p>
        <h2>Vos avis <i>Google</i></h2>
        <p className="placeholder">Ici s’afficheront les vrais avis Google du salon, avec la note et un lien vers la fiche.</p>
      </section>

      <section className="cta">
        <img src={img('rituel')} alt="" />
        <div className="veil" />
        <div className="reveal">
          <h2>Offrez-vous <i>une pause</i></h2>
          <Link href="/reservation/" className="btn light">Composer mon rendez-vous</Link>
        </div>
      </section>
    </>
  );
}
