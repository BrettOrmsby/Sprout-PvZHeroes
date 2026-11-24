<template>
  <div class="summary-container">
    <Card
      v-for="i in titles.length"
      :key="i"
      @click="() => click(i)"
      :class="{ clickable: type === 'hero' }"
    >
      <template #title>
        <img v-if="type === 'hero'" :src="getHero(titles[i - 1]).image" :alt="titles[i - 1]" />
        <img
          v-if="type === 'class'"
          :src="`https://res.cloudinary.com/datxpws7h/image/upload/v1776647713/images/classes/${titles[i - 1]}.png`"
          :alt="titles[i - 1]"
        />
        <Badge
          v-if="type === 'rarity'"
          :value="titles[i - 1].toString()[0]"
          :class="titles[i - 1].toLowerCase()"
          v-tooltip.top="titles[i - 1]"
        />
        <Badge
          v-if="type === 'number'"
          style="
            --rarity-background: var(--p-primary-400);
            border-radius: var(--p-border-radius-md);
          "
          :value="titles[i - 1]"
        />
      </template>
      <template #content>
        {{ format(values[i - 1]) }}
      </template>
    </Card>
    <div class="year">
      {{ year }}
    </div>
  </div>
</template>

<script lang="ts" setup>
import { Card, Badge } from 'primevue'
import getHero from '@/lib/getHero'
import { useStatesStore } from '@/store/states'

interface Props {
  titles: string[]
  values: (number | string)[]
  type: 'hero' | 'class' | 'rarity' | 'number'
  year: string
}
const props = defineProps<Props>()

const format = (value: number | string) => {
  if (typeof value === 'string') return value
  return value.toFixed(2)
}

const states = useStatesStore()
const openHeroModal = (hero: string) => {
  states.heroModal.hero = hero
  states.heroModal.show = true
}

const click = (i: number) => {
  if (props.type === 'hero') {
    openHeroModal(props.titles[i - 1] as string)
  }
}
</script>

<style scoped>
.summary-container {
  display: flex;
  gap: var(--inline-space);
  align-items: stretch;
  width: 100%;
  position: relative;
}

.year {
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  color: var(--p-primary-400);
  position: sticky;
  right: 0;
  background-color: var(--p-card-background);
  padding: var(--inline-space);
  border: 1px solid var(--p-content-border-color);
  border-radius: var(--p-border-radius-md) 0 0 var(--p-border-radius-md);
}

.p-card {
  width: 100px;
  height: fit-content;
  text-align: center;
  border: 1px solid var(--p-content-border-color);
  transition-duration: var(--p-transition-duration);
}

.clickable {
  cursor: pointer;
}

:deep(.p-card-body) {
  padding: var(--inline-space);
}

:deep(.p-card img) {
  width: 50px;
}
.p-badge {
  background: var(--rarity-background);
  width: 50px;
  height: 50px;
  font-size: 1.5rem;
}

.p-card:hover {
  border: 1px solid var(--p-primary-400);
}
</style>
