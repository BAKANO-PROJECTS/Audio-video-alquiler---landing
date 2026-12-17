// Modelo de cualificación del funnel: UNA sola fuente de verdad.
// Para un cliente nuevo solo se editan QUESTIONS, OBJETIVO y la regla de qualifies().
// Salen del cierre del VSL / de lo que el cliente define como "sí es cliente" (no inventar).
//
// Cada respuesta viaja a GHL como `<key>` (valor interno) y `<key>_label` (texto legible:
// es el que se mapea en los campos personalizados). Ver references/contrato-ghl.md de la skill.
// Los `value` son estables: si GHL ya está mapeado, NO renombrarlos (solo agregar).

export interface QuestionOption {
  value: string
  label: string
}

export interface Question {
  key: string
  title: string
  /** Etiqueta corta para la nota del CRM */
  noteLabel: string
  options: readonly QuestionOption[]
}

export const QUESTIONS = [
  {
    key: 'evento',
    title: '¿Qué tipo de evento está organizando?',
    noteLabel: 'Evento',
    options: [
      { value: 'congreso', label: 'Congreso o convención' },
      { value: 'feria', label: 'Feria' },
      { value: 'lanzamiento', label: 'Lanzamiento o evento corporativo' },
      { value: 'servicio_puntual', label: 'Un servicio puntual (por ejemplo, sonido para una reunión pequeña)' },
    ],
  },
  {
    key: 'duracion',
    title: '¿Cuántos días dura el evento?',
    noteLabel: 'Duración',
    options: [
      { value: 'un_dia', label: 'Un día' },
      { value: 'dos_a_tres', label: 'De dos a tres días' },
      { value: 'cuatro_o_mas', label: 'Cuatro días o más' },
    ],
  },
  {
    key: 'asistentes',
    title: '¿Cuántos asistentes espera?',
    noteLabel: 'Asistentes',
    options: [
      { value: 'hasta_100', label: 'Hasta 100' },
      { value: 'de_100_a_300', label: 'De 100 a 300' },
      { value: 'de_300_a_1000', label: 'De 300 a 1.000' },
      { value: 'mas_de_1000', label: 'Más de 1.000' },
    ],
  },
  {
    key: 'presupuesto',
    title: '¿Qué presupuesto tiene asignado para la parte técnica?',
    noteLabel: 'Presupuesto',
    options: [
      { value: 'de_6k_a_9k', label: 'Entre $6.000 y $9.000' },
      { value: 'mas_de_9k', label: 'Más de $9.000' },
      { value: 'sin_definir', label: 'Todavía no está definido' },
      { value: 'menos_de_6k', label: 'Menos de $6.000' },
    ],
  },
] as const satisfies readonly Question[]

/** Último paso: pregunta abierta (va a GHL como `objetivo`). */
export const OBJETIVO = {
  title: '¿Cuándo y dónde es su evento?',
  placeholder: 'Ej.: congreso de tres días en marzo, en el salón de un hotel en Guayaquil, con transmisión en vivo',
  minWords: 6,
}

export type QuestionKey = (typeof QUESTIONS)[number]['key']
export type Answers = Record<QuestionKey, string>

export const emptyAnswers = (): Answers =>
  Object.fromEntries(QUESTIONS.map((q) => [q.key, ''])) as Answers

export function labelFor(key: QuestionKey, value: string): string {
  const q = QUESTIONS.find((x) => x.key === key)
  return q?.options.find((o) => o.value === value)?.label ?? value
}

// ── Regla de cualificación ────────────────────────────────────────────────────
// Regla (VSL, Fase 3): el proceso es para eventos completos y un evento corporativo va de $6.000 a $9.000.
// Sale a /sin-espacio quien pide un servicio puntual O tiene menos de $6.000. Confirmar con el cliente.
const DISQUALIFY: Partial<Record<QuestionKey, readonly string[]>> = {
  evento: ['servicio_puntual'],
  presupuesto: ['menos_de_6k'],
}

export function qualifies(a: Answers): boolean {
  return (Object.keys(DISQUALIFY) as QuestionKey[]).every(
    (k) => !(DISQUALIFY[k] ?? []).includes(a[k]),
  )
}
