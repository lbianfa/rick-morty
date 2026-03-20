<script setup>
import { ref } from 'vue'

const menuOpen = ref(false)
</script>

<template>
  <nav class="navbar">
    <div class="navbar-inner">
      <router-link to="/" class="logo">
        <span class="logo-rick">RICK</span>
        <span class="logo-and">&</span>
        <span class="logo-morty">MORTY</span>
      </router-link>
      <button class="menu-toggle" @click="menuOpen = !menuOpen" aria-label="Toggle menu">
        <span :class="{ open: menuOpen }"></span>
      </button>
      <ul class="nav-links" :class="{ active: menuOpen }">
        <li><router-link to="/characters" @click="menuOpen = false">Characters</router-link></li>
        <li><router-link to="/locations" @click="menuOpen = false">Locations</router-link></li>
        <li><router-link to="/episodes" @click="menuOpen = false">Episodes</router-link></li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background-color: #3c3e44;
  padding: 0 1rem;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.navbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

.logo {
  font-family: 'Creepster', cursive;
  font-size: 1.6rem;
  letter-spacing: 2px;
}

.logo-rick {
  color: #00b0c8;
}

.logo-and {
  color: #ffffff;
  margin: 0 4px;
}

.logo-morty {
  color: #97ce4c;
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 2rem;
}

.nav-links a {
  color: #9e9e9e;
  font-weight: 500;
  font-size: 0.95rem;
  transition: color 0.2s;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.nav-links a:hover,
.nav-links a.router-link-active {
  color: #97ce4c;
}

.menu-toggle {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  width: 30px;
  height: 30px;
  position: relative;
}

.menu-toggle span,
.menu-toggle span::before,
.menu-toggle span::after {
  display: block;
  width: 25px;
  height: 2px;
  background: #fff;
  position: absolute;
  transition: all 0.3s;
}

.menu-toggle span::before {
  content: '';
  top: -8px;
}

.menu-toggle span::after {
  content: '';
  top: 8px;
}

.menu-toggle span.open {
  background: transparent;
}

.menu-toggle span.open::before {
  top: 0;
  transform: rotate(45deg);
}

.menu-toggle span.open::after {
  top: 0;
  transform: rotate(-45deg);
}

@media (max-width: 640px) {
  .menu-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 64px;
    left: 0;
    right: 0;
    background: #3c3e44;
    flex-direction: column;
    padding: 1rem 2rem;
    gap: 1rem;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
  }

  .nav-links.active {
    display: flex;
  }
}
</style>
