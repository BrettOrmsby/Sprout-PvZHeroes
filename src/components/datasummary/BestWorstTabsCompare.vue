<template>
  <Tabs :value="'All'" scrollable>
    <TabList>
      <Tab
        v-for="className in sortedClasses"
        :key="className"
        :value="className"
        as="div"
        class="class-container"
      >
        <img
          v-if="className !== 'All'"
          class="class"
          :src="
            'https://res.cloudinary.com/datxpws7h/image/upload/v1776647713/images/classes/' +
            className.toLowerCase() +
            '.png'
          "
          :alt="className"
        />
        <span>{{ className }}</span>
      </Tab>
    </TabList>
    <TabPanels>
      <TabPanel v-for="className in Object.keys(fromData)" :key="className" :value="className">
        <div class="best-and-worst-container">
          <h3>{{ year }} - Most Used</h3>
          <CardUsageList :list="fromData[className].best" start-count="low" />
          <h3>{{ to }} - Most Used</h3>
          <CardUsageList :list="toData[className].best" start-count="low" />
          <h3>{{ year }} - Least Used</h3>
          <CardUsageList :list="fromData[className].worst" start-count="high" />
          <h3>{{ to }} - Least Used</h3>
          <CardUsageList :list="toData[className].worst" start-count="high" />
        </div>
      </TabPanel>
    </TabPanels>
  </Tabs>
</template>

<script lang="ts" setup>
import { Tab, TabList, TabPanel, TabPanels, Tabs } from 'primevue'
import CardUsageList from '@/components/datasummary/CardUsageList.vue'
import type { BestAndWorst } from '@/lib/types'

defineProps<{
  year: string
  to: string
  fromData: Record<string, BestAndWorst>
  toData: Record<string, BestAndWorst>
}>()
const sortedClasses = [
  'All',
  'Guardian',
  'Kabloom',
  'Mega-Grow',
  'Smarty',
  'Solar',
  'Beastly',
  'Brainy',
  'Crazy',
  'Hearty',
  'Sneaky',
]
</script>

<style scoped>
.p-tabs {
  margin-top: var(--inline-space);
}
.class-container {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: var(--inline-space);
}
.class {
  height: 1em;
  width: 1em;
}
h3 {
  text-align: center;
}
.p-tabpanels {
  overflow: scroll;
}
.best-and-worst-container h3:first-child {
  margin-top: 0;
}
.card-list-container {
  flex-wrap: nowrap;
  justify-content: flex-start;
  margin: 0 auto;
  max-width: fit-content;
}
</style>
