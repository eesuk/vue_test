<template>
  <v-row class="border-b" style="min-height: 100px">
    <v-col cols="1">
      {{ data.id }}
    </v-col>
    <v-col cols="5">
      {{ data.name }}
    </v-col>
    <v-col>
      <v-chip v-if="data.is_active" color="green"> Да </v-chip>
      <v-chip v-else color="red"> Нет </v-chip>
    </v-col>
    <v-col>
      <svg-icon type="mdi" :path="mdiDelete" color="red" @click="deleteData(data.id)"></svg-icon>
    </v-col>
  </v-row>
</template>

<script setup>
import SvgIcon from '@jamescoyle/vue-icon'
import { mdiDelete } from '@mdi/js'
import { defineProps } from 'vue'

import { useDataStore } from '@/stores/dataStore'
const dataStore = useDataStore()
const { deleteData } = dataStore

const props = defineProps({
  data: Object,
})
</script>
