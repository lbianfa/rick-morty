<script setup>
defineProps({
  character: { type: Object, required: true },
})

function statusColor(status) {
  if (status === 'Alive') return '#55cc44'
  if (status === 'Dead') return '#d63d2e'
  return '#9e9e9e'
}
</script>

<template>
  <router-link :to="`/character/${character.id}`" class="card">
    <img :src="character.image" :alt="character.name" class="card-image" loading="lazy" />
    <div class="card-body">
      <h2 class="card-name">{{ character.name }}</h2>
      <div class="card-status">
        <span class="status-dot" :style="{ background: statusColor(character.status) }"></span>
        {{ character.status }} - {{ character.species }}
      </div>
      <div class="card-info">
        <span class="label">Last known location:</span>
        <span class="value">{{ character.location.name }}</span>
      </div>
      <div class="card-info">
        <span class="label">First seen in:</span>
        <span class="value">{{ character.origin.name }}</span>
      </div>
    </div>
  </router-link>
</template>

<style scoped>
.card {
  display: flex;
  background: #3c3e44;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.4);
}

.card-image {
  width: 230px;
  height: 100%;
  object-fit: cover;
  flex-shrink: 0;
}

.card-body {
  padding: 0.8rem 1rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.5rem;
  min-width: 0;
}

.card-name {
  font-size: 1.3rem;
  font-weight: 700;
  color: #f5f5f5;
  transition: color 0.2s;
}

.card:hover .card-name {
  color: #f77b2f;
}

.card-status {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.95rem;
}

.status-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  flex-shrink: 0;
}

.card-info {
  display: flex;
  flex-direction: column;
}

.label {
  color: #9e9e9e;
  font-size: 0.8rem;
}

.value {
  font-size: 0.95rem;
  color: #f5f5f5;
}

@media (max-width: 540px) {
  .card {
    flex-direction: column;
  }

  .card-image {
    width: 100%;
    height: 200px;
  }
}
</style>
