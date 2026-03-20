<template>
  <div class="card">
    <img :src="character.image" :alt="character.name" class="profile" />
    <div class="text">
      <h2>{{ character.name }}</h2>
      <p>
        <span :class="['status-dot', statusClass]"></span>
        <span class="highlight">{{ character.status }}</span>
        &nbsp;-&nbsp;
        <span class="highlight">{{ character.species }}</span>
      </p>
      <p class="data">
        <span>Last known location:</span><br />
        {{ character.location.name }}
      </p>
      <p class="data">
        <span>First seen in:</span><br />
        <template v-if="episodeName">{{ episodeName }}</template>
        <template v-else><span class="loading-text">Loading...</span></template>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { fetchEpisodeName } from '../api/rickmorty.js'

const props = defineProps({
  character: {
    type: Object,
    required: true,
  },
})

const episodeName = ref('')

onMounted(async () => {
  if (props.character.episode?.length) {
    episodeName.value = await fetchEpisodeName(props.character.episode[0])
  }
})

const statusClass = computed(() => {
  const s = props.character.status?.toLowerCase()
  if (s === 'alive') return 'alive'
  if (s === 'dead') return 'dead'
  return 'unknown'
})
</script>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 90%;
  max-width: 500px;
  background-color: #3c3e44;
  border-radius: 0.5rem;
  box-shadow:
    rgba(0, 0, 0, 0.1) 0px 4px 6px -1px,
    rgba(0, 0, 0, 0.06) 0px 2px 4px -1px;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow:
    rgba(0, 0, 0, 0.2) 0px 10px 20px -4px,
    rgba(0, 0, 0, 0.1) 0px 4px 8px -2px;
}

.profile {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.text {
  width: 100%;
  padding-left: 20px;
  padding-right: 20px;
  padding-bottom: 10px;
}

.text h2 {
  font-size: 1.62rem;
  font-weight: 800;
  margin-bottom: 0;
}

.text p {
  margin: 0;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
}

.highlight {
  color: #ff9800;
  font-size: 1rem;
}

.data {
  margin-top: 18px !important;
  font-size: 1.13rem;
  display: block !important;
}

.data span {
  color: #ff9800;
  font-size: 1rem;
}

.status-dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

.status-dot.alive {
  background-color: #55cc44;
}

.status-dot.dead {
  background-color: #d63d2e;
}

.status-dot.unknown {
  background-color: #9e9e9e;
}

.loading-text {
  color: #9e9e9e;
  font-style: italic;
}

@media (min-width: 768px) {
  .card {
    flex-direction: row;
    max-width: 600px;
    min-height: 220px;
  }

  .profile {
    width: 38%;
    min-height: 220px;
  }

  .text {
    width: 62%;
  }
}
</style>
