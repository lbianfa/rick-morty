<script setup>
import { ref, onMounted } from 'vue'
import { getCharacters } from '../services/api'

const featured = ref([])

onMounted(async () => {
  const randomPage = Math.floor(Math.random() * 10) + 1
  const data = await getCharacters(randomPage)
  featured.value = data.results.slice(0, 6)
})
</script>

<template>
  <div class="home">
    <section class="hero">
      <h1 class="hero-title">
        <span class="title-rick">Rick</span>
        <span class="title-and">&</span>
        <span class="title-morty">Morty</span>
      </h1>
      <p class="hero-subtitle">Explore the multiverse of characters, locations, and episodes</p>
      <div class="hero-actions">
        <router-link to="/characters" class="btn btn-primary">Characters</router-link>
        <router-link to="/locations" class="btn btn-secondary">Locations</router-link>
        <router-link to="/episodes" class="btn btn-secondary">Episodes</router-link>
      </div>
    </section>

    <section class="featured" v-if="featured.length">
      <h2 class="section-title">Random Characters</h2>
      <div class="featured-grid">
        <router-link
          v-for="char in featured"
          :key="char.id"
          :to="`/character/${char.id}`"
          class="featured-card"
        >
          <img :src="char.image" :alt="char.name" loading="lazy" />
          <div class="featured-overlay">
            <span class="featured-name">{{ char.name }}</span>
            <span class="featured-status">{{ char.status }} - {{ char.species }}</span>
          </div>
        </router-link>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  text-align: center;
  padding: 4rem 0 3rem;
}

.hero-title {
  font-family: 'Creepster', cursive;
  font-size: 4rem;
  line-height: 1.1;
  margin-bottom: 1rem;
}

.title-rick {
  color: #00b0c8;
}

.title-and {
  color: #ffffff;
  margin: 0 0.3rem;
  font-size: 3rem;
}

.title-morty {
  color: #97ce4c;
}

.hero-subtitle {
  color: #9e9e9e;
  font-size: 1.2rem;
  margin-bottom: 2rem;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  padding: 0.75rem 2rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.2s;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.btn-primary {
  background: #97ce4c;
  color: #202329;
}

.btn-primary:hover {
  background: #b8e67a;
  transform: translateY(-2px);
}

.btn-secondary {
  background: #3c3e44;
  color: #f5f5f5;
}

.btn-secondary:hover {
  background: #4a4c52;
  transform: translateY(-2px);
}

.section-title {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  color: #f5f5f5;
  text-align: center;
}

.featured-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.2rem;
}

.featured-card {
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  aspect-ratio: 1;
  cursor: pointer;
}

.featured-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.featured-card:hover img {
  transform: scale(1.08);
}

.featured-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.85));
  padding: 2rem 0.8rem 0.8rem;
  display: flex;
  flex-direction: column;
}

.featured-name {
  font-weight: 700;
  font-size: 1rem;
  color: #fff;
}

.featured-status {
  font-size: 0.8rem;
  color: #9e9e9e;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 3rem;
  }

  .featured-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 2.2rem;
  }

  .title-and {
    font-size: 1.8rem;
  }
}
</style>
