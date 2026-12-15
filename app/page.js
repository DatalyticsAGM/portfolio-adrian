import Link from 'next/link';

const CV_URL = '/docs/CV-Adrian-Gallardo-Munoz-Data-Analyst.pdf';
const LINKEDIN_URL = 'https://www.linkedin.com/in/adriangallardomu%C3%B1oz/';

const experiencia = [
  {
    puesto: 'Controller Financiero – Data Analyst',
    empresa: 'Grupo Vectalia',
    fechas: 'Feb. 2026 — May. 2026 · Alicante · Cobertura de baja por maternidad',
    puntos: [
      'Extracción de datos de SAP para varias unidades de negocio y reporting en Excel de rentabilidad, márgenes y desviaciones para Dirección General.',
      'Apoyo en la implantación de SAP Analytics Cloud (SAC) para el departamento de Controlling.',
      'Control presupuestario: validación de presupuestos frente a históricos y seguimiento de desviaciones.',
      'Apoyo en estudios económico-financieros para licitaciones.'
    ],
    herramientas: ['SAP', 'SAP Analytics Cloud', 'Excel']
  },
  {
    puesto: 'Controller Comercial – Data Analyst',
    empresa: 'Vacavaliente EU',
    fechas: 'Jul. 2025 — Dic. 2025 · Elche',
    puntos: [
      'Script en Python (Google Colab) que genera los albaranes de El Corte Inglés: de unas 8 horas de trabajo manual a 5 minutos.',
      'Participación en la implantación del ERP Odoo: cargas masivas de datos (como las tarifas de precios) y formación a los empleados.',
      'Automatización de informes y procesos administrativos, comerciales y logísticos.',
      'Análisis de KPIs de negocio (ventas, márgenes, promociones, ROI) y seguimiento de desviaciones presupuesto vs. real.',
      'Apoyo en presupuesto, forecast y cierre mensual; evaluación de inversiones comerciales y campañas.'
    ],
    herramientas: ['Odoo', 'Python', 'Excel', 'Google Sheets']
  },
  {
    puesto: 'Business Intelligence',
    empresa: 'Finetwork',
    fechas: 'May. 2025 — Jun. 2025 · Elda',
    puntos: [
      'Optimización de consultas SQL sobre PostgreSQL y estructuración de datos para reporting.',
      'Creación y administración de reportes y dashboards en Metabase: actividad, calidad y procesos.',
      'Soporte y formación a usuarios de negocio en herramientas de reporting.'
    ],
    herramientas: ['PostgreSQL', 'SQL', 'Metabase']
  },
  {
    puesto: 'Técnico Back Office — Sector Bancario',
    empresa: 'NTT Data',
    fechas: 'Dic. 2023 — Nov. 2024 · Alicante',
    puntos: [
      'Liquidación, conciliación y control de cierre de operaciones de derivados listados (ETDs) en mercados nacionales e internacionales.',
      'Explotación y reporting del dato de actividad diaria, semanal y mensual con Excel avanzado y tablas dinámicas.',
      'Conocimiento del producto financiero y de la operativa de una entidad bancaria Tier 1.'
    ],
    herramientas: ['Excel avanzado', 'Tablas dinámicas', 'Reporting financiero']
  },
  {
    puesto: 'Especialista en Ventas',
    empresa: 'Leroy Merlin España',
    fechas: 'May. 2022 — Sept. 2022',
    puntos: [
      'Gestión administrativa y comercial, análisis de ventas y detección de roturas de stock — experiencia que inspiró mi TFG de análisis de datos sobre la compañía.'
    ],
    herramientas: ['Excel']
  }
];

const gruposProyectos = [
  {
    grupo: 'Proyectos formativos',
    sub: 'Mis trabajos académicos de análisis de datos, de principio a fin.',
    items: [
      {
        titulo: 'TFM — Sistema Integral de BI para Altadis',
        descripcion:
          'Del dato a la decisión: ETL en R, Data Warehouse en PostgreSQL (modelo en estrella) y dashboards ejecutivos en Power BI con clustering y modelos predictivos. Calificación: 8,5/10.',
        etiquetas: ['R', 'PostgreSQL', 'Power BI', 'Machine Learning'],
        imagen: '/images/logo-imperial-altadis.jpg',
        href: '/tfm-altadis/'
      },
      {
        titulo: 'TFG — Leroy Merlin',
        descripcion:
          'Análisis de ventas y valoraciones con R: regresión logística y análisis de texto para reducir las críticas negativas frente a la competencia. Nota: 8.',
        etiquetas: ['R', 'Excel', 'Estadística'],
        imagen: '/images/card-leroy.png',
        href: '/tfg-leroy-merlin/'
      }
    ]
  },
  {
    grupo: 'IA y Automatización',
    sub: 'Soluciones reales en producción con IA, n8n e integraciones.',
    items: [
      {
        titulo: 'CTSA Field OS — App de seguridad alimentaria',
        descripcion:
          'Aplicación web real para CTSA Alimentaria (proyecto de cliente, marca JAKS): digitaliza inspecciones APPCC, muestras, cloro y REVET con firma digital, PDF automático y envío por email.',
        etiquetas: ['Next.js', 'Supabase', 'n8n', 'IA'],
        imagen: '/images/ctsa-login.png',
        href: '/ctsa-field-os/'
      },
      {
        titulo: 'Agente de voz IA — Reserva de citas',
        descripcion:
          'Agente de voz con IA (Vapi + n8n) que atiende el teléfono de una clínica dental y agenda las citas de forma automática: entiende al paciente, consulta la agenda y reserva el hueco libre. Demo real sobre AV Dental.',
        etiquetas: ['IA', 'Vapi', 'n8n', 'Automatización'],
        imagen: '/images/vapi-agente-voz.png',
        href: 'https://www.linkedin.com/feed/update/urn:li:activity:7512770755596754944/',
        externo: true,
        cubrir: true
      },
      {
        titulo: 'JAKS — Automatizaciones para PyMEs',
        descripcion:
          'Mi marca de automatización y soluciones digitales: chatbots de IA en WhatsApp, flujos automatizados, integraciones y dashboards para que los negocios escalen sin más horas de trabajo.',
        etiquetas: ['Automatización', 'IA', 'n8n'],
        imagen: '/images/logo-jaks.png',
        href: 'https://jaks.es',
        externo: true
      }
    ]
  },
  {
    grupo: 'Business Intelligence · Power BI',
    sub: 'Segmentación, cuadros de mando y automatización del dato.',
    items: [
      {
        titulo: 'Clínica AV Dental — Segmentación en Power BI',
        descripcion:
          'Segmentación de clientes para dirigir las campañas de marketing: identificación del público objetivo (mujeres interesadas en servicios estéticos en otoño-invierno) a partir del histórico de pacientes.',
        etiquetas: ['Power BI', 'R', 'Excel'],
        imagen: '/images/card-avdental.png',
        href: '/clinica-avdental/'
      },
      {
        titulo: 'Dashboards y automatizaciones',
        descripcion:
          'Dashboard de RRHH, automatización de bases de datos con Power Query y análisis de población mundial.',
        etiquetas: ['Power BI', 'Power Query'],
        imagen: '/images/dash-rrhh.gif',
        href: '/dashboards/',
        cubrir: true
      }
    ]
  },
  {
    grupo: 'Certificación',
    sub: 'Fundamentos de SQL verificables, con las consultas publicadas en GitHub.',
    items: [
      {
        titulo: 'Certificación SQL — Ejercicios NetflixDB',
        descripcion:
          'Certificación SQL (Udemy) y ejercicios resueltos sobre NetflixDB: consultas con JOIN, agregaciones y subconsultas, cada una con su query y explicación.',
        etiquetas: ['SQL', 'Subconsultas', 'JOIN'],
        imagen: '/images/diploma-sql.png',
        href: '/certificacion-sql/',
        cubrir: true
      }
    ]
  },
  {
    grupo: 'Otros proyectos · Desarrollo web',
    sub: 'Diseño y desarrollo web.',
    items: [
      {
        titulo: 'Web Clínica AV Dental',
        descripcion:
          'Diseño y desarrollo de la web real de la clínica: responsive, integración con WhatsApp y Google Maps, SEO y cumplimiento RGPD.',
        etiquetas: ['Desarrollo web', 'SEO'],
        imagen: '/images/avd-fachada.jpg',
        href: 'https://avgrupoelcampello.com',
        externo: true,
        cubrir: true
      }
    ]
  }
];

export default function Inicio() {
  return (
    <>
      <section className="hero-perfil">
        <div className="hero-perfil-inner">
          <div className="hero-texto">
            <p className="hero-saludo">Hola, soy</p>
            <h1>Adrián Gallardo</h1>
            <h2>
              Data Analyst <span className="amp">&amp;</span> Business Intelligence
            </h2>
            <p className="hero-frase">
              Convierto los datos en decisiones de negocio: dashboards en Power BI, ETL con Power
              Query y SQL, y reporting para la toma de decisiones. Con base en control de gestión.
            </p>
            <p className="hero-ubicacion">📍 Alicante, España · Disponible para nuevos retos</p>
            <div className="hero-botones">
              <a href="#proyectos" className="boton grande">Ver proyectos</a>
              <a href="https://github.com/DatalyticsAGM" target="_blank" rel="noopener noreferrer" className="boton grande">
                Ver GitHub
              </a>
              <a href={CV_URL} download="CV-Adrian-Gallardo-Munoz-Data-Analyst.pdf" className="boton grande secundario">
                Descargar CV
              </a>
            </div>
          </div>
          <div className="hero-foto">
            <img src="/images/foto-adrian.png" alt="Adrián Gallardo Muñoz" />
          </div>
        </div>
      </section>

      <section className="seccion" id="perfiles">
        <div className="contenedor">
          <h2 className="titulo-seccion">Análisis de Datos &amp; Business Intelligence</h2>
          <p className="subtitulo-seccion">
            Mi especialidad: convertir datos en decisiones. Dashboards, ETL y modelado con Power
            Query para que el negocio decida con evidencia, no con intuición.
          </p>
          <div className="especialidad-data">
            <ul className="skills-data">
              <li>Dashboards interactivos y storytelling con datos en Power BI</li>
              <li>ETL y modelado de datos con Power Query y SQL</li>
              <li>Reporting de KPIs y cuadros de mando para la toma de decisiones</li>
              <li>Excel avanzado: tablas dinámicas y limpieza de datos</li>
              <li>Automatización de procesos y flujos de datos (Power Query, Python, n8n)</li>
              <li>Análisis estadístico en R y primeras prácticas de Machine Learning (TFG)</li>
            </ul>
            <div className="badges">
              <span>Power BI</span><span>Excel avanzado</span><span>Power Query</span><span>SQL</span>
              <span>PostgreSQL</span><span>R</span><span>Metabase</span><span>ETL</span>
              <span>Python</span><span>n8n</span><span>IA (Claude)</span>
            </div>
          </div>
        </div>
      </section>

      <section className="seccion gris" id="experiencia">
        <div className="contenedor">
          <h2 className="titulo-seccion">Experiencia</h2>
          <div className="timeline">
            {experiencia.map((e) => (
              <div className="timeline-item" key={e.empresa + e.fechas}>
                <div className="timeline-punto" />
                <div className="timeline-contenido">
                  <h3>{e.puesto}</h3>
                  <p className="timeline-empresa">{e.empresa} · <span>{e.fechas}</span></p>
                  <ul>
                    {e.puntos.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <div className="badges">
                    {e.herramientas.map((h) => (
                      <span key={h}>{h}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="seccion" id="proyectos">
        <div className="contenedor">
          <h2 className="titulo-seccion">Proyectos</h2>
          <p className="subtitulo-seccion">
            Casos reales contados como lo que son: un problema de negocio, un análisis y un
            resultado. Organizados por tipo para que encuentres rápido lo que buscas.
          </p>
          {gruposProyectos.map((g) => (
            <div className="grupo-proyectos" key={g.grupo}>
              <h3 className="grupo-proyectos-titulo">{g.grupo}</h3>
              {g.sub && <p className="grupo-proyectos-sub">{g.sub}</p>}
              <div className="grid-tarjetas proyectos">
                {g.items.map((p) => (
                  <article className="tarjeta" key={p.titulo}>
                    <div className="imagen">
                      <img src={p.imagen} alt={p.titulo} className={p.cubrir ? 'cubrir' : ''} />
                    </div>
                    <div className="cuerpo">
                      <h3>{p.titulo}</h3>
                      <p className="tarjeta-descripcion">{p.descripcion}</p>
                      <div className="badges centrado">
                        {p.etiquetas.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                      {p.externo ? (
                        <a href={p.href} target="_blank" rel="noopener noreferrer" className="boton">
                          Ver proyecto ↗
                        </a>
                      ) : (
                        <Link href={p.href} className="boton">Ver proyecto</Link>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="seccion gris" id="formacion">
        <div className="contenedor">
          <h2 className="titulo-seccion">Formación</h2>
          <div className="formacion-grid">
            <div className="formacion-item">
              <h3>Máster Universitario en Inteligencia de Negocio</h3>
              <p>UNIR · 2024 — 2025 · Título oficial</p>
              <p className="formacion-detalle">
                TFM: "Desde el Dato hasta la Decisión — Sistema Integral de BI para Altadis".
              </p>
            </div>
            <div className="formacion-item">
              <h3>Grado en Administración y Dirección de Empresas</h3>
              <p>Universidad de Alicante</p>
              <p className="formacion-detalle">
                TFG: análisis de ventas y valoraciones de Leroy Merlin con R (nota: 8).
              </p>
            </div>
            <div className="formacion-item">
              <h3>Inglés B1 (Cambridge)</h3>
              <p>Actualmente preparando el B2</p>
            </div>
          </div>
        </div>
      </section>

      <section className="seccion" id="sobre-mi">
        <div className="contenedor">
          <h2 className="titulo-seccion">Sobre Mí</h2>
          <div className="sobre-mi">
            <div className="foto">
              <img src="/images/foto-adrian.png" alt="Adrián Gallardo" />
            </div>
            <div className="texto">
              <p>
                <strong>♟ Apasionado por los datos y la estrategia.</strong>
              </p>
              <p>
                Mi carrera une dos mundos: la <strong>dirección financiera</strong> (presupuestos,
                rentabilidad, reporting) y el <strong>análisis de datos</strong> (BI, ETL, Machine
                Learning). Esa doble visión me permite no solo construir el dashboard, sino
                entender qué significa para la cuenta de resultados.
              </p>
              <p>
                Soy <strong>Maestro de Ajedrez Arena (AFM)</strong> por la Federación Internacional
                de Ajedrez (FIDE). El ajedrez me enseñó a pensar de manera estructurada, anticipar
                escenarios y decidir con base en patrones — exactamente lo que aplico cada día con
                los datos.
              </p>
              <p>
                Estoy en aprendizaje constante: automatización con n8n, mejora de mi inglés hacia
                el B2 y todo lo que haga que un proceso sea más eficiente que ayer.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="seccion contacto" id="contacto">
        <div className="contenedor">
          <h2 className="titulo-seccion claro">¿Hablamos?</h2>
          <p className="contacto-frase">
            Si buscas a alguien que combine estrategia financiera, análisis y toma de decisiones
            basadas en datos, escríbeme.
          </p>
          <div className="contacto-botones">
            <a href="mailto:adriangallardogm@gmail.com" className="boton grande">
              ✉ adriangallardogm@gmail.com
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="boton grande secundario">
              Conectar en LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
