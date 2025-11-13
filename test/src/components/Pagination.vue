<template>
  <div>
    <v-pagination
      v-model="selectedPage"
      :length="Math.ceil(datasLength / pageSize)"
      :total-visible="5"
    ></v-pagination>
  </div>
</template>

<script setup>
import { watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useDataStore } from '@/stores/dataStore'
const dataStore = useDataStore()
const { pageSize, selectedPage, datasLength } = storeToRefs(dataStore)
const { getDatas } = dataStore

watch([selectedPage], () => {
  getDatas()
})
</script>
