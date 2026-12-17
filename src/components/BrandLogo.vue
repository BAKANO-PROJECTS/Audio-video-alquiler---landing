<script setup lang="ts">
import { BRAND_NAME } from '@/config/funnel'

// Logo del cliente (PNG transparente en Cloudinary, entregado en el formato que pida el navegador)
const LOGO = 'https://res.cloudinary.com/xivqv1l8/image/upload/f_auto,q_auto,w_360/v1795029098/resources/6ae517482abbbffad435c3f5/kzfo5dqrshzxakqlwqzu.png'
</script>

<template>
  <img class="logo" :src="LOGO" :alt="BRAND_NAME" width="140" height="60" />
</template>

<style scoped lang="scss">
.logo {
  display: block;
  width: auto;
  height: 44px;
}
</style>
