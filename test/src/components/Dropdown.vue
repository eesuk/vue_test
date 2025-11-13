<template>
  <v-menu>
    <template v-slot:activator="{ props }">
      <v-btn v-bind="props"> Выбрать размер </v-btn>
    </template>

    <v-list>
      <v-list-item
        class="text-center"
        v-for="(pageSizeTitle, index) in pageSizesList"
        :key="index"
        :value="pageSizeTitle"
        @click="changeSize(pageSizeTitle)"
      >
        <v-list-item-title>{{ pageSizeTitle }}</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script setup>
import { defineProps } from 'vue'

const props = defineProps({
  changeSize: Function,
})

const pageSizesList = [1, 5, 10, 15]
</script>
