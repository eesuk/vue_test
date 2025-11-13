<template>
  <v-sheet class="mx-auto" width="1000">
    <v-form fast-fail @submit.prevent="Submit">
      <v-text-field
        v-model="fullName"
        :rules="fullNameRules"
        label="Полное наименование"
      ></v-text-field>

      <v-text-field
        v-model="shortName"
        :rules="shortNameRules"
        label="Краткое наименование"
      ></v-text-field>

      <v-textarea label="Описание" :rules="descriptionRules" v-model="description"> </v-textarea>

      <v-file-input
        v-model="file"
        :rules="fileRules"
        label="Загрузить файл"
        prepend-icon=""
        variant="outlined"
      ></v-file-input>

      <div class="buttons d-flex justify-end">
        <v-btn class="mt-2" type="submit" color="green" style="width: 200px" variant="outlined"
          >Отправить</v-btn
        >

        <router-link :to="{ path: '/' }">
          <v-btn class="mt-2 ml-4" color="blue" style="width: 200px" variant="outlined"
            >Назад</v-btn
          >
        </router-link>
      </div>
    </v-form>
  </v-sheet>
</template>

<script setup>
import { ref } from 'vue'

import { useDataStore } from '@/stores/dataStore'
const dataStore = useDataStore()
const { postData } = dataStore

const fullName = ref('')

const required = (value) => (value ? true : 'Необходимо заполнить')

const fullNameRules = [required]
const shortNameRules = [required]
const descriptionRules = [required]
const fileRules = [required]

const shortName = ref('')
const description = ref('')
const file = ref([])
const Submit = () => {
  console.log({
    full: fullName.value,
    short: shortName.value,
    des: description.value,
    photo: file.value,
  })
  postData(fullName.value, shortName.value, description.value, file.value)
}
</script>
