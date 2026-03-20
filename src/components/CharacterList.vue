<template>
  <section id="characters">
    <div class="content">
      <h3 class="subtitle">Personajes de la serie</h3>

      <!-- Filters -->
      <div class="filters">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Buscar personaje..."
          class="search-input"
          @input="onSearchInput"
        />
        <div class="status-filters">
          <button
            v-for="opt in statusOptions"
            :key="opt.value"
            :class="['filter-btn', { active: selectedStatus === opt.value }]"
            @click="selectStatus(opt.value)"
          >
            {{ opt.label }}
          </button>
        </div>
      </div>

      <!-- Error -->
      <div v-if="error" class="error-msg">{{ error }}</div>

      <!-- Cards grid -->
      <div v-if="!error" class="cards">
        <template v-if="loading">
          <div v-for="n in 6" :key="n" class="card-skeleton"></div>
        </template>
        <template v-else>
          <CharacterCard
            v-for="character in characters"
            :key="character.id"
            :character="character"
          />
        </template>
      </div>

      <!-- Pagination -->
      <div v-if="!loading && !error && totalPages > 1" class="pagination">
        <button class="page-btn" :disabled="currentPage === 1" @click="goToPage(currentPage - 1)">
          &#8592;
        </button>
        <span class="page-info">{{ currentPage }} / {{ totalPages }}</span>
        <button
          class="page-btn"
          :disabled="currentPage === totalPages"
          @click="goToPage(currentPage + 1)"
        >
          &#8594;
        </button>
      </div>

      <!-- No results -->
      <div v-if="!loading && !error && characters.length === 0" class="no-results">
        No se encontraron personajes.
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, watch } from 'vue'
import CharacterCard from './CharacterCard.vue'
import { fetchCharacters } from '../api/rickmorty.js'

const characters = ref([])
const loading = ref(false)
const error = ref('')
const currentPage = ref(1)
const totalPages = ref(1)
const searchQuery = ref('')
const selectedStatus = ref('')

let searchTimeout = null

const statusOptions = [
  { label: 'Todos', value: '' },
  { label: 'Vivo', value: 'alive' },
  { label: 'Muerto', value: 'dead' },
  { label: 'Desconocido', value: 'unknown' },
]

async function loadCharacters() {
  loading.value = true
  error.value = ''
  try {
    const data = await fetchCharacters({
      page: currentPage.value,
      name: searchQuery.value,
      status: selectedStatus.value,
    })
    characters.value = data.results
    totalPages.value = data.info.pages
  } catch (err) {
    error.value = 'Ocurrió un error al cargar los personajes.'
    characters.value = []
  } finally {
    loading.value = false
  }
}

function onSearchInput() {
  clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => {
    currentPage.value = 1
    loadCharacters()
  }, 400)
}

function selectStatus(value) {
  selectedStatus.value = value
  currentPage.value = 1
  loadCharacters()
}

function goToPage(page) {
  currentPage.value = page
  loadCharacters()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

loadCharacters()
</script>

<style scoped>
#characters {
  background-color: #272b33;
  padding: 4.5rem 0;
}

#characters .content {
  width: 100%;
  max-width: calc(1200px + 30px);
  margin: 0 auto;
  padding: 0 15px;
}

.subtitle {
  font-size: 1.7rem;
  text-decoration: underline;
  margin-top: 0;
}

/* Filters */
.filters {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 2rem;
}

.search-input {
  padding: 10px 16px;
  border-radius: 0.4rem;
  border: 2px solid #3c3e44;
  background-color: #3c3e44;
  color: white;
  font-family: "Noto Sans", sans-serif;
  font-size: 1rem;
  width: 100%;
  max-width: 400px;
  outline: none;
  transition: border-color 0.2s;
}

.search-input::placeholder {
  color: #9e9e9e;
}

.search-input:focus {
  border-color: #ff9800;
}

.status-filters {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 6px 16px;
  border-radius: 2rem;
  border: 2px solid #3c3e44;
  background-color: transparent;
  color: white;
  font-family: "Noto Sans", sans-serif;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s;
}

.filter-btn:hover {
  border-color: #ff9800;
  color: #ff9800;
}

.filter-btn.active {
  background-color: #ff9800;
  border-color: #ff9800;
  color: #202329;
  font-weight: 700;
}

/* Cards */
.cards {
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 30px;
}

/* Skeleton */
.card-skeleton {
  width: 90%;
  max-width: 500px;
  min-height: 220px;
  background-color: #3c3e44;
  border-radius: 0.5rem;
  animation: pulse 1.4s ease-in-out infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.4;
  }
}

/* Pagination */
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-top: 2.5rem;
}

.page-btn {
  padding: 8px 20px;
  border-radius: 0.4rem;
  border: 2px solid #ff9800;
  background-color: transparent;
  color: #ff9800;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s;
}

.page-btn:hover:not(:disabled) {
  background-color: #ff9800;
  color: #202329;
}

.page-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.page-info {
  font-size: 1rem;
  color: #ccc;
  min-width: 70px;
  text-align: center;
}

/* Error / No results */
.error-msg,
.no-results {
  color: #ff9800;
  font-size: 1.1rem;
  padding: 2rem 0;
}

@media (min-width: 1400px) {
  .cards {
    flex-direction: row;
    align-items: flex-start;
  }
}
</style>
