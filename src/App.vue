<script setup>
import Navbar from './components/Navbar.vue'
</script>

<template>
  <div class="app">
    <Navbar />
    <main>
      <router-view />
    </main>
    <footer class="footer">
      <p>Powered by <a href="https://rickandmortyapi.com/" target="_blank">The Rick and Morty API</a></p>
    </footer>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
  padding: 2rem 1rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.footer {
  text-align: center;
  padding: 2rem 1rem;
  color: #9e9e9e;
  font-size: 0.9rem;
}

.footer a {
  color: #97ce4c;
  text-decoration: none;
}

.footer a:hover {
  text-decoration: underline;
}
</style>
