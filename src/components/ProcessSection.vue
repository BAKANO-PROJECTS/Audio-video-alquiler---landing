<script setup lang="ts">
// "Así trabajamos un evento corporativo" (Fase 4 del VSL): una etapa a la vez, con un visual que
// explica cada una. Pestañas accesibles (tablist, flechas ←/→, Inicio/Fin).
import { computed, ref } from 'vue'
import { LANDING } from '@/content/copy'

defineEmits<{ cta: [] }>()

const P = LANDING.process
const active = ref(0)
const step = computed(() => P.steps[active.value]!)
const tabs = ref<HTMLButtonElement[]>([])

function select(i: number, focus = false) {
  active.value = (i + P.steps.length) % P.steps.length
  if (focus) tabs.value[active.value]?.focus()
}

function onKey(e: KeyboardEvent) {
  const map: Record<string, number> = {
    ArrowRight: active.value + 1,
    ArrowLeft: active.value - 1,
    Home: 0,
    End: P.steps.length - 1,
  }
  if (!(e.key in map)) return
  e.preventDefault()
  select(map[e.key]!, true)
}

// Visuales (ilustración, no datos): lo que se pregunta, el plano del salón, la propuesta y la jornada
const asks = ['Días y horas', 'Número de asistentes', 'Agenda', 'Ponencias simultáneas', 'Transmisión en vivo', 'Traducción']
const quote = [
  { group: 'Equipos', items: ['Audio', 'Video y pantallas', 'Iluminación', 'Escenario'] },
  { group: 'Personal técnico', items: ['Operador de audio', 'Operador de video', 'Técnico de iluminación', 'Coordinador del evento'] },
]
const moment = ref(0)
</script>

<template>
  <section class="process" aria-labelledby="process-title">
    <div class="wrap">
      <header class="process__head">
        <h2 id="process-title" class="process__title">{{ P.title }}</h2>
        <p class="process__sub">{{ P.sub }}</p>
      </header>

      <div class="tabs" role="tablist" aria-label="Etapas del proceso" @keydown="onKey">
        <button
          v-for="(s, i) in P.steps"
          :id="`tab-${i}`"
          :key="s.tab"
          ref="tabs"
          type="button"
          role="tab"
          class="tabs__tab"
          :class="{ 'is-active': i === active }"
          :aria-selected="i === active"
          :aria-controls="`panel-${i}`"
          :tabindex="i === active ? 0 : -1"
          @click="select(i)"
        >
          <span class="tabs__num">{{ String(i + 1).padStart(2, '0') }}</span>
          <span class="tabs__label">{{ s.tab }}</span>
        </button>
      </div>

      <div
        :id="`panel-${active}`"
        class="panel"
        role="tabpanel"
        :aria-labelledby="`tab-${active}`"
        tabindex="0"
       
      >
        <Transition name="swap" mode="out-in">
          <div :key="active" class="panel__grid">
            <!-- Visual -->
            <div class="visual" aria-hidden="true">
              <ul v-if="active === 0" class="sheet" role="list">
                <li class="sheet__head">Lo que necesitamos entender</li>
                <li v-for="(a, i) in asks" :key="a" class="sheet__row" :style="{ '--i': i }">
                  <i class="fa-solid fa-check"></i>{{ a }}
                </li>
              </ul>

              <svg v-else-if="active === 1" class="plan" viewBox="0 0 360 260">
                <rect class="plan__room" x="20" y="20" width="320" height="220" rx="4" />
                <rect class="plan__stage" x="110" y="32" width="140" height="44" rx="2" />
                <text x="180" y="59" class="plan__label plan__label--on">Escenario</text>
                <rect class="plan__screen" x="40" y="40" width="52" height="8" />
                <rect class="plan__screen" x="268" y="40" width="52" height="8" />
                <text x="66" y="64" class="plan__label">Pantalla</text>
                <text x="294" y="64" class="plan__label">Pantalla</text>
                <circle class="plan__spk" cx="100" cy="100" r="9" />
                <circle class="plan__spk" cx="260" cy="100" r="9" />
                <text x="100" y="124" class="plan__label">Audio</text>
                <text x="260" y="124" class="plan__label">Audio</text>
                <g class="plan__seats">
                  <rect v-for="n in 24" :key="n" :x="96 + ((n - 1) % 8) * 22" :y="146 + Math.floor((n - 1) / 8) * 18" width="14" height="10" rx="2" />
                </g>
                <path class="plan__beam" d="M60 228 L130 80 M300 228 L230 80" />
                <text x="60" y="222" class="plan__label">Iluminación</text>
                <path class="plan__dim" d="M20 252 H340 M20 247 V257 M340 247 V257" />
                <text x="180" y="250" class="plan__label plan__label--dim">medidas del salón</text>
              </svg>

              <div v-else-if="active === 2" class="quote">
                <div v-for="g in quote" :key="g.group" class="quote__group">
                  <p class="quote__title">{{ g.group }}</p>
                  <p v-for="it in g.items" :key="it" class="quote__row">
                    <span>{{ it }}</span><span class="quote__dots"></span><i class="fa-solid fa-check"></i>
                  </p>
                </div>
              </div>

              <div v-else class="day">
                <p class="day__head">Una jornada normal de congreso</p>
                <div class="day__track">
                  <span class="day__head-line" :style="{ transform: `translateX(${moment * 100}%)` }"></span>
                </div>
                <p class="day__text">{{ P.day[moment]!.text }}</p>
              </div>
            </div>

            <!-- Texto -->
            <div class="copy">
              <h3 class="copy__title">{{ step.title }}</h3>
              <ul class="copy__chips" role="list">
                <li v-for="c in step.chips" :key="c">{{ c }}</li>
              </ul>
              <p class="copy__text">{{ step.text }}</p>
              <ul class="copy__points" role="list">
                <li v-for="p in step.points" :key="p"><i class="fa-solid fa-check" aria-hidden="true"></i>{{ p }}</li>
              </ul>
              <div v-if="active === 3" class="moments" role="group" aria-label="Momentos de la jornada">
                <button
                  v-for="(m, i) in P.day"
                  :key="m.time"
                  type="button"
                  class="moments__btn"
                  :aria-pressed="i === moment"
                  @click="moment = i"
                >
                  {{ m.time }}
                </button>
              </div>
            </div>
          </div>
        </Transition>
      </div>

      <div class="process__cta">
        <button type="button" class="btn btn--lg" data-cta="registro" @click="$emit('cta')">
          <i class="fa-solid fa-play" aria-hidden="true"></i> {{ P.cta }}
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.process {
  padding: 88px 0;

  &__head {
    max-width: 640px;
    margin-bottom: 32px;
  }
  &__title {
    font-size: clamp(2.25rem, 6vw, 3.5rem);
    text-transform: uppercase;
  }
  &__sub {
    margin-top: 8px;
    color: $ink-muted;
    font-size: 1.1rem;
  }
  &__cta {
    margin-top: 40px;
  }
}

.tabs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-bottom: 1px solid $line;

  @media (max-width: 720px) {
    grid-template-columns: repeat(2, 1fr);
  }

  &__tab {
    position: relative;
    display: flex;
    align-items: baseline;
    gap: 10px;
    min-height: 56px;
    padding: 12px 8px;
    border: 0;
    background: none;
    color: $ink-muted;
    cursor: pointer;
    font: inherit;
    font-weight: 600;
    text-align: left;
    transition: color 0.2s ease;

    &::after {
      content: '';
      position: absolute;
      right: 0;
      bottom: -1px;
      left: 0;
      height: 3px;
      background: $primary;
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.25s $ease-out;
    }

    &.is-active {
      color: $ink;
      &::after {
        transform: scaleX(1);
      }
    }

    @media (hover: hover) and (pointer: fine) {
      &:hover {
        color: $ink;
      }
    }
  }

  &__num {
    font-family: $font-mono;
    font-size: 0.8rem;
    color: $primary;
  }
}

.panel {
  margin-top: 28px;
  border-radius: $radius-lg;
  outline-offset: 4px;

  &__grid {
    display: grid;
    grid-template-columns: 1.05fr 1fr;
    gap: 40px;
    align-items: center;

    @media (max-width: 860px) {
      grid-template-columns: 1fr;
      gap: 24px;
    }
  }
}

.swap-enter-active,
.swap-leave-active {
  transition:
    opacity 0.22s $ease-out,
    transform 0.22s $ease-out;
}
.swap-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.swap-leave-to {
  opacity: 0;
}

// ── Visuales ──────────────────────────────────────────────────────────────────
.visual {
  display: grid;
  min-height: 300px;
  padding: 28px;
  border-radius: $radius-lg;
  background: $surface-dark;
  color: $ink-on-dark;
  place-items: center;
}

.sheet {
  width: 100%;
  max-width: 340px;
  margin: 0;
  padding: 0;
  list-style: none;

  &__head {
    margin-bottom: 12px;
    font-family: $font-mono;
    font-size: 0.75rem;
    letter-spacing: 0.06em;
    color: $ink-on-dark-muted;
    text-transform: uppercase;
  }
  &__row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    animation: tick 0.4s $ease-out both;
    animation-delay: calc(var(--i) * 70ms);

    i {
      color: $primary;
    }
  }
}

@keyframes tick {
  from {
    opacity: 0;
    transform: translateX(-8px);
  }
}

.plan {
  width: 100%;
  max-width: 420px;

  &__room {
    fill: none;
    stroke: rgba(255, 255, 255, 0.35);
    stroke-width: 1.5;
  }
  &__stage {
    fill: $primary;
  }
  &__screen {
    fill: $ink-on-dark;
  }
  &__spk {
    fill: none;
    stroke: $ink-on-dark;
    stroke-width: 2;
  }
  &__seats rect {
    fill: rgba(255, 255, 255, 0.16);
  }
  &__beam {
    stroke: rgba($primary, 0.7);
    stroke-width: 1.5;
    stroke-dasharray: 4 4;
  }
  &__dim {
    stroke: rgba(255, 255, 255, 0.45);
    stroke-width: 1;
    fill: none;
  }
  &__label {
    fill: $ink-on-dark-muted;
    font-family: $font-mono;
    font-size: 11px;
    text-anchor: middle;

    &--on {
      fill: #fff;
      font-weight: 500;
    }
    &--dim {
      paint-order: stroke;
      stroke: $surface-dark;
      stroke-width: 6px;
    }
  }
}

.quote {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  width: 100%;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }

  &__title {
    margin-bottom: 8px;
    font-family: $font-mono;
    font-size: 0.75rem;
    letter-spacing: 0.06em;
    color: $ink-on-dark-muted;
    text-transform: uppercase;
  }
  &__row {
    display: flex;
    align-items: baseline;
    gap: 8px;
    padding: 6px 0;
    font-size: 0.95rem;

    i {
      color: $primary;
      font-size: 0.8rem;
    }
  }
  &__dots {
    flex: 1;
    border-bottom: 1px dotted rgba(255, 255, 255, 0.3);
  }
}

.day {
  width: 100%;
  max-width: 380px;

  &__head {
    font-family: $font-mono;
    font-size: 0.75rem;
    letter-spacing: 0.06em;
    color: $ink-on-dark-muted;
    text-transform: uppercase;
  }
  &__track {
    position: relative;
    height: 10px;
    margin: 20px 0 24px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.12);
    overflow: hidden;
  }
  &__head-line {
    position: absolute;
    inset: 0 auto 0 0;
    width: 25%;
    border-radius: 999px;
    background: $primary;
    transition: transform 0.3s $ease-out;
  }
  &__text {
    font-family: $font-display;
    font-size: 1.75rem;
    font-weight: 600;
    line-height: 1.15;
    text-wrap: balance;
  }
}

// ── Texto ─────────────────────────────────────────────────────────────────────
.copy {
  &__title {
    font-size: clamp(1.75rem, 4vw, 2.4rem);
  }
  &__chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 14px 0 16px;
    padding: 0;
    list-style: none;

    li {
      padding: 4px 10px;
      border-radius: $radius-sm;
      background: $primary-soft;
      color: $primary-hover;
      font-size: 0.85rem;
      font-weight: 600;
    }
  }
  &__text {
    font-size: 1.1rem;
  }
  &__points {
    display: grid;
    gap: 10px;
    margin: 18px 0 0;
    padding: 0;
    list-style: none;

    li {
      display: flex;
      gap: 10px;
      color: $ink-muted;
    }
    i {
      margin-top: 6px;
      color: $primary;
      font-size: 0.8rem;
    }
  }
}

.moments {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;

  &__btn {
    min-height: 44px;
    padding: 0 16px;
    border: 1px solid $line;
    border-radius: $radius-sm;
    background: $raised;
    color: $ink;
    cursor: pointer;
    font: inherit;
    font-weight: 600;
    transition:
      background-color 0.15s ease,
      color 0.15s ease;

    &[aria-pressed='true'] {
      border-color: $ink;
      background: $ink;
      color: $ink-on-dark;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .sheet__row {
    animation: none;
  }
  .swap-enter-from {
    transform: none;
  }
  .day__head-line,
  .tabs__tab::after {
    transition-duration: 0.01ms;
  }
}
</style>
