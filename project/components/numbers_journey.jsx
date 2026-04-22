// Editorial numbers section — slide 5 data
const Numbers = () => {
  const data = [
    {
      number: '40',
      unit: '%',
      desc: 'de universitarios colombianos con síntomas de ansiedad o depresión.',
    },
    {
      number: '~3',
      unit: ' meses',
      desc: 'de espera promedio para una primera cita de psicología vía EPS.',
    },
    {
      number: '94',
      unit: '%',
      desc: 'de universitarios enfrentan 3 o más barreras simultáneas para acceder a atención.',
    },
    {
      number: '12',
      unit: '%',
      desc: 'de quienes necesitan tratamiento en salud mental efectivamente lo reciben.',
    },
  ];

  return (
    <section className="numbers" id="mision">
      <div className="container">
        <div className="numbers-header">
          <div className="eyebrow">El problema</div>
          <h2 className="h1">La salud mental estudiantil<br/>necesita atención.</h2>
          <p className="lead">
            Delegar el bienestar emocional al sistema de salud tradicional deja a los
            estudiantes sin respuesta en el momento que más importa.
          </p>
        </div>

        <div className="numbers-grid">
          {data.map((d, i) => (
            <div className="number-cell" key={i}>
              <div className="number">
                {d.number}<span className="unit">{d.unit}</span>
              </div>
              <div className="desc">{d.desc}</div>
            </div>
          ))}
        </div>

        <div className="numbers-footnote">
          Fuentes: Alianza 4U · ConsultorSalud · ASCOFAPSI · Defensoría del Pueblo.
        </div>
      </div>
    </section>
  );
};

// The student journey — why the current system fails
const Journey = () => {
  const steps = [
    { title: 'Señales de alerta', desc: 'Ansiedad, bajo rendimiento, aislamiento social.' },
    { title: 'Orientación interna', desc: 'Lo derivan a bienestar universitario o psicoorientador.' },
    { title: 'Remisión a la EPS', desc: 'La universidad no puede atenderlo clínicamente y lo remite al seguro.' },
    { title: 'Lista de espera', desc: 'Espera semanas para una primera cita con un psicólogo.' },
    { title: 'Crisis sin resolver', desc: 'Abandona el proceso, reprueba o enfrenta una crisis grave.', broken: true },
  ];

  return (
    <section className="journey">
      <div className="container">
        <div className="journey-header">
          <div className="eyebrow">La ruta del estudiante</div>
          <h2 className="h1">El camino que recorre un estudiante en crisis —<br/>y por qué el sistema actual falla.</h2>
        </div>

        <div className="journey-track">
          {steps.map((s, i) => (
            <div className={`journey-step ${s.broken ? 'is-broken' : ''}`} key={i}>
              <div className="step-num">{i + 1}</div>
              <div className="step-title">{s.title}</div>
              <div className="step-desc">{s.desc}</div>
            </div>
          ))}
        </div>

        <div className="journey-caption">
          <p>
            El sistema actual no fue diseñado para atención inmediata en salud mental
            y es incompatible con la naturaleza de una crisis psicológica.
            <strong> SaludaMente cierra esa brecha</strong> con atención clínica el mismo día,
            dentro del ecosistema de la universidad.
          </p>
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { Numbers, Journey });
