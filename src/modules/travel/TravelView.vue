<template>
  <div class="travel-view">
    <VContainer>
      <VRow>
        <VCol cols="12" md="5">
          <TravelForm />
        </VCol>
        <VCol cols="12" md="7">
          <TravelSummary
            :budget="travelStore.budget"
            :transport-cost="travelStore.transportCost"
            :fuel-cost="travelStore.fuelCost"
            :snacks-budget="travelStore.snacksBudget"
            :total-cost="travelStore.totalCost"
            :remaining-budget="travelStore.remainingBudget"
            :is-over-budget="travelStore.isOverBudget"
          />
        </VCol>
      </VRow>
      <VRow v-if="travelStore.route">
        <VCol cols="12" md="6">
          <RouteMap
            :route="travelStore.route"
            :start-city="travelStore.startCity"
            :end-city="travelStore.endCity"
          />
        </VCol>
        <VCol cols="12" md="6">
          <StopsList :stops="travelStore.stops" />
        </VCol>
      </VRow>
      <VRow v-if="travelStore.activities.length">
        <VCol cols="12">
          <ActivitiesList :activities="travelStore.activities" />
        </VCol>
      </VRow>
    </VContainer>
  </div>
</template>

<script setup lang="ts">
import { onMounted, defineAsyncComponent } from 'vue'
import { useTravelStore } from '@/store'
import TravelForm from './components/TravelForm.vue'
import TravelSummary from './components/TravelSummary.vue'

const RouteMap = defineAsyncComponent(() => import('./components/RouteMap.vue'))
const StopsList = defineAsyncComponent(() => import('./components/StopsList.vue'))
const ActivitiesList = defineAsyncComponent(() => import('./components/ActivitiesList.vue'))

const travelStore = useTravelStore()

onMounted(() => {
  travelStore.applyCache()
})
</script>

<style scoped>
.travel-view {
  padding-bottom: 2rem;
}
</style>
