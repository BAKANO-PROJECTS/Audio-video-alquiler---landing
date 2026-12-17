<script setup lang="ts">
// La órbita roja del logo de Audiovideoalquiler, redibujada en SVG: recurso visual de la landing
// (portada del video, sección de Edwin). La clase .orbit__path la anima GSAP (dibujo del trazo).
</script>

<template>
  <svg class="orbit" viewBox="0 0 400 240" aria-hidden="true" focusable="false">
    <ellipse
      class="orbit__path"
      cx="200"
      cy="120"
      rx="180"
      ry="78"
      transform="rotate(-24 200 120)"
      pathLength="1"
    />
  </svg>
</template>

<style scoped lang="scss">
.orbit {
  display: block;
  overflow: visible;

  &__path {
    fill: none;
    stroke: $primary;
    stroke-width: 5;
    stroke-linecap: round;
    stroke-dasharray: 1;
    stroke-dashoffset: 0;
  }
}
</style>
