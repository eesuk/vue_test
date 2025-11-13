<template>
  <v-app>
    <v-main>
      <v-container class="justify-center">
        <v-row>
          <span>Список организаций</span>
          <v-spacer></v-spacer>

          <router-link :to="{ path: '/post_org' }">
            <v-btn color="green" variant="outlined"> + Добавить </v-btn>
          </router-link>
        </v-row>

        <TitleRows :sort="selectedSort"></TitleRows>
        <DatasRows v-for="data in datas" :data="data" :key="data.id"></DatasRows>
      </v-container>

      <div class="d-flex justify-center mt-10">
        <Dropdown :changeSize="changeSize"></Dropdown>
        <Pagination></Pagination>
      </div>
    </v-main>
  </v-app>
</template>

<script setup>
import { onMounted, watch } from 'vue'
import { storeToRefs } from 'pinia'

import TitleRows from '@/components/TitleRows.vue'
import DatasRows from '@/components/DatasRows.vue'
import Dropdown from '@/components/Dropdown.vue'
import Pagination from '@/components/Pagination.vue'

import { useDataStore } from '@/stores/dataStore'
const dataStore = useDataStore()
const { datas, pageSize, selectedSort } = storeToRefs(dataStore)
const { getDatas } = dataStore

onMounted(() => {
  getDatas()
})

watch([pageSize, selectedSort.value], () => {
  getDatas()
})

const changeSize = (size) => {
  pageSize.value = size
}
</script>
