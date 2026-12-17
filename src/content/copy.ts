// Textos de la página. Salen del VSL de Edwin Solís (eventos corporativos, visita técnica sin costo).
// Trato de usted, como en el video y el tono de la marca (profesional).
// No inventar cifras, testimonios, garantías ni bonos.
import { BRAND_NAME, PERSON_NAME } from '@/config/funnel'

export interface Testimonial {
  name: string
  role: string
  quote: string
  /** Resultado concreto que dijo el testimonio (opcional): "+30% en ventas" */
  result?: string
  photo?: string
}

export interface TeamMember {
  name: string
  role: string
  bio?: string
  photo?: string
}

export const SEO = {
  landing: {
    title: `${BRAND_NAME} | Producción técnica para congresos y eventos corporativos`,
    description:
      'Audio, video, iluminación y escenario para congresos, ferias y eventos corporativos en Guayaquil. Agende su visita técnica sin costo con Edwin Solís.',
  },
  video: {
    title: `Mire el video | ${BRAND_NAME}`,
    description: 'Qué hay detrás de una cotización de audio y video, y cómo trabajamos un evento corporativo.',
  },
  booking: { title: `Agende su visita técnica | ${BRAND_NAME}`, description: 'Elija el día y la hora.' },
  booked: { title: `Visita técnica agendada | ${BRAND_NAME}`, description: 'Su visita técnica está agendada.' },
  noSpace: { title: `Gracias por su interés | ${BRAND_NAME}`, description: 'Gracias por su interés.' },
  pago: { title: `Confirma tu lugar | ${BRAND_NAME}`, description: 'Completa tu inscripción.' },
  confirmada: { title: `Inscripción confirmada | ${BRAND_NAME}`, description: 'Tu lugar está confirmado.' },
  privacy: { title: `Política de privacidad | ${BRAND_NAME}`, description: `Política de privacidad de ${BRAND_NAME}.` },
  legal: { title: `Aviso legal | ${BRAND_NAME}`, description: `Aviso legal de ${BRAND_NAME}.` },
}

// ── Landing (/) · estructura corta de 4 secciones ─────────────────────────────
export const LANDING = {
  // Temporizador del encabezado (components/CountdownTimer.vue). short = versión de celular.
  timer: { label: 'Agenda de visitas técnicas', short: 'Agenda', prefix: 'Cierra en' },

  // 1 · Hero
  hero: {
    headline: 'La diferencia entre cotizaciones está en lo que no dicen.',
    headlineAccent: 'Y aparece el día del evento, frente a sus invitados.',
    sub: `¿Tiene varias cotizaciones de audio y video para su congreso y una cuesta casi la mitad? ${PERSON_NAME} le explica qué hay detrás de una cotización y cómo trabajamos un evento corporativo.`,
    videoCaption: 'Video completo · 11 min',
    cta: 'Ver el video completo',
    ctaNote: 'Sin costo · Solo le pedimos sus datos para mostrárselo',
  },

  // 2 · Banda: las cuatro cosas que sostienen el servicio (Fase 2 del VSL)
  pillars: {
    title: 'Cuatro cosas que la cotización no muestra',
    items: [
      { ch: 'CH 01', title: 'Personal calificado', text: 'Varios técnicos con experiencia, cada uno en su área.' },
      { ch: 'CH 02', title: 'Un productor técnico a la cabeza', text: 'Los socios somos técnicos en audio, video e iluminación.' },
      { ch: 'CH 03', title: 'Equipos a la vanguardia', text: 'Pioneros en iluminación led, pista led, Sparkular y teleprompter.' },
      { ch: 'CH 04', title: 'Gestión del riesgo', text: 'Si algo compromete el evento, lo decimos antes y proponemos otra opción.' },
    ],
  },

  // 3 · Cómo trabajamos (Fase 4 del VSL), interactivo por pestañas
  process: {
    title: 'Así trabajamos un evento corporativo',
    sub: 'Es el mismo proceso en cada evento.',
    steps: [
      {
        tab: 'La conversación',
        title: 'Todo empieza con una conversación',
        chips: ['Días y horas', 'Asistentes', 'Agenda'],
        text: 'Definimos lo que el evento realmente requiere en la parte técnica, que muchas veces es distinto a lo que el cliente pensaba solicitar.',
        points: [
          'Ponencias simultáneas, transmisión en vivo o traducción.',
          'Si hay varios salones al mismo tiempo, cada uno se planifica por separado.',
        ],
      },
      {
        tab: 'Visita técnica',
        title: 'La visita técnica, sin costo',
        chips: ['La hace Edwin Solís', 'Sin costo'],
        text: 'Evaluamos el salón y el formato de montaje: dónde va el audio, el video, la iluminación y el escenario, con sus medidas.',
        points: [
          'Damos la mejor recomendación para el desempeño del evento.',
          'Se coordina según la fecha de su evento.',
        ],
      },
      {
        tab: 'La propuesta',
        title: 'Una propuesta con todo detallado',
        chips: ['Equipos', 'Personal técnico'],
        text: 'En nuestra cotización va todo detallado: los equipos y también el personal técnico. Así usted sabe exactamente qué está contratando.',
        points: [
          'Le sirve para justificar ante gerencia qué incluye cada cotización.',
          'Una propuesta real, con lo que su evento requiere.',
        ],
      },
      {
        tab: 'El evento',
        title: 'El día del evento',
        chips: ['Llegamos con anticipación', 'Un coordinador'],
        text: 'Probamos cada micrófono, cada pantalla y cada luz antes de que ingrese el primer invitado.',
        points: [
          'Cada técnico permanece en su función todos los días que dure.',
          'Si algo falla, alguien en el lugar lo resuelve en segundos.',
        ],
      },
    ],
    // Jornada de congreso del VSL: se muestra en el panel "El evento"
    day: [
      { time: 'Mañana', text: 'Inauguración con autoridades y discursos' },
      { time: 'Día', text: 'Ponencias con presentación, videos y micrófono' },
      { time: 'Tarde', text: 'Panel con cuatro o cinco invitados' },
      { time: 'Noche', text: 'Cena o cóctel con otro montaje' },
    ],
    cta: 'Ver el video completo',
  },

  // 4 · Quién habla (Fases 2, 3 y 6 del VSL)
  speaker: {
    title: `${PERSON_NAME}, de ${BRAND_NAME}`,
    text: 'Usted no está contratando pantallas y parlantes. Está contratando un equipo con casi veinte años de experiencia en eventos corporativos.',
    stats: [
      { value: '1992', label: 'trabajando la parte técnica de sonido para eventos' },
      { value: '2008', label: 'alquilando equipos de audio y video' },
      { value: 'Hoy', label: 'clientes que trabajan con nosotros desde hace más de quince años' },
    ],
    budget:
      'Un evento corporativo con nosotros se ubica, por lo general, entre seis mil y nueve mil dólares, según la duración, el tamaño del espacio y el alcance técnico.',
    cta: 'Ver el video y agendar la visita',
  },

  // Testimonios y equipo: vacíos (no hay reales todavía). No se muestran.
  testimonials: { eyebrow: '', title: '', items: [] as Testimonial[] },
  team: { eyebrow: '', title: '', items: [] as TeamMember[] },

  sticky: { title: 'Visita técnica sin costo', sub: `Video de ${PERSON_NAME}`, cta: 'Ver video' },
  disclaimer:
    'Los resultados dependen de cada caso. Este sitio no está respaldado por Meta Platforms, Inc. ni forma parte de Facebook.',
}

// ── Modal de registro ─────────────────────────────────────────────────────────
export const REGISTRO = {
  eyebrow: 'Eventos corporativos',
  title: 'Mire el video completo',
  sub: 'Qué hay detrás de una cotización y cómo trabajamos un evento corporativo. Al final puede agendar su visita técnica sin costo.',
  submit: 'Ver el video completo',
  submitPago: 'Continuar',
  legal: 'Sus datos están seguros · No spam',
}

// ── /ver-video ────────────────────────────────────────────────────────────────
export const VIDEO = {
  step: 'Paso 1 de 2',
  eyebrow: `${PERSON_NAME} · ${BRAND_NAME}`,
  title: 'Qué hay detrás de una cotización de audio y video',
  sub: 'Es un video largo a propósito. Al final puede agendar su visita técnica sin costo.',
  lockText: 'El botón se habilita en',
  cta: 'Agendar mi visita técnica',
  trust: 'Visita técnica sin costo · Coordinada según la fecha de su evento',
}

// ── Cualificación (las preguntas están en utils/qualification.ts) ─────────────
export const CUALIFICACION = {
  eyebrow: 'Antes de la visita',
  title: 'Cuéntenos de su evento',
  sub: 'Así llegamos preparados. Una pregunta a la vez.',
  consent: `Acepto que ${BRAND_NAME} me contacte por WhatsApp y correo, y acepto su`,
  submit: 'Ver horarios disponibles',
}

// ── /agendar ──────────────────────────────────────────────────────────────────
export const BOOKING = {
  step: 'Paso 2 de 2',
  title: 'Agende su visita técnica',
  sub: 'Recorremos el lugar con usted y le damos nuestras recomendaciones. Sin costo.',
  pending:
    'Estamos terminando de configurar el calendario. Le escribiremos por WhatsApp para coordinar su visita técnica.',
}

// ── /cita-confirmada ──────────────────────────────────────────────────────────
export const BOOKED = {
  title: 'Su visita técnica está agendada',
  sub: 'Nuestro equipo le confirmará la fecha y la hora de la visita.',
  steps: [
    { icon: 'fa-solid fa-envelope', title: 'Revise su correo', text: 'Ahí tiene los detalles de la visita.' },
    { icon: 'fa-brands fa-whatsapp', title: 'Le escribimos por WhatsApp', text: 'Para confirmar la fecha y la hora.' },
    {
      icon: 'fa-solid fa-list-check',
      title: 'Tenga a mano su presupuesto',
      text: 'Sea transparente con el presupuesto asignado: así le recomendamos lo que tiene sentido para su evento.',
    },
  ],
}

// ── /sin-espacio ──────────────────────────────────────────────────────────────
export const NO_SPACE = {
  title: 'Gracias por contarnos de su evento',
  text: 'El proceso de este video está pensado para eventos corporativos completos. Si necesita un servicio puntual, también podemos ayudarle.',
  cooldown: 'Ya envió una solicitud. Podrá intentarlo de nuevo en',
  resourcesTitle: `Conozca más de ${BRAND_NAME}`,
  resourcesText: 'Montajes de congresos, ferias y eventos corporativos.',
}

// ── Pago (no se usa en este funnel: PAYMENT_ENABLED = false) ──────────────────
export const PAGO = {
  step: 'Paso 2 de 2 · Confirma tu lugar',
  title: 'falta un paso para confirmar tu lugar',
  sub: 'Tu lugar queda reservado cuando completas el pago.',
  bullets: [] as string[],
  noLink: 'Recibimos tus datos. Te enviaremos el enlace de pago a tu WhatsApp y a tu correo.',
  whatsappMsg: (nombre: string) => `Hola, soy ${nombre}. Me registré y quiero completar mi pago.`,
  expired: 'El formulario de pago venció por seguridad. Ábrelo de nuevo para pagar.',
  loadError: 'No pudimos cargar el pago. Inténtalo de nuevo o escríbenos.',
}

export const CONFIRMADA = {
  title: 'Tu lugar está confirmado',
  steps: [
    { icon: 'fa-solid fa-envelope-open-text', text: 'Revisa tu correo: ahí te llega la confirmación y el acceso.' },
    { icon: 'fa-brands fa-whatsapp', text: 'Te escribiremos por WhatsApp antes de empezar.' },
  ],
  calendarTitle: '¿Prefieres que veamos tu caso? Agenda una reunión',
  calendarButton: 'Agendar una reunión',
  checking: 'Confirmando tu pago…',
  checkingSub: 'No cierres esta página, toma unos segundos.',
  failedTitle: 'Tu pago no se completó',
  failedSub: 'Payphone no aprobó el cobro. Puedes intentarlo de nuevo con otra tarjeta.',
  nodataTitle: 'No encontramos un pago en este enlace',
  nodataSub: 'Si ya pagaste, te llega la confirmación a tu correo. Si no, completa tu pago aquí.',
  errorTitle: 'No pudimos confirmar tu pago',
  errorSub: 'Si se te descontó el dinero, escríbenos con este número de transacción y lo revisamos.',
  helpMsg: (nombre: string, tx: string) =>
    `Hola, soy ${nombre}. Pagué y no me aparece confirmado${tx ? ` (transacción ${tx})` : ''}.`,
}
