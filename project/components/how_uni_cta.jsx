// How it works — 3-step student flow
const How = () => {
  const steps = [
    {
      n: '01',
      title: 'Regístrate en SaludaMente',
      desc: 'Crea tu cuenta sin costo en minutos. Sin papeleo, sin seguro, sin referencia médica.',
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="11" r="5" stroke="var(--accent-deep)" strokeWidth="1.6"/>
          <path d="M6 26c1.5-5 5.5-8 10-8s8.5 3 10 8" stroke="var(--accent-deep)" strokeWidth="1.6" strokeLinecap="round"/>
        </svg>
      ),
    },
    {
      n: '02',
      title: 'Elige a tu especialista',
      desc: 'Te ayudamos a encontrar al psicólogo ideal según tu perfil, situación y necesidades.',
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <circle cx="14" cy="14" r="7" stroke="var(--accent-deep)" strokeWidth="1.6"/>
          <path d="M19 19l5 5" stroke="var(--accent-deep)" strokeWidth="1.6" strokeLinecap="round"/>
          <circle cx="14" cy="14" r="2.2" fill="var(--accent-deep)"/>
        </svg>
      ),
    },
    {
      n: '03',
      title: 'Agenda tu sesión',
      desc: 'Selecciona el horario que prefieras y recibe tu sesión en línea desde cualquier lugar.',
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <rect x="5" y="7" width="22" height="20" rx="2.5" stroke="var(--accent-deep)" strokeWidth="1.6"/>
          <path d="M5 13h22" stroke="var(--accent-deep)" strokeWidth="1.6"/>
          <path d="M11 4v6M21 4v6" stroke="var(--accent-deep)" strokeWidth="1.6" strokeLinecap="round"/>
          <circle cx="16" cy="20" r="2" fill="var(--accent-deep)"/>
        </svg>
      ),
    },
  ];

  return (
    <section className="how" id="como-funciona">
      <div className="container">
        <div className="how-header">
          <div>
            <div className="eyebrow">Cómo empezar</div>
            <h2 className="h1">Tu camino<br/>en SaludaMente.</h2>
          </div>
          <p className="lead">
            Un proceso sin fricciones para el estudiante moderno.
            Tres pasos, y tu primera sesión en menos de 24 horas.
          </p>
        </div>

        <div className="how-grid">
          {steps.map((s, i) => (
            <div className="how-card" key={i}>
              <div className="viz">{s.icon}</div>
              <div className="step-chip"><span className="n">{i + 1}</span></div>
              <h3 className="h3">{s.title}</h3>
              <p className="desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// For Universities — value prop section
const Universities = () => {
  const items = [
    {
      title: 'Atención el mismo día que la necesita',
      desc: 'Confidencial, con psicólogos especializados en población universitaria.',
    },
    {
      title: 'Refuerza el equipo de Bienestar',
      desc: 'Complementa al psicoorientador interno con una red de psicólogos clínicos certificados.',
    },
    {
      title: 'Visibilidad y datos en tiempo real',
      desc: 'Reportes de utilización, tendencias por facultad e indicadores de impacto para la institución.',
    },
    {
      title: 'Mejor retención académica',
      desc: 'Cada estudiante que recibe ayuda oportuna es una matrícula preservada.',
    },
  ];

  return (
    <section className="universities" id="universidades">
      <div className="container">
        <div className="uni-grid">
          <div className="uni-copy">
            <div className="eyebrow">Para la universidad</div>
            <h2 className="h1">Una herramienta que fortalece el bienestar estudiantil.</h2>
            <p className="lead">
              Mientras abordan de forma estructurada uno de los principales retos
              del entorno académico: la salud mental.
            </p>

            <ul className="uni-list">
              {items.map((it, i) => (
                <li key={i}>
                  <span className="check">✓</span>
                  <span>
                    <span className="txt-title">{it.title}</span>
                    <span className="txt-desc">{it.desc}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="uni-cta">
              <a href="#demo" className="btn btn-primary">
                Solicitar demo <span className="arrow">→</span>
              </a>
              <a href="#como-funciona" className="btn btn-secondary">
                Ver cómo funciona
              </a>
            </div>
          </div>

          <div className="uni-visual">
            <p className="uni-quote">
              <span className="mark">“</span>
              SaludaMente no es un gasto de bienestar —es una inversión con retorno
              medible en retención, ingresos y posicionamiento institucional.
              <span className="mark">”</span>
            </p>

            <div className="uni-stats">
              <div>
                <div className="val">24h</div>
                <div className="lbl">Tiempo para agendar tu primera cita</div>
              </div>
              <div>
                <div className="val">100%</div>
                <div className="lbl">Anónimo —datos agregados, nunca individuales</div>
              </div>
              <div>
                <div className="val">+3</div>
                <div className="lbl">Años mínimo de experiencia clínica</div>
              </div>
              <div>
                <div className="val">24/7</div>
                <div className="lbl">Video, chat o llamada, agendadas en minutos</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Final CTA
const FinalCTA = () => (
  <section className="final-cta" id="demo">
    <div className="container">
      <h2 className="display">
        El bienestar <em>al alcance</em><br/>
        de todos.
      </h2>
      <p className="lead">
        Hablemos sobre cómo SaludaMente puede integrarse a tu universidad.
      </p>
      <div className="final-cta-actions">
        <a href="#" className="btn btn-primary">
          Solicitar demo <span className="arrow">→</span>
        </a>
        <a href="#" className="btn btn-secondary">
          Registrarme como estudiante
        </a>
      </div>
    </div>
  </section>
);

// Footer
const Footer = () => (
  <footer>
    <div className="container">
      <div className="footer-grid">
        <div className="footer-brand">
          <img src="assets/saludamente_logo.svg" alt="SaludaMente" />
          <p>
            Conectamos universidades con psicólogos certificados para ofrecer atención
            en salud mental gratuita a estudiantes. Rompiendo barreras de acceso a la
            salud mental estudiantil.
          </p>
        </div>
        <div className="footer-col">
          <h5>Plataforma</h5>
          <ul>
            <li><a href="#">Para Universidades</a></li>
            <li><a href="#">Para Estudiantes</a></li>
            <li><a href="#">Para Psicólogos</a></li>
            <li><a href="#">Protocolo de Crisis</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5>Empresa</h5>
          <ul>
            <li><a href="#">Nuestra Misión</a></li>
            <li><a href="#">Fundadores</a></li>
            <li><a href="#">Contacto</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5>Legal</h5>
          <ul>
            <li><a href="#">Política de Cookies</a></li>
            <li><a href="#">Términos y Condiciones</a></li>
            <li><a href="#">Política de Datos</a></li>
            <li><a href="#">Aviso de Privacidad</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 SaludaMente. Todos los derechos reservados.</span>
        <span>info@saludamente.com</span>
      </div>
    </div>
  </footer>
);

Object.assign(window, { How, Universities, FinalCTA, Footer });
