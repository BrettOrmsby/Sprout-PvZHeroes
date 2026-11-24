<template>
  <main>
    <CardModal />
    <HeroModal />
    <h1><Repeat />Data Summary Comparing {{ year }} to {{ to }}</h1>
    <template v-if="isLoading">
      <div v-for="index in 3" :key="index">
        <Skeleton class="title-skeleton"></Skeleton>
        <Skeleton class="summary-skeleton"></Skeleton>
      </div>
    </template>
    <Message v-else-if="isLoadError" severity="error">
      Stats comparing {{ year }} to {{ to }} do not exist.
    </Message>
    <template v-else>
      <h2><CircleUser />Hero Usage</h2>
      <div class="year-compare-container">
        <StatSummary
          type="hero"
          :values="formatPercent(fromData.graphs.heroes.all.data.datasets[0].data)"
          :titles="fromData.graphs.heroes.all.data.labels"
          :year="year"
        />
        <StatSummary
          type="hero"
          :values="formatPercent(toData.graphs.heroes.all.data.datasets[0].data)"
          :titles="toData.graphs.heroes.all.data.labels"
          :year="to"
        />
      </div>

      <h2><ShieldQuestion />Class Usage</h2>
      <div class="year-compare-container">
        <StatSummary
          type="class"
          :values="formatPercent(fromData.graphs.classes.all.data.datasets[0].data)"
          :titles="fromData.graphs.classes.all.data.labels"
          :year="year"
        />
        <StatSummary
          type="class"
          :values="formatPercent(toData.graphs.classes.all.data.datasets[0].data)"
          :titles="toData.graphs.classes.all.data.labels"
          :year="to"
        />
      </div>

      <h2><ShieldBan />Average Class Representation in Decks</h2>
      <div class="year-compare-container">
        <StatSummary
          type="class"
          :values="fromData.graphs.classes.cardUsage.data.datasets[0].data"
          :titles="fromData.graphs.classes.cardUsage.data.labels"
          :year="year"
        />
        <StatSummary
          type="class"
          :values="toData.graphs.classes.cardUsage.data.datasets[0].data"
          :titles="toData.graphs.classes.cardUsage.data.labels"
          :year="to"
        />
      </div>

      <h2><ShieldBan />Average Rarities Used</h2>
      <div class="year-compare-container">
        <StatSummary
          type="rarity"
          :values="fromData.graphs.rarity.data.datasets[0].data"
          :titles="fromData.graphs.rarity.data.labels"
          :year="year"
        />
        <StatSummary
          type="rarity"
          :values="toData.graphs.rarity.data.datasets[0].data"
          :titles="toData.graphs.rarity.data.labels"
          :year="to"
        />
      </div>

      <h2><ShieldBan />Average Rarities Used</h2>
      <div class="year-compare-container">
        <StatSummary
          type="rarity"
          :values="fromData.graphs.rarity.data.datasets[0].data"
          :titles="fromData.graphs.rarity.data.labels"
          :year="year"
        />
        <StatSummary
          type="rarity"
          :values="toData.graphs.rarity.data.datasets[0].data"
          :titles="toData.graphs.rarity.data.labels"
          :year="to"
        />
      </div>

      <h2><BarChart2 />Average Deck Cost Curve</h2>
      <div class="year-compare-container">
        <StatSummary
          type="number"
          :values="fromData.graphs.curve.data.datasets[0].data"
          :titles="fromData.graphs.curve.data.labels"
          :year="year"
        />
        <StatSummary
          type="number"
          :values="toData.graphs.curve.data.datasets[0].data"
          :titles="toData.graphs.curve.data.labels"
          :year="to"
        />
      </div>

      <h2><AlignEndHorizontal />Most and Least Used Cards</h2>
      <BestWorstTabsCompare
        :year="year"
        :to="to"
        :from-data="{ All: fromData.bestWorst, ...fromData.bestWorst.classes }"
        :to-data="{ All: toData.bestWorst, ...toData.bestWorst.classes }"
      />
    </template>
  </main>
  <TheFooter />
</template>

<script lang="ts" setup>
import { onMounted, watch, ref } from 'vue'
import { Message, Skeleton } from 'primevue'
import {
  AlignEndHorizontal,
  BarChart2,
  CircleUser,
  Repeat,
  ShieldBan,
  ShieldQuestion,
} from '@lucide/vue'
import TheFooter from '@/components/TheFooter.vue'
import BestWorstTabsCompare from '@/components/datasummary/BestWorstTabsCompare.vue'
import CardModal from '@/components/CardModal.vue'
import StatSummary from '@/components/datasummary/StatSummary.vue'
import type { DataSummary } from '@/lib/types'
import HeroModal from '@/components/HeroModal.vue'

const props = defineProps<{ year: string; to: string }>()
const isLoading = ref(true)
const isLoadError = ref(false)
const fromData = ref<DataSummary>({} as DataSummary)
const toData = ref<DataSummary>({} as DataSummary)

onMounted(loadYearStats)

watch(() => props.year, loadYearStats)

async function loadYearStats() {
  isLoading.value = true
  isLoadError.value = false
  try {
    const modules = import.meta.glob('@/assets/datasummary/*.json')
    const getYearData = async (year: string) => {
      const { default: data } = (await modules[`/src/assets/datasummary/${year}.json`]()) as {
        default: DataSummary
      }
      return data
    }

    fromData.value = await getYearData(props.year)
    toData.value = await getYearData(props.to)
  } catch {
    isLoadError.value = true
  }
  isLoading.value = false
}

const formatPercent = (arr: number[]): string[] => {
  const sum = arr.reduce((sum, n) => sum + n, 0)
  return arr.map((n) => ((n / sum) * 100).toFixed(2) + '%')
}
</script>

<style scoped>
main {
  max-width: 900px;
  margin-left: auto;
  margin-right: auto;
}

h1,
h2 {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--inline-space);
  text-align: center;
}

:is(h1, h2) svg {
  width: 1em;
  height: 1em;
  color: var(--p-primary-400);
  flex-shrink: 0;
}

h1,
h2,
h3 {
  text-align: center;
}
h3 {
  margin-bottom: 0;
}

.title-skeleton {
  height: 2em !important;
  max-width: 300px !important;
  margin: 0 auto;
  border-radius: var(--p-border-radius-xl);
  margin-bottom: var(--inline-space);
}
.summary-skeleton {
  aspect-ratio: 5 / 1;
  width: 100% !important;
  height: 100% !important;
  border-radius: var(--p-border-radius-xl);
  margin-bottom: var(--block-space);
}

.year-compare-container {
  display: flex;
  flex-direction: column;
  gap: var(--inline-space);
  overflow-y: scroll;
  justify-content: flex-start;
  margin: 0 auto;
  max-width: fit-content;
}
</style>
