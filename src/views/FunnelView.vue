<script setup lang="ts">
// Landing (/), estructura corta de 4 secciones: hero · banda de canales · proceso · Edwin.
// Todo el texto sale de LANDING en src/content/copy.ts.
// Cada botón que abre el registro lleva data-cta="registro" (lo usa el e2e).
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import BrandLogo from '@/components/BrandLogo.vue'
import CountdownTimer from '@/components/CountdownTimer.vue'
import OrbitMark from '@/components/OrbitMark.vue'
import ProcessSection from '@/components/ProcessSection.vue'
import RegistrationModal from '@/components/RegistrationModal.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import {
  IS_LOCAL,
  PERSON_NAME,
  STORAGE_PREFIX,
  VSL_POSTER,
  VSL_POSTER_FALLBACK,
} from '@/config/funnel'
import { LANDING } from '@/content/copy'
import { captureFbParams } from '@/utils/fbclid'

gsap.registerPlugin(ScrollTrigger)

const H = LANDING.hero
const S = LANDING.speaker
const route = useRoute()
const router = useRouter()
const modalOpen = ref(false)
const showSticky = ref(false)
const root = ref<HTMLElement>()

// Portada del video: Cloudinary → archivo local → órbita de la marca
const poster = ref(VSL_POSTER || VSL_POSTER_FALLBACK)
function onPosterError() {
  poster.value = poster.value !== VSL_POSTER_FALLBACK ? VSL_POSTER_FALLBACK : ''
}

function openModal() {
  // Quien no calificó hace menos de 24 h vuelve a /sin-espacio
  if (!IS_LOCAL) {
    const disqAt = Number(localStorage.getItem(`${STORAGE_PREFIX}_disq_at`))
    if (disqAt && Date.now() - disqAt < 24 * 60 * 60 * 1000) {
      router.push('/sin-espacio')
      return
    }
  }
  modalOpen.value = true
}

const onScroll = () => (showSticky.value = window.scrollY > 700)

// ── Movimiento (GSAP). Una sola vez por visita: entrada del hero y aparición al hacer scroll.
// "expo.out" ≈ ease-out fuerte; nada se repite al volver a subir.
let mm: gsap.MatchMedia | undefined
function animate() {
  mm = gsap.matchMedia(root.value)
  mm.add(
    { full: '(prefers-reduced-motion: no-preference)', reduce: '(prefers-reduced-motion: reduce)' },
    (ctx) => {
      const { reduce } = ctx.conditions as { full: boolean; reduce: boolean }
      const y = reduce ? 0 : 24

      gsap
        .timeline({ defaults: { ease: 'expo.out', duration: reduce ? 0.3 : 0.9 } })
        .from('[data-hero]', { opacity: 0, y, stagger: 0.07 })
        .from('.vsl', { opacity: 0, scale: reduce ? 1 : 0.97, duration: reduce ? 0.3 : 1 }, 0.15)
        .from('.vsl .orbit__path', { strokeDashoffset: reduce ? 0 : 1, duration: 1.4, ease: 'power2.inOut' }, 0.3)

      // Eco del hero: la órbita de la sección de Edwin se dibuja al llegar
      gsap.from('.speaker .orbit__path', {
        strokeDashoffset: reduce ? 0 : 1,
        opacity: reduce ? 0 : 1,
        duration: reduce ? 0.3 : 1.4,
        ease: 'power2.inOut',
        scrollTrigger: { trigger: '.speaker', start: 'top 70%', once: true },
      })

      // Banda: los canales entran escalonados y sus medidores suben
      gsap.from('.channel', {
        opacity: 0,
        y,
        stagger: 0.08,
        duration: reduce ? 0.3 : 0.8,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.band', start: 'top 80%', once: true },
      })
      if (!reduce) {
        gsap.from('.meter i', {
          scaleY: 0.15,
          stagger: { each: 0.03, from: 'start' },
          duration: 0.6,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.band', start: 'top 80%', once: true },
        })

        // Medidores "en vivo": cada canal sube y baja como un VU con audio real
        const levels = gsap.utils.toArray<HTMLElement>('.meter__mask').map((m) =>
          gsap.to(m, {
            scaleY: () => gsap.utils.random(0.05, 0.7),
            duration: () => gsap.utils.random(0.12, 0.32),
            ease: 'power1.inOut',
            repeat: -1,
            repeatRefresh: true,
            paused: true,
          }),
        )
        ScrollTrigger.create({
          trigger: '.band',
          onToggle: ({ isActive }) => levels.forEach((t) => (isActive ? t.play() : t.pause())),
        })
      }

      // Luces del hero y punto "en vivo": solo corren mientras la sección está en pantalla
      for (const sel of ['.hero', '.speaker']) {
        ScrollTrigger.create({ trigger: sel, toggleClass: 'is-live' })
      }

      // Línea de tiempo de Edwin: la línea se traza de 1992 a hoy y los hitos aparecen en orden
      gsap
        .timeline({ scrollTrigger: { trigger: '.timeline', start: 'top 85%', once: true } })
        .from('.timeline__line', { scaleX: 0, duration: reduce ? 0.3 : 1.2, ease: 'power2.inOut' })
        .from('.timeline__item', { opacity: 0, y: reduce ? 0 : 12, stagger: 0.35, duration: 0.6, ease: 'expo.out' }, 0.1)
    },
  )
}

onMounted(() => {
  captureFbParams()
  window.addEventListener('scroll', onScroll, { passive: true })
  // /?editar=1 (desde "Corregir mis datos") reabre el registro con lo guardado
  if (route.query.editar) modalOpen.value = true
  animate()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  mm?.revert()
})
</script>

<template>
  <div ref="root" class="landing">
    <header class="topbar">
      <div class="wrap topbar__inner">
        <BrandLogo />
        <CountdownTimer />
      </div>
    </header>

    <!-- 1 · HERO -->
    <section class="hero" aria-labelledby="hero-title">
      <!-- Rig de luces: tres cabezas móviles barriendo el escenario -->
      <div class="rig" aria-hidden="true">
        <span v-for="n in 3" :key="n" class="rig__beam"></span>
      </div>
      <div class="wrap hero__inner">
        <div class="hero__copy">
          <h1 id="hero-title" class="hero__title">
            <span data-hero>{{ H.headline }}</span>
            <span class="hero__accent" data-hero>{{ H.headlineAccent }}</span>
          </h1>
          <p class="hero__sub" data-hero>{{ H.sub }}</p>
          <div class="hero__cta" data-hero>
            <button type="button" class="btn btn--lg" data-cta="registro" @click="openModal">
              <i class="fa-solid fa-play" aria-hidden="true"></i> {{ H.cta }}
            </button>
            <p class="hero__note"><i class="fa-solid fa-lock" aria-hidden="true"></i> {{ H.ctaNote }}</p>
          </div>
        </div>

        <button type="button" class="vsl" data-cta="registro" aria-label="Ver el video completo" @click="openModal">
          <img
            v-if="poster"
            class="vsl__poster"
            :src="poster"
            alt=""
            fetchpriority="high"
            decoding="async"
            @error="onPosterError"
          />
          <template v-else>
            <span class="vsl__beam vsl__beam--l" aria-hidden="true"></span>
            <span class="vsl__beam vsl__beam--r" aria-hidden="true"></span>
            <OrbitMark class="vsl__orbit" />
          </template>
          <span class="vsl__play" aria-hidden="true"><i class="fa-solid fa-play"></i></span>
          <span class="vsl__caption">
            <strong>{{ PERSON_NAME }}</strong>
            <span>{{ H.videoCaption }}</span>
          </span>
        </button>
      </div>
    </section>

    <!-- 2 · BANDA: los cuatro canales -->
    <section class="band" aria-labelledby="band-title">
      <div class="wrap">
        <h2 id="band-title" class="band__title">{{ LANDING.pillars.title }}</h2>
        <ol class="band__channels" role="list">
          <li v-for="(p, i) in LANDING.pillars.items" :key="p.ch" class="channel">
            <span class="meter" aria-hidden="true">
              <i v-for="n in 8" :key="n" :class="{ hot: n > 6 - (i % 2) }"></i>
              <b class="meter__mask"></b>
            </span>
            <div>
              <span class="channel__ch">{{ p.ch }}</span>
              <h3 class="channel__title">{{ p.title }}</h3>
              <p class="channel__text">{{ p.text }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- 3 · CÓMO TRABAJAMOS -->
    <ProcessSection @cta="openModal" />

    <!-- 4 · QUIÉN HABLA -->
    <section class="speaker" aria-labelledby="speaker-title">
      <div class="wrap speaker__inner">
        <div class="speaker__mark" aria-hidden="true">
          <OrbitMark class="speaker__orbit" />
          <span class="speaker__initials">ES</span>
        </div>
        <div class="speaker__copy">
          <h2 id="speaker-title" class="speaker__title">{{ S.title }}</h2>
          <blockquote class="speaker__quote">{{ S.text }}</blockquote>
          <div class="timeline">
            <span class="timeline__line" aria-hidden="true"></span>
            <ol class="timeline__list" role="list">
              <li v-for="s in S.stats" :key="s.value" class="timeline__item">
                <span class="timeline__year">{{ s.value }}</span>
                <span class="timeline__text">{{ s.label }}</span>
              </li>
            </ol>
          </div>
          <p class="speaker__budget">
            <i class="fa-solid fa-circle-info" aria-hidden="true"></i>{{ S.budget }}
          </p>
          <div>
            <button type="button" class="btn btn--lg" data-cta="registro" @click="openModal">
              <i class="fa-solid fa-play" aria-hidden="true"></i> {{ S.cta }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <SiteFooter :disclaimer="LANDING.disclaimer" />

    <!-- CTA fijo en celular -->
    <Transition name="sticky">
      <div v-if="showSticky && !modalOpen" class="sticky" role="region" aria-label="Ver el video">
        <div class="sticky__copy">
          <strong>{{ LANDING.sticky.title }}</strong>
          <span>{{ LANDING.sticky.sub }}</span>
        </div>
        <button type="button" class="btn" data-cta="registro" @click="openModal">
          {{ LANDING.sticky.cta }} <i class="fa-solid fa-play" aria-hidden="true"></i>
        </button>
      </div>
    </Transition>

    <RegistrationModal :open="modalOpen" @close="modalOpen = false" />
  </div>
</template>

<style scoped lang="scss">
.topbar {
  position: sticky;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid $line;
  background: rgba($surface, 0.92);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);

  &__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 64px;
  }
}

// ── 1 · Hero ──────────────────────────────────────────────────────────────────
.hero {
  position: relative;
  overflow: hidden;
  padding: 56px 0 72px;
  background:
    radial-gradient(ellipse 60% 70% at 85% 0%, rgba($primary, 0.22), transparent 70%),
    $surface-dark;
  color: $ink-on-dark;

  &__inner {
    position: relative;
    display: grid;
    grid-template-columns: 1fr 1.05fr;
    gap: 48px;
    align-items: center;

    @media (max-width: 900px) {
      grid-template-columns: 1fr;
      gap: 32px;
    }
  }


  &__title {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: clamp(2.4rem, 5.4vw, 4rem);
    text-transform: uppercase;

    span {
      display: block;
    }
  }

  &__accent {
    color: #ff4d5e; // rojo de marca aclarado: 4.5:1 sobre el negro
    font-size: 0.62em;
    line-height: 1.1;
  }

  &__sub {
    max-width: 540px;
    margin: 20px 0 28px;
    color: $ink-on-dark-muted;
    font-size: 1.1rem;
  }

  &__cta {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  &__note {
    color: $ink-on-dark-muted;
    font-size: 0.85rem;
  }
}

// Rig de luces: cabezas móviles colgadas del techo que barren despacio (solo transform)
.rig {
  position: absolute;
  inset: 0;
  pointer-events: none;

  &__beam {
    position: absolute;
    top: -40px;
    width: 260px;
    height: 120%;
    margin-left: -130px;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.13), rgba(255, 255, 255, 0.04) 55%, transparent 85%);
    clip-path: polygon(47% 0, 53% 0, 100% 100%, 0 100%);
    transform: rotate(var(--from));
    transform-origin: 50% 0;

    &:nth-child(1) {
      left: 12%;
      --from: -22deg;
      --to: 14deg;
    }
    &:nth-child(2) {
      left: 50%;
      --from: 18deg;
      --to: -18deg;
      background: linear-gradient(180deg, rgba($primary, 0.32), rgba($primary, 0.08) 55%, transparent 85%);
    }
    &:nth-child(3) {
      left: 88%;
      --from: 22deg;
      --to: -14deg;
    }
  }
}
.is-live .rig__beam {
  animation: sweep 7s ease-in-out infinite alternate;

  &:nth-child(2) {
    animation-duration: 9s;
    animation-delay: -3s;
  }
  &:nth-child(3) {
    animation-duration: 8s;
    animation-delay: -5s;
  }
}
@keyframes sweep {
  to {
    transform: rotate(var(--to));
  }
}
@keyframes on-air {
  from {
    opacity: 0.9;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(2.6);
  }
}
@media (prefers-reduced-motion: reduce) {
  .is-live .rig__beam,
  .is-live .timeline__item:last-child::after {
    animation: none;
  }
}

.vsl {
  position: relative;
  display: grid;
  width: 100%;
  aspect-ratio: 16 / 9;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: $radius-lg;
  background: radial-gradient(ellipse at 50% 120%, #2a1216, #08080a 70%);
  color: $ink-on-dark;
  cursor: pointer;
  font: inherit;
  overflow: hidden;
  place-items: center;

  > * {
    grid-area: 1 / 1;
  }

  &__poster {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.85;
  }

  // Haces de luz de escenario
  &__beam {
    position: absolute;
    top: -20%;
    width: 38%;
    height: 140%;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.16), transparent 75%);
    clip-path: polygon(45% 0, 55% 0, 100% 100%, 0 100%);
    opacity: 0.6;

    &--l {
      left: 8%;
      transform: rotate(-18deg);
    }
    &--r {
      right: 8%;
      transform: rotate(18deg);
    }
  }

  &__orbit {
    width: 78%;
  }

  &__play {
    position: relative;
    display: grid;
    place-items: center;
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: $primary;
    color: $on-primary;
    font-size: 1.6rem;
    box-shadow: 0 0 0 10px rgba($primary, 0.22);
    transition: transform 0.2s $ease-out;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover &__play {
      transform: scale(1.06);
    }
  }
  &:active &__play {
    transform: scale(0.97);
  }

  &__caption {
    position: absolute;
    left: 18px;
    bottom: 14px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    font-size: 0.85rem;
    color: $ink-on-dark-muted;

    strong {
      color: $ink-on-dark;
      font-size: 1rem;
    }
  }
}

// ── 2 · Banda ─────────────────────────────────────────────────────────────────
.band {
  padding: 64px 0;
  background: $primary;
  color: $on-primary;

  &__title {
    max-width: 680px;
    font-size: clamp(2rem, 5vw, 3rem);
    text-transform: uppercase;
  }

  &__channels {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    margin: 36px 0 0;
    padding: 0;
    border-top: 1px solid rgba(255, 255, 255, 0.35);
    list-style: none;

    @media (max-width: 900px) {
      grid-template-columns: repeat(2, 1fr);
    }
    @media (max-width: 520px) {
      grid-template-columns: 1fr;
    }
  }
}

.channel {
  display: flex;
  gap: 16px;
  padding: 24px 20px 8px 0;

  & + & {
    padding-left: 20px;
    border-left: 1px solid rgba(255, 255, 255, 0.35);
  }

  @media (max-width: 900px) {
    &:nth-child(3) {
      padding-left: 0;
      border-left: 0;
    }
  }
  @media (max-width: 520px) {
    & + & {
      padding-left: 0;
      border-left: 0;
      border-top: 1px solid rgba(255, 255, 255, 0.35);
    }
  }

  &__ch {
    font-family: $font-mono;
    font-size: 0.75rem;
    opacity: 0.85;
  }
  &__title {
    margin: 4px 0 6px;
    font-size: 1.5rem;
  }
  &__text {
    font-size: 0.95rem;
    opacity: 0.92;
  }
}

.meter {
  position: relative;
  display: flex;

  // Tapa del color de la banda: al encogerse deja ver más barras (nivel de audio)
  &__mask {
    position: absolute;
    inset: 0;
    background: $primary;
    transform: scaleY(0);
    transform-origin: top;
  }
  flex-direction: column-reverse;
  gap: 3px;
  padding-top: 4px;

  i {
    display: block;
    width: 10px;
    height: 6px;
    border-radius: 1px;
    background: rgba(255, 255, 255, 0.85);
    transform-origin: bottom;

    &.hot {
      background: #1b0a0d;
    }
  }
}

// ── 4 · Quién habla ───────────────────────────────────────────────────────────
.speaker {
  padding: 96px 0;
  background: $surface-dark;
  color: $ink-on-dark;

  &__inner {
    display: grid;
    grid-template-columns: 0.8fr 1.2fr;
    gap: 56px;
    align-items: center;

    @media (max-width: 900px) {
      grid-template-columns: 1fr;
      gap: 24px;
    }
  }

  &__mark {
    position: relative;
    display: grid;
    place-items: center;

    @media (max-width: 900px) {
      max-width: 280px;
    }
  }
  &__orbit {
    width: 100%;
  }
  &__initials {
    position: absolute;
    font-family: $font-display;
    font-size: clamp(4rem, 12vw, 8rem);
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  &__title {
    font-size: clamp(2rem, 5vw, 3rem);
    text-transform: uppercase;
  }

  &__quote {
    position: relative;
    margin: 24px 0 0;
    padding-top: 28px;
    font-size: clamp(1.25rem, 2.6vw, 1.6rem);
    line-height: 1.35;
    text-wrap: pretty;

    &::before {
      content: '“';
      position: absolute;
      top: -18px;
      left: -4px;
      color: $primary;
      font-family: $font-display;
      font-size: 4.5rem;
      line-height: 1;
    }
  }

  &__budget {
    display: flex;
    gap: 12px;
    max-width: 600px;
    margin: 28px 0 32px;
    padding: 16px 18px;
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: $radius-md;
    color: $ink-on-dark-muted;

    i {
      margin-top: 5px;
      color: #ff4d5e;
    }
  }
}

.timeline {
  position: relative;
  margin: 36px 0 0;

  // La línea que une los años (GSAP la traza de izquierda a derecha)
  &__line {
    position: absolute;
    top: 6px;
    right: 0;
    left: 0;
    height: 2px;
    background: linear-gradient(90deg, rgba(255, 255, 255, 0.22), $primary);
    transform-origin: left;

    @media (max-width: 520px) {
      display: none;
    }
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    margin: 0;
    padding: 0;
    list-style: none;

    @media (max-width: 520px) {
      grid-template-columns: 1fr;
    }
  }

  &__item {
    position: relative;
    padding-top: 26px;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 13px;
      height: 13px;
      border: 2px solid $primary;
      border-radius: 50%;
      background: $surface-dark;
    }
    &:last-child::before {
      background: $primary;
    }
    // "Hoy" late como el punto rojo de "en vivo" de una consola
    &:last-child::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 13px;
      height: 13px;
      border: 2px solid $primary;
      border-radius: 50%;
      opacity: 0;
    }
  }
  .is-live &__item:last-child::after {
    animation: on-air 1.8s $ease-out infinite;
  }
  &__year {
    display: block;
    font-family: $font-display;
    font-size: 2.4rem;
    font-weight: 700;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }
  &__text {
    display: block;
    margin-top: 6px;
    color: $ink-on-dark-muted;
    font-size: 0.9rem;
  }
}

// ── CTA fijo ──────────────────────────────────────────────────────────────────
.sticky {
  position: fixed;
  right: 12px;
  bottom: calc(12px + env(safe-area-inset-bottom));
  left: 12px;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 10px 10px 16px;
  border: 1px solid $line;
  border-radius: $radius-md;
  background: $raised;
  box-shadow: $shadow-modal;

  &__copy {
    display: flex;
    flex-direction: column;
    min-width: 0;
    font-size: 0.8rem;
    color: $ink-muted;

    strong {
      overflow: hidden;
      color: $ink;
      font-size: 0.9rem;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  .btn {
    flex: none;
  }

  @media (min-width: 900px) {
    right: auto;
    left: 50%;
    width: 560px;
    transform: translateX(-50%);
  }
}

.sticky-enter-active,
.sticky-leave-active {
  transition:
    opacity 0.2s ease,
    translate 0.2s $ease-out;
}
.sticky-enter-from,
.sticky-leave-to {
  opacity: 0;
  translate: 0 12px;
}
</style>
