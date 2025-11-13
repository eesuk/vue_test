<template>
  <v-row class="border-b">
    <v-col
      v-for="(title, index) in titlesList"
      :cols="index == 0 ? 1 : 5"
      @click="setStort(title.name)"
    >
      <div class="d-flex">
        <div>
          <svg-icon
            v-if="prop.sort.name == title.name && prop.sort.desc"
            type="mdi"
            :path="mdiArrowDownThin"
          ></svg-icon>
          <svg-icon
            v-else-if="prop.sort.name == title.name && !prop.sort.desc"
            type="mdi"
            :path="mdiArrowUpThin"
          ></svg-icon>
        </div>
        <span>{{ title.title }}</span>
      </div>
    </v-col>
  </v-row>
</template>

<script setup>
import SvgIcon from '@jamescoyle/vue-icon'
import { mdiArrowDownThin } from '@mdi/js'
import { mdiArrowUpThin } from '@mdi/js'

import { useDataStore } from '@/stores/dataStore'
const dataStore = useDataStore()
const { setStort } = dataStore

import { defineProps } from 'vue'
const prop = defineProps({
  sort: Object,
})

const titlesList = [
  { name: 'id', title: 'ID' },
  { name: 'name', title: 'Наименование' },
  { name: 'is_active', title: 'Активен' },
]
</script>
