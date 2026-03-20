<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getCharacter, getEpisode } from '../services/api'
import Loader from '../components/Loader.vue'

const route = useRoute()
const character = ref(null)
const episodes = ref([])
const loading = ref(true)

function statusColor(status) {
  if (status === 'Alive') return '#55cc44'
  if (status === 'Dead') return '#d63d2e'
  return '#9e9e9e'
}

async function fetchData(id) {
  loading.value = true
  character.value = null
  episodes.value = []
  try {
    const data = await getCharacter(id)
    character.value = data
    const first5 = data.episode.slice(0, 5)
    const epData = await Promise.all(first5.map(url => getEpisode(url)))
    episodes.value = epData
  } catch {
    // ignore
  } finally {
    loading.value = false
  }
}

onMounted(() => fetchData(route.params.id))
watch(() => route.params.id, (id) => { if (id) fetchData(id) })
</script>

<template>
  <Loader v-if="loading" />
  <div v-else-if="character" class="detail">
    <router-link to="/characters" class="back-link">&larr; Back to Characters</router-link>
    <div class="detail-card">
      <img :src="character.image" :alt="character.name" class="detail-image" />
      <div class="detail-body">
        <h1 class="detail-name">{{ character.name }}</h1>
        <div class="detail-status">
          <span class="status-dot" :style="{ background: statusColor(character.status) }"></span>
          {{ character.status }} - {{ character.species }}
        </div>
        <div class="info-grid">
          <div class="info-item">
            <span class="info-label">Gender</span>
            <span class="info-value">{{ character.gender }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">Origin</span>
            <span class="info-value">{{ character.origin.name }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">Location</span>
            <span class="info-value">{{ character.location.name }}</span>
          </div>
          <div class="info-item" v-if="character.type">
            <span class="info-label">Type</span>
            <span class="info-value">{{ character.type }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="episodes-section" v-if="episodes.length">
      <h2 class="section-title">Episodes ({{ character.episode.length }} total)</h2>
      <div class="episode-list">
        <div v-for="ep in episodes" :key="ep.id" class="episode-item">
          <span class="ep-code">{{ ep.episode }}</span>
          <span class="ep-name">{{ ep.name }}</span>
          <span class="ep-date">{{ ep.air_date }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.back-link {
  display: inline-block;
  color: #97ce4c;
  margin-bottom: 1.5rem;
  font-size: 0.95rem;
  transition: opacity 0.2s;
}

.back-link:hover {
  opacity: 0.8;
}

.detail-card {
  display: flex;
  background: #3c3e44;
  border-radius: 12px;
  overflow: hidden;
}

.detail-image {
  width: 300px;
  height: 300px;
  object-fit: cover;
  flex-shrink: 0;
}

.detail-body {
  padding: 1.5rem 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;
}

.detail-name {
  font-size: 2rem;
  color: #f5f5f5;
}

.detail-status {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.1rem;
}

.status-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.info-item {
  display: flex;
  flex-direction: column;
}

.info-label {
  font-size: 0.8rem;
  color: #9e9e9e;
}

.info-value {
  font-size: 1rem;
  color: #f5f5f5;
}

.episodes-section {
  margin-top: 2.5rem;
}

.section-title {
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: #f5f5f5;
}

.episode-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.episode-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: #3c3e44;
  padding: 0.8rem 1rem;
  border-radius: 8px;
}

.ep-code {
  color: #97ce4c;
  font-weight: 700;
  font-size: 0.9rem;
  min-width: 60px;
}

.ep-name {
  flex: 1;
  color: #f5f5f5;
}

.ep-date {
  color: #9e9e9e;
  font-size: 0.85rem;
}

@media (max-width: 640px) {
  .detail-card {
    flex-direction: column;
  }

  .detail-image {
    width: 100%;
    height: 250px;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }

  .episode-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.3rem;
  }
}
</style>
