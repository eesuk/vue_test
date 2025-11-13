import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

export const useDataStore = defineStore('datas', () => {
  const datas = ref([])
  const datasLength = ref(0)

  const selectedSort = ref({ name: '', desc: false })
  const pageSize = ref(10)
  const selectedPage = ref(1)

  const setStort = (value) => {
    if (selectedSort.value.name === value) {
      selectedSort.value.desc = !selectedSort.value.desc
    } else {
      selectedSort.value.name = value
      selectedSort.value.desc = true
    }
  }

  const getDatas = (page = selectedPage.value, size = pageSize.value) => {
    selectedPage.value = page
    pageSize.value = size

    const ordering =
      selectedSort.value.name == ''
        ? ''
        : selectedSort.value.desc
          ? `&ordering=-${selectedSort.value.name}`
          : `&ordering=${selectedSort.value.name}`

    const path = `https://developer3.elros.info/api/v1/organizations/?page=${selectedPage.value}&page_size=${pageSize.value}${ordering}`
    axios
      .get(path)
      .then(function (response) {
        datasLength.value = response.data.count
        datas.value = response.data.results
      })
      .catch(function (error) {
        console.log(error)
      })
  }

  const deleteData = (id) => {
    axios
      .delete(`https://developer3.elros.info/api/v1/organizations/${id}/`)
      .then(function (response) {
        console.log(response)
      })
      .catch(function (error) {
        console.log(error)
      })
  }

  const postData = async (name, short_name, desc, file) => {
    const Image = new FormData()
    Image.append('image', file)

    let imgID

    const imgResponce = await axios.post(`https://developer3.elros.info/api/v1/images/`, Image)

    imgID = imgResponce.data.id
    console.log(imgResponce)

    const dataResponce = await axios.post(`https://developer3.elros.info/api/v1/organizations/`, {
      name: name,
      short_name: short_name,
      description: desc,
      image: imgID,
      is_active: true,
    })

    console.log(dataResponce)
  }

  return {
    getDatas,
    setStort,
    deleteData,
    postData,
    datas,
    pageSize,
    selectedPage,
    datasLength,
    selectedSort,
  }
})
