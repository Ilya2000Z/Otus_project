<template>
  <VApp>
    <RouterView v-slot="{ Component, route }">
      <Transition name="page" mode="out-in">
        <component :is="Component" :key="route.path" />
      </Transition>
    </RouterView>
  </VApp>
</template>

<script setup lang="ts">
import { useSettingsStore } from '@/store'
import { useTheme } from 'vuetify'
import { watch } from 'vue'

const settingsStore = useSettingsStore()
const theme = useTheme()

watch(
  () => settingsStore.settings.darkMode,
  (dark) => {
    theme.global.name.value = dark ? 'dark' : 'light'
  },
  { immediate: true }
)
</script>

<style scoped>
.page-enter-active,
.page-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.page-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.page-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
