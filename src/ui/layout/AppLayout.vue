<template>
  <div class="app-layout">
    <AppHeader />
    <VMain class="main-content">
      <VContainer fluid class="py-4 py-md-6">
        <RouterView />
      </VContainer>
    </VMain>
  </div>
</template>

<script setup lang="ts">
import AppHeader from './AppHeader.vue'
</script>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.main-content {
  flex: 1;
}
</style>
