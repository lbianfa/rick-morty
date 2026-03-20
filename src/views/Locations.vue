<script setup>
import { ref, onMounted } from 'vue'
import { getLocations } from '../services/api'
import SearchFilter from '../components/SearchFilter.vue'
import Pagination from '../components/Pagination.vue'
import Loader from '../components/Loader.vue'

const locations = ref([])
const page = ref(1)
const totalPages = ref(1)
const loading = ref(true)
const error = ref('')
const filters = ref({})

async function fetchData() {
  loading.value = true
  error.value = ''
  try {
    const data = await getLocations(page.value, filters.value)
    locations.value = data.results
    totalPages.value = data.info.pages
  } catch (e) {
    locations.value = []
    totalPages.value = 1
    error.value = e.response?.status === 404 ? 'No locations found.' : 'Failed to load locations.'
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
    <h1 class="page-title">Locations</h1>
    <SearchFilter placeholder="Filter by name..." @search="onSearch" />
    <Loader v-if="loading" />
    <p v-else-if="error" class="error-msg">{{ error }}</p>
    <template v-else>
      <div class="location-grid">
        <div v-for="loc in locations" :key="loc.id" class="location-card">
          <h3 class="loc-name">{{ loc.name }}</h3>
          <div class="loc-details">
            <div class="loc-info">
              <span class="loc-label">Type</span>
              <span class="loc-value">{{ loc.type || 'Unknown' }}</span>
            </div>
            <div class="loc-info">
              <span class="loc-label">Dimension</span>
              <span class="loc-value">{{ loc.dimension || 'Unknown' }}</span>
            </div>
            <div class="loc-info">
              <span class="loc-label">Residents</span>
              <span class="loc-value">{{ loc.residents.length }}</span>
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

.location-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.2rem;
}

.location-card {
  background: #3c3e44;
  border-radius: 8px;
  padding: 1.2rem 1.5rem;
  transition: transform 0.2s, box-shadow 0.2s;
  border-left: 4px solid #97ce4c;
}

.location-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
}

.loc-name {
  font-size: 1.2rem;
  color: #f5f5f5;
  margin-bottom: 0.8rem;
}

.loc-details {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.loc-info {
  display: flex;
  justify-content: space-between;
}

.loc-label {
  color: #9e9e9e;
  font-size: 0.85rem;
}

.loc-value {
  color: #f5f5f5;
  font-size: 0.9rem;
}

.error-msg {
  text-align: center;
  color: #9e9e9e;
  padding: 2rem;
  font-size: 1.1rem;
}
</style>
