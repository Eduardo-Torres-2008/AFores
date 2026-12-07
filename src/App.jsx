import { useState, useEffect } from 'react';
import './App.css';

const TEMAS_CURSO = [
  {
    titulo: '1. ¿Qué es una AFORE?',
    contenido: [
      'Una AFORE (Administradora de Fondos para el Retiro) es una institución financiera que se encarga de administrar e invertir el dinero destinado al retiro de los trabajadores.',
      'Su objetivo es ayudar a que las personas acumulen recursos durante su vida laboral para que puedan utilizarlos cuando llegue el momento de retirarse.',
      'En México, los trabajadores afiliados al IMSS o al ISSSTE cuentan con un sistema de ahorro para el retiro.'
    ]
  },
  {
    titulo: '2. ¿Cómo funciona el ahorro para el retiro en México?',
    contenido: [
      'Durante la vida laboral de una persona, se realizan aportaciones a una cuenta individual de ahorro para el retiro.',
      'El dinero se deposita en una cuenta individual administrada por una AFORE y se invierte para generar rendimientos.'
    ],
    lista: [
      'El trabajador: Una parte de su salario se destina al ahorro para el retiro, según el régimen correspondiente.',
      'El patrón: Realiza aportaciones establecidas por la ley.',
      'El gobierno: Contribuye de acuerdo con las disposiciones aplicables.'
    ]
  },
  {
    titulo: '3. ¿Qué son las aportaciones obligatorias y voluntarias?',
    contenido: [
      'Existen dos formas principales de incrementar el ahorro para el retiro:',
      'Por ejemplo, si una persona comienza a trabajar y decide guardar una parte de sus ingresos adicionales para su futuro, puede realizar aportaciones voluntarias a su AFORE.'
    ],
    lista: [
      'Aportaciones obligatorias: Son las cantidades que se depositan en la cuenta individual de acuerdo con las obligaciones establecidas por la ley (trabajador, patrón y gobierno).',
      'Aportaciones voluntarias: Son cantidades adicionales que una persona decide depositar por iniciativa propia para aumentar sus recursos destinados al retiro.'
    ]
  },
  {
    titulo: '4. ¿Qué son los rendimientos?',
    contenido: [
      'Los rendimientos son las ganancias o pérdidas que pueden generarse cuando la AFORE invierte los recursos de los trabajadores.',
      'Esto significa que el dinero ahorrado no permanece simplemente guardado, sino que se invierte en instrumentos financieros buscando hacerlo crecer a largo plazo.',
      'Es importante saber que los rendimientos no son fijos: pueden variar dependiendo de las condiciones del mercado y las inversiones.'
    ]
  },
  {
    titulo: '5. ¿Qué son las comisiones de las AFORE?',
    contenido: [
      'Las comisiones son los cobros que realizan las AFORE por administrar los recursos de las cuentas individuales.',
      'Cada AFORE tiene una comisión autorizada que puede influir en el crecimiento final del ahorro.',
      'Por eso, es importante comparar las opciones disponibles y revisar tanto los rendimientos como las comisiones antes de elegir una administradora.'
    ]
  },
  {
    titulo: '6. ¿Cómo saber en qué AFORE estás registrado?',
    contenido: [
      'Una persona puede consultar en qué AFORE se encuentra registrada mediante los canales oficiales del Sistema de Ahorro para el Retiro.',
      'Si todavía no trabajas formalmente o no tienes una cuenta individual, puedes comenzar por conocer cómo funciona el sistema y qué opciones existen para el futuro.'
    ],
    lista: [
      'Consultar el portal oficial de AforeWeb.',
      'Utilizar la aplicación AforeMóvil.',
      'Comunicarse con SARTEL para recibir orientación.'
    ]
  },
  {
    titulo: '7. ¿Por qué es importante comenzar a informarse desde joven?',
    contenido: [
      'Aunque el retiro parezca algo muy lejano cuando somos jóvenes, conocer el funcionamiento de las AFORE desde una edad temprana permite tomar mejores decisiones financieras en el futuro.'
    ],
    lista: [
      'Desarrollar hábitos de ahorro.',
      'Comprender cómo administrar mejor el dinero.',
      'Conocer las opciones para construir un patrimonio.',
      'Aprovechar el tiempo para generar rendimientos a largo plazo.',
      'Evitar depender únicamente de los ingresos que se tengan durante la vida laboral.'
    ]
  },
  {
    titulo: '8. Evaluación de conocimientos',
    contenido: [
      'Ahora que conoces los conceptos básicos sobre las AFORE y el ahorro para el retiro, realizarás un formulario para evaluar cuánto aprendiste y qué tanto conocías sobre este tema.'
    ],
    lista: [
      'Conocimientos y percepción: Evaluarás qué tanto conoces sobre las AFORE, sus funciones, las aportaciones, los rendimientos y la importancia del ahorro desde joven.',
      'Comprensión del tema: Responderás preguntas de opción múltiple para comprobar que identificas los conceptos principales explicados en el curso.'
    ]
  }
];

function formatearTiempo(totalSegundos) {
  const minutos = Math.floor(totalSegundos / 60);
  const segundos = totalSegundos % 60;
  return `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`;
}

export default function App() {
  const [paso, setPaso] = useState('pretest');
  const [abrioPretest, setAbrioPretest] = useState(false);
  const [temaActual, setTemaActual] = useState(0);
  const [segundosCurso, setSegundosCurso] = useState(0);

  const URL_PRETEST = 'https://docs.google.com/forms/d/e/1FAIpQLScZgOjdBXVPVy47OwIR3grRQd4lnougC__Ro39SYu1Oklho4A/viewform';


  useEffect(() => {
    if (paso !== 'curso') return;

    const intervalo = setInterval(() => {
      setSegundosCurso((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(intervalo);
  }, [paso]);

  return (
    <div className="layout-pagina">
      <div className="contenedor-principal">
        <header className="encabezado">
          <p className="etiqueta-superior">Educación Financiera</p>
          <h1>Guía práctica sobre las AFORE</h1>

          <div className="barra-progreso">
            <span className={paso === 'pretest' ? 'activo' : 'completado'}>
              01. Diagnóstico
            </span>
            <span className="separador">/</span>
            <span className={paso === 'curso' ? 'activo' : paso === 'final' ? 'completado' : ''}>
              02. Lectura
            </span>
            <span className="separador">/</span>
            <span className={paso === 'final' ? 'activo' : ''}>
              03. Evaluación
            </span>
          </div>
        </header>

        {paso === 'pretest' && (
          <section className="tarjeta">
            <h2>Paso 1: Cuestionario previo</h2>
            <p>
              Antes de revisar el material, responde este breve diagnóstico inicial. 
              El enlace se abrirá en una pestaña nueva.
            </p>

            <a
              href={URL_PRETEST}
              target="_blank"
              rel="noopener noreferrer"
              className="boton boton-primario"
              onClick={() => setAbrioPretest(true)}
            >
              Abrir formulario inicial ↗
            </a>

            <div className="confirmacion">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={abrioPretest}
                  onChange={(e) => setAbrioPretest(e.target.checked)}
                />
                <span>Confirmo que ya respondí y envié el formulario inicial.</span>
              </label>

              <button
                className="boton boton-acento"
                disabled={!abrioPretest}
                onClick={() => setPaso('curso')}
              >
                Ya lo hice, comenzar lectura →
              </button>
            </div>
          </section>
        )}

        {paso === 'curso' && (
          <section className="tarjeta">
            <div className="barra-superior-curso">
              <span className="contador-tema">
                Tema {temaActual + 1} de {TEMAS_CURSO.length}
              </span>

              <div className="reloj-curso" title="Tiempo transcurrido en el curso">
                <span className="punto-vivo"></span>
                <span>Tiempo: <strong>{formatearTiempo(segundosCurso)}</strong></span>
              </div>
            </div>

            <h2>{TEMAS_CURSO[temaActual].titulo}</h2>

            {TEMAS_CURSO[temaActual].contenido.map((parrafo, index) => (
              <p key={index}>{parrafo}</p>
            ))}

            {TEMAS_CURSO[temaActual].lista && (
              <ul className="lista-curso">
                {TEMAS_CURSO[temaActual].lista.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            )}

            <div className="navegacion-curso">
              <button
                className="boton boton-secundario"
                disabled={temaActual === 0}
                onClick={() => setTemaActual(temaActual - 1)}
              >
                ← Anterior
              </button>

              {temaActual < TEMAS_CURSO.length - 1 ? (
                <button
                  className="boton boton-primario"
                  onClick={() => setTemaActual(temaActual + 1)}
                >
                  Siguiente tema →
                </button>
              ) : (
                <button
                  className="boton boton-acento"
                  onClick={() => setPaso('final')}
                >
                  Terminar lectura e ir al test →
                </button>
              )}
            </div>
          </section>
        )}
        {paso === 'final' && (
          <section className="tarjeta">
            <div className="resumen-tiempo">
              Tiempo total de lectura: <strong>{formatearTiempo(segundosCurso)}</strong>
            </div>

            <h2>Paso 3: Evaluación final</h2>
            <p>
              Completaste los 8 temas del material. Ahora ingresa al siguiente formulario 
              para comprobar lo que aprendiste.
            </p>

            <a
              href={"https://docs.google.com/forms/d/e/1FAIpQLSfv_P4RNeulxdEbSVrSE0dNoTrA2bPqAnlv2cGEunyzKeOI7Q/viewform?usp=publish-editor"}
              target="_blank"
              rel="noopener noreferrer"
              className="boton boton-acento"
            >
              Responder evaluación final ↗
            </a>

            <div className="navegacion-curso">
              <button
                className="boton boton-secundario"
                onClick={() => {
                  setTemaActual(0);
                  setPaso('curso');
                }}
              >
                Volver a repasar el material
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
