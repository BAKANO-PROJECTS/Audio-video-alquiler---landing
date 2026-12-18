# Audiovideoalquiler — funnel VSL (Bakano)

Landing de **Audiovideoalquiler** (Guayaquil): producción técnica de audio, video, iluminación y escenario
para congresos, ferias y eventos corporativos. Hecha con la plantilla `drobles-png/landings-vsl`
(skill `landings-vsl`, ver su CLAUDE.md original en el historial de git para el detalle de la plantilla).

- Cliente en Metrics: `Audiovideoalquiler` (id `6ae517482abbbffad435c3f5`). Estrategia: venta de ticket alto,
  agenda de citas, objetivo leads. Tono profesional → **la landing trata de usted** (como el VSL).
- Quien habla: **Edwin Solís**. VSL en Wistia `yptmnwibd5` (~11 min).
- Repo: `BAKANO-PROJECTS/Audio-video-alquiler---landing` (público), conectado a Vercel:
  **cada push a `main` publica a producción**.
- Publicada en `https://audiovideoalquiler-landing.vercel.app` (proyecto Vercel `audiovideoalquiler-landing`,
  equipo `proyectos-de-diego`, plan Pro). El proyecto anterior en `bakano-proyects` se borró (dic. 2026).
- Puerto local: **5174** (`pnpm dev --port 5174 --strictPort`).

## Flujo
`/` (registro) → `/ver-video` → cualificación → `/agendar` (calendario GHL) → `/cita-confirmada`.
No califica → `/sin-espacio`. Sin pago (`PAYMENT_ENABLED = false`). La "reunión" es la **visita técnica sin costo**.

## Config (`src/config/funnel.ts`)
- Webhooks GHL (subcuenta `I5au5HmaiV7uoRCZftm2`): contacto `…YNVOq2NuxwWYWkOMqaWk`, cualificación `…mVNpqnyT8lGpr7b1NjcW`.
- Calendario: `wmkXuzVYfmbiw2TPvIcB` (frame id `wmkXuzVYfmbiw2TPvIcB_1797542054260`).
- `STORAGE_PREFIX = 'ava'`, `FUNNEL_TAG = 'funnel-audiovideoalquiler'`.

## Cualificación (`src/utils/qualification.ts`)
Preguntas: `evento` (congreso · feria · lanzamiento · servicio_puntual), `duracion`, `asistentes`,
`presupuesto` (de_6k_a_9k · mas_de_9k · sin_definir · menos_de_6k) + abierta `objetivo` (cuándo y dónde).
**Regla** (Fase 3 del VSL): va a `/sin-espacio` quien elige `servicio_puntual` **o** `menos_de_6k`.
Pendiente de confirmar con el cliente.

## Diseño
Estructura corta de 4 secciones (`src/views/FunnelView.vue`): hero oscuro con el video · banda roja con los
4 "canales" (personal, productor técnico, equipos, riesgo) · proceso en pestañas (`ProcessSection.vue`, con
visual por etapa: hoja de preguntas, plano del salón, propuesta, jornada de congreso) · Edwin con línea de tiempo
1992 → 2008 → hoy y el rango de $6.000–$9.000 del VSL.
Recurso visual: la órbita roja del logo (`OrbitMark.vue`), dibujada con GSAP en el hero y en la sección de Edwin.
Tipografía Barlow Condensed (titulares) + Barlow. Rojo `#cf1f35` del logo.
Referencias: Live Group (titular condensado sobre escenario), EMS Events (banda de color fuerte), plantilla Vynight (consola por canales).
Animación: GSAP + ScrollTrigger, una vez por visita, con versión suave para `prefers-reduced-motion`.

## Pendientes
- **Foto de Edwin Solís** para la portada del video (`VSL_POSTER`) — hoy se muestra la órbita de la marca.
- **Datos legales**: razón social, RUC, correo (`LEGAL`). Bloquea la pauta.
- Instagram / Facebook del cliente (`CLIENT`).
- Meta conectado (dic. 2026): Pixel `40777587068522328` en `funnel.ts`; `META_PIXEL_ID` y `META_CAPI_TOKEN` en Vercel
  (production y preview). **El evento de servidor sale de la landing (`/api/capi`)**: en los workflows de GHL
  NO poner la acción "Meta Conversion API" (duplicaría). Falta verificar la deduplicación con el código de prueba (e2e `--mode meta`).
- `public/og-image.png` (1200×630) es **provisional** (logo + titular del SEO); rehacerla con la foto de Edwin cuando llegue.
- Workflows de GHL que reciben los webhooks (snapshot de Bakano) y prueba `--mode ghl`.
- Confirmar la regla de cualificación con el cliente.
- Testimonios reales con nombre (no hay; la sección no se muestra).
