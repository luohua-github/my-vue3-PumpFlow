<template>
  <div>
    <AppHeader />
    <main class="container">
      <router-view />
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import AppHeader from './components/Header.vue'
import AppFooter from './components/Footer.vue'
</script>
