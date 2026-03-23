<template>
  <VApp>
    <VMain>
      <VContainer class="fill-height d-flex flex-column align-center justify-center">
        <h1 class="text-h3 mb-2">404</h1>
        <p class="text-body-large text-medium-emphasis mb-4">Страница не найдена</p>
        <VBtn color="primary" :to="{ name: 'dashboard' }">На главную</VBtn>
      </VContainer>
    </VMain>
  </VApp>
</template>

<script setup lang="ts">
</script>
