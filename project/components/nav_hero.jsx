// Top navigation bar
const TopBar = ({ accent }) => {
  const [scrolled, setScrolled] = React.useState(false);
  const [openDrop, setOpenDrop] = React.useState(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeAll = () => setOpenDrop(null);

  React.useEffect(() => {
    const onClick = (e) => {
      if (!e.target.closest('.dropdown')) closeAll();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const Chevron = () => (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
      <path d="M2 4l3 3 3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  return (
    <header className={`topbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container topbar-inner">
        <a href="#" className="logo-wrap" aria-label="SaludaMente">
          <img src="assets/saludamente_logo.svg" alt="SaludaMente" />
        </a>

        <nav className="nav-links">
          <div className={`dropdown ${openDrop === 'about' ? 'open' : ''}`}>
            <button
              className="dropdown-trigger"
              onClick={(e) => { e.stopPropagation(); setOpenDrop(openDrop === 'about' ? null : 'about'); }}
            >
              Sobre Nosotros <Chevron />
            </button>
            <div className="dropdown-panel">
              <a href="#mision">Nuestra Misión <span className="muted">Por qué existimos</span></a>
              <a href="#como-funciona">Cómo Funciona <span className="muted">El proceso de atención</span></a>
            </div>
          </div>

          <div className={`dropdown ${openDrop === 'para' ? 'open' : ''}`}>
            <button
              className="dropdown-trigger"
              onClick={(e) => { e.stopPropagation(); setOpenDrop(openDrop === 'para' ? null : 'para'); }}
            >
              ¿Para quién? <Chevron />
            </button>
            <div className="dropdown-panel">
              <a href="#universidades">Para Universidades <span className="muted">Convenios institucionales</span></a>
              <a href="#estudiantes">Para Estudiantes <span className="muted">Atención inmediata</span></a>
              <a href="#profesionales">Para Psicólogos <span className="muted">Únete a la red</span></a>
            </div>
          </div>

          <div className={`dropdown ${openDrop === 'preguntas' ? 'open' : ''}`}>
            <button
              className="dropdown-trigger"
              onClick={(e) => { e.stopPropagation(); setOpenDrop(openDrop === 'preguntas' ? null : 'preguntas'); }}
            >
              Preguntas <Chevron />
            </button>
            <div className="dropdown-panel">
              <a href="#faq">Preguntas Frecuentes</a>
              <a href="#">Aviso de Privacidad</a>
              <a href="#">Términos y Condiciones</a>
            </div>
          </div>
        </nav>

        <div className="nav-cta">
          <a href="#signin" className="btn btn-ghost">Iniciar sesión</a>
          <a href="#demo" className="btn btn-primary">
            Comenzar <span className="arrow">→</span>
          </a>
          <button className="btn btn-ghost mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menú">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

// Hero section
const Hero = () => (
  <section className="hero">
    <div className="container">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">Salud mental universitaria</div>
          <h1 className="display">
            El apoyo <span className="accent-word">psicológico</span><br/>
            que cada estudiante<br/>
            merece.
          </h1>
          <p className="lead">
            Conectamos universidades con psicólogos certificados para ofrecer
            atención en salud mental <strong>inmediata y confidencial</strong> a sus estudiantes.
          </p>
          <div className="hero-ctas">
            <a href="#demo" className="btn btn-primary">
              Soy una Universidad <span className="arrow">→</span>
            </a>
            <a href="#estudiantes" className="btn btn-secondary">
              Soy Estudiante <span className="arrow">→</span>
            </a>
            <a href="#profesionales" className="btn btn-secondary">
              Soy Psicólogo <span className="arrow">→</span>
            </a>
          </div>
          <div className="hero-signals">
            <span><span className="dot"></span>Atención el mismo día</span>
            <span><span className="dot"></span>Sin listas de espera</span>
            <span><span className="dot"></span>Inmediata y confidencial</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-inner">
            <div className="halo"></div>
            <img src="assets/saludamente_hero.svg" alt="Salud mental para estudiantes — mente y corazón" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

Object.assign(window, { TopBar, Hero });
