<script setup>
import { ref, onMounted } from 'vue'
import { getCharacters } from '../services/api'
import CharacterCard from '../components/CharacterCard.vue'
import SearchFilter from '../components/SearchFilter.vue'
import Pagination from '../components/Pagination.vue'
import Loader from '../components/Loader.vue'

const characters = ref([])
const page = ref(1)
const totalPages = ref(1)
const loading = ref(true)
const error = ref('')
const filters = ref({})

async function fetchData() {
  loading.value = true
  error.value = ''
  try {
    const data = await getCharacters(page.value, filters.value)
    characters.value = data.results
    totalPages.value = data.info.pages
  } catch (e) {
    characters.value = []
    totalPages.value = 1
    if (e.response?.status === 404) {
      error.value = 'No characters found.'
    } else {
      error.value = 'Failed to load characters.'
    }
  } finally {
    loading.value = false
  }
}

function onSearch(newFilters) {
  filters.value = newFilters
  page.value = 1
  fetchData()
}

function onPageChange(newPage) {
  page.value = newPage
  fetchData()
}

onMounted(fetchData)
</script>

<template>
  <div>
    <h1 class="page-title">Characters</h1>
    <SearchFilter placeholder="Filter by name..." :statusOptions="true" @search="onSearch" />
    <Loader v-if="loading" />
    <p v-else-if="error" class="error-msg">{{ error }}</p>
    <template v-else>
      <div class="card-grid">
        <CharacterCard v-for="c in characters" :key="c.id" :character="c" />
      </div>
      <Pagination :currentPage="page" :totalPages="totalPages" @page-change="onPageChange" />
    </template>
  </div>
</template>

<style scoped>
.page-title {
  font-size: 2rem;
  text-align: center;
  margin-bottom: 1.5rem;
  color: #f5f5f5;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(500px, 1fr));
  gap: 1.5rem;
}

.error-msg {
  text-align: center;
  color: #9e9e9e;
  padding: 2rem;
  font-size: 1.1rem;
}

@media (max-width: 540px) {
  .card-grid {
    grid-template-columns: 1fr;
  }
}
</style>
