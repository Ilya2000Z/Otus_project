<template>
  <VCard v-bind="$attrs" class="app-card">
    <VCardTitle v-if="$slots.title || title" class="d-flex align-center">
      <slot name="title">{{ title }}</slot>
    </VCardTitle>
    <VCardText v-if="$slots.default">
      <slot />
    </VCardText>
    <VCardActions v-if="$slots.actions">
      <slot name="actions" />
    </VCardActions>
  </VCard>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string
  }>(),
  { title: '' }
)
</script>

<style scoped>
.app-card :deep(.v-card-title) {
  font-weight: 600;
}
</style>
