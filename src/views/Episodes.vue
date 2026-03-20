<script setup>
import { ref, onMounted, computed } from 'vue'
import { getEpisodes } from '../services/api'
import SearchFilter from '../components/SearchFilter.vue'
import Pagination from '../components/Pagination.vue'
import Loader from '../components/Loader.vue'

const episodes = ref([])
const page = ref(1)
const totalPages = ref(1)
const loading = ref(true)
const error = ref('')
const filters = ref({})

async function fetchData() {
  loading.value = true
  error.value = ''
  try {
    const data = await getEpisodes(page.value, filters.value)
    episodes.value = data.results
    totalPages.value = data.info.pages
  } catch (e) {
    episodes.value = []
    totalPages.value = 1
    error.value = e.response?.status === 404 ? 'No episodes found.' : 'Failed to load episodes.'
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

const grouped = computed(() => {
  const groups = {}
  episodes.value.forEach(ep => {
    const season = ep.episode.substring(0, 3)
    if (!groups[season]) groups[season] = []
    groups[season].push(ep)
  })
  return groups
})

function seasonLabel(code) {
  const num = parseInt(code.replace('S', ''))
  return `Season ${num}`
}

onMounted(fetchData)
</script>

<template>
  <div>
    <h1 class="page-title">Episodes</h1>
    <SearchFilter placeholder="Filter by name..." @search="onSearch" />
    <Loader v-if="loading" />
    <p v-else-if="error" class="error-msg">{{ error }}</p>
    <template v-else>
      <div v-for="(eps, season) in grouped" :key="season" class="season-group">
        <h2 class="season-title">{{ seasonLabel(season) }}</h2>
        <div class="episode-grid">
          <div v-for="ep in eps" :key="ep.id" class="episode-card">
            <div class="ep-header">
              <span class="ep-code">{{ ep.episode }}</span>
              <span class="ep-date">{{ ep.air_date }}</span>
            </div>
            <h3 class="ep-name">{{ ep.name }}</h3>
            <div class="ep-footer">
              <span class="ep-characters">{{ ep.characters.length }} characters</span>
            </div>
          </div>
        </div>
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

.season-group {
  margin-bottom: 2rem;
}

.season-title {
  font-size: 1.2rem;
  color: #00b0c8;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #3c3e44;
}

.episode-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
}

.episode-card {
  background: #3c3e44;
  border-radius: 8px;
  padding: 1rem 1.2rem;
  transition: transform 0.2s, box-shadow 0.2s;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.episode-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
}

.ep-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.ep-code {
  color: #97ce4c;
  font-weight: 700;
  font-size: 0.9rem;
}

.ep-date {
  color: #9e9e9e;
  font-size: 0.8rem;
}

.ep-name {
  font-size: 1.05rem;
  color: #f5f5f5;
}

.ep-footer {
  margin-top: auto;
}

.ep-characters {
  color: #9e9e9e;
  font-size: 0.8rem;
}

.error-msg {
  text-align: center;
  color: #9e9e9e;
  padding: 2rem;
  font-size: 1.1rem;
}
</style>
