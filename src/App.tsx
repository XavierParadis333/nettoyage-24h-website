import {
  Phone,
  Clock,
  ShieldCheck,
  Leaf,
  Star,
  Home,
  Wind,
  Layers,
  ArrowRight,
  MapPin,
  Mail,
  ChevronDown,
} from 'lucide-react'

// ── Verified Unsplash image IDs ──────────────────────────────────────────────
// Hero    : homme qui mope le plancher d'une entrée (entretien ménager)
// Service1: aspirateur sur tapis (grand ménage résidentiel)
// Service2: travailleur suspendu nettoyant vitrages en hauteur (extérieur)
// Service3: aspirateur sur canapé / intérieur (spécialités intérieures)
// About   : homme nettoyant un bâtiment blanc extérieur (équipe)
// CTA     : salon propre et lumineux (résultat final)
const BASE = 'ixlib=rb-4.1.0&auto=format&fit=crop&q=85'
const IMG = {
  hero:     `https://images.unsplash.com/photo-1581578949510-fa7315c4c350?${BASE}&w=1800`,
  service1: `https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?${BASE}&w=900`,
  service2: `https://images.unsplash.com/photo-1761689502577-0013be84f1bf?${BASE}&w=900`,
  service3: `https://images.unsplash.com/photo-1686178827149-6d55c72d81df?${BASE}&w=900`,
  about:    `https://images.unsplash.com/photo-1421940943431-d392fcc1079f?${BASE}&w=900`,
  cta:      `https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?${BASE}&w=1800`,
}

const PHONE = '514-444-8884'
const PHONE_HREF = 'tel:5144448884'

// ── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  return (
    <header className="navbar">
      <a href="#" className="nav-logo">
        Nettoyage<span> 24h</span>
      </a>

      <nav>
        <ul className="nav-links">
          <li><a href="#">Services</a></li>
          <li><a href="#">À propos</a></li>
          <li><a href="#">Zones desservies</a></li>
          <li><a href="#">Nous contacter</a></li>
        </ul>
      </nav>

      <a href={PHONE_HREF} className="btn-primary" style={{ fontSize: '13px', padding: '10px 24px' }}>
        <Phone size={14} />
        {PHONE}
      </a>
    </header>
  )
}

// ── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="hero">
      <img
        src={IMG.hero}
        alt="Professionnel de nettoyage en action"
        className="hero-bg"
      />
      <div className="hero-overlay" />

      {/* Vertical phone strip */}
      <div className="hero-phone-strip">
        <a href={PHONE_HREF}>{PHONE} — Disponible 24/7</a>
      </div>

      <div className="hero-content">
        <p className="hero-label">Grand Montréal · Rive-Sud · Rive-Nord</p>

        <h1 className="hero-title">
          L'excellence du<br />
          <em>propre</em>, livrée<br />
          à votre porte.
        </h1>

        <p className="hero-sub">
          Votre référence en entretien ménager et grand ménage depuis plus de 20 ans.
          Services résidentiels et extérieurs — sur rendez-vous, 7 jours sur 7.
        </p>

        <div className="hero-actions">
          <a href={PHONE_HREF} className="btn-primary">
            <Phone size={15} />
            Appelez-nous
          </a>
          <a href="#" className="btn-outline">
            Nos services
            <ChevronDown size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}

// ── Trust Band ───────────────────────────────────────────────────────────────
function TrustBand() {
  const items = [
    { icon: <Star size={18} />, strong: '+20 ans d\'expérience', span: 'Au Québec' },
    { icon: <Clock size={18} />, strong: 'Disponible 24/7', span: 'Sur rendez-vous' },
    { icon: <ShieldCheck size={18} />, strong: 'Garantie satisfaction', span: 'Résultat assuré' },
    { icon: <Leaf size={18} />, strong: 'Produits écoresponsables', span: 'Certifiés verts' },
    { icon: <MapPin size={18} />, strong: 'Grand Montréal', span: 'Rive-Sud & Rive-Nord' },
  ]

  return (
    <div className="trust-band">
      {items.map((item, i) => (
        <>
          <div key={i} className="trust-item">
            <span className="trust-item-icon">{item.icon}</span>
            <div className="trust-item-text">
              <strong>{item.strong}</strong>
              <span>{item.span}</span>
            </div>
          </div>
          {i < items.length - 1 && <div key={`div-${i}`} className="trust-divider" />}
        </>
      ))}
    </div>
  )
}

// ── Services ─────────────────────────────────────────────────────────────────
function Services() {
  const cards = [
    {
      num: '01',
      icon: <Home size={20} />,
      img: IMG.service1,
      title: 'Résidentiel & Grand Ménage',
      desc: 'Entretien régulier, ménage du printemps et nettoyage après rénovation. Chaque recoin traité avec rigueur et souci du détail pour un intérieur impeccable.',
    },
    {
      num: '02',
      icon: <Wind size={20} />,
      img: IMG.service2,
      title: 'Services Extérieurs',
      desc: 'Lavage de vitres, nettoyage haute pression (murs, balcons, allées) et nettoyage de gouttières. Redonnez de l\'éclat à l\'enveloppe de votre propriété.',
    },
    {
      num: '03',
      icon: <Layers size={20} />,
      img: IMG.service3,
      title: 'Spécialités Intérieures',
      desc: 'Nettoyage de tapis, conduits de ventilation et restauration de planchers de céramique avec joints blanchis. Des techniques professionnelles, des résultats visibles.',
    },
  ]

  return (
    <section className="services-section">
      <div style={{ maxWidth: 720 }}>
        <p className="section-label">Ce que nous faisons</p>
        <h2 className="section-title-dark">
          Des services taillés<br />
          pour <em>chaque besoin</em>.
        </h2>
        <p style={{
          fontSize: 15,
          fontWeight: 300,
          lineHeight: 1.8,
          color: 'var(--color-slate)',
          marginTop: 20,
        }}>
          Équipés de matériel professionnel et de produits certifiés écoresponsables,
          nos équipes interviennent avec méthode et discrétion.
        </p>
      </div>

      <div className="services-grid">
        {cards.map((card) => (
          <div key={card.num} className="service-card">
            <div className="service-card-img-wrapper">
              <img
                src={card.img}
                alt={card.title}
                className="service-card-img"
              />
            </div>
            <div className="service-icon">{card.icon}</div>
            <p className="service-number">Service {card.num}</p>
            <h3 className="service-card-title">{card.title}</h3>
            <p className="service-card-desc">{card.desc}</p>
            <div style={{ marginTop: 28 }}>
              <a href="#" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--color-gold-dk)',
                textDecoration: 'none',
                transition: 'gap 0.2s',
              }}>
                En savoir plus <ArrowRight size={13} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ── About / Credibility ───────────────────────────────────────────────────────
function About() {
  return (
    <section className="about-section">
      <div className="about-image-col">
        <img src={IMG.about} alt="Équipe Nettoyage 24h au travail" />
      </div>

      <div className="about-content-col">
        <p className="section-label" style={{ color: 'var(--color-gold)' }}>Pourquoi nous choisir</p>
        <h2 className="section-title-light">
          Plus de 20 ans<br />
          de <em>savoir-faire</em><br />
          reconnu.
        </h2>
        <p className="about-body">
          Fondée sur la rigueur et la confiance, notre entreprise sert des centaines
          de foyers et d'entreprises à travers le Grand Montréal. Nos techniciens sont
          formés, assurés et équipés pour livrer un résultat à la hauteur de vos
          attentes — à chaque visite.
        </p>

        <a href="#" className="btn-outline" style={{ alignSelf: 'flex-start' }}>
          Notre histoire
          <ArrowRight size={14} />
        </a>

        <div className="stats-row">
          {[
            { n: '+20', l: 'Ans d\'expérience' },
            { n: '500+', l: 'Clients satisfaits' },
            { n: '100%', l: 'Garantie résultat' },
          ].map((s) => (
            <div key={s.n} className="stat-item">
              <p className="stat-number">{s.n}</p>
              <p className="stat-label">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── CTA Section ───────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section className="cta-section">
      <img src={IMG.cta} alt="" aria-hidden="true" className="cta-bg-img" />

      <div className="cta-content">
        <span className="cta-offer">Offre de bienvenue — Jusqu'à 20 $ de rabais</span>

        <h2 className="cta-title">
          Prêt pour un intérieur<br />
          <em>vraiment</em> propre ?
        </h2>
        <p className="cta-sub">
          Contactez-nous dès aujourd'hui pour obtenir votre soumission gratuite.
          Sur certains services de nettoyage, bénéficiez jusqu'à <strong style={{ color: 'var(--color-gold-lt)', fontWeight: 600 }}>20 $ de rabais</strong> à votre première visite.
        </p>

        <a href={PHONE_HREF} className="cta-phone">
          {PHONE}
        </a>

        <div className="cta-actions">
          <a href={PHONE_HREF} className="btn-primary">
            <Phone size={15} />
            Appelez maintenant
          </a>
          <a href="#" className="btn-outline">
            Soumission gratuite
            <ArrowRight size={14} />
          </a>
        </div>

        <p style={{
          marginTop: 32,
          fontSize: 12,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'rgba(245,241,235,0.3)',
          fontWeight: 500,
        }}>
          Disponible 7 jours / 7 · Grand Montréal · Rive-Sud · Rive-Nord
        </p>
      </div>
    </section>
  )
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        {/* Brand col */}
        <div>
          <p className="footer-brand">Nettoyage<span> 24h</span></p>
          <p className="footer-tagline">
            Votre référence en entretien ménager et grand ménage dans le Grand Montréal,
            Rive-Sud et Rive-Nord.
          </p>
          <a href={PHONE_HREF} className="footer-contact-line">
            <Phone size={13} /> {PHONE}
          </a>
          <a href="mailto:info@nettoyage24h.ca" className="footer-contact-line">
            <Mail size={13} /> info@nettoyage24h.ca
          </a>
          <div className="footer-contact-line" style={{ cursor: 'default' }}>
            <MapPin size={13} /> Grand Montréal, Rive-Sud & Rive-Nord
          </div>
        </div>

        {/* Services col */}
        <div>
          <p className="footer-col-title">Services</p>
          <ul className="footer-links">
            <li><a href="#">Entretien ménager régulier</a></li>
            <li><a href="#">Ménage du printemps</a></li>
            <li><a href="#">Nettoyage après rénovation</a></li>
            <li><a href="#">Lavage de vitres</a></li>
            <li><a href="#">Haute pression</a></li>
            <li><a href="#">Nettoyage de tapis</a></li>
            <li><a href="#">Conduits de ventilation</a></li>
            <li><a href="#">Restauration de céramique</a></li>
          </ul>
        </div>

        {/* Nav col */}
        <div>
          <p className="footer-col-title">Navigation</p>
          <ul className="footer-links">
            <li><a href="#">Accueil</a></li>
            <li><a href="#">Nos services</a></li>
            <li><a href="#">À propos</a></li>
            <li><a href="#">Zones desservies</a></li>
            <li><a href="#">Soumission gratuite</a></li>
            <li><a href="#">Nous contacter</a></li>
          </ul>
          <div style={{ marginTop: 40 }}>
            <p className="footer-col-title">Disponibilité</p>
            <p style={{ fontSize: 13, color: 'var(--color-muted)', fontWeight: 300, lineHeight: 1.7 }}>
              Lun – Dim<br />
              <strong style={{ color: 'var(--color-gold)', fontWeight: 600 }}>24h / 24 — Sur rendez-vous</strong>
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">
          © {new Date().getFullYear()} Nettoyage 24h. Tous droits réservés.
        </p>
        <p className="footer-copy">
          Fait avec soin au Québec
        </p>
      </div>
    </footer>
  )
}

// ── App ────────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBand />
        <Services />
        <About />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
