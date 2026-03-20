<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  placeholder: { type: String, default: 'Search...' },
  statusOptions: { type: Boolean, default: false },
})

const emit = defineEmits(['search'])

const name = ref('')
const status = ref('')
let debounce = null

function emitSearch() {
  clearTimeout(debounce)
  debounce = setTimeout(() => {
    const filters = { name: name.value }
    if (props.statusOptions && status.value) {
      filters.status = status.value
    }
    emit('search', filters)
  }, 400)
}

watch([name, status], emitSearch)
</script>

<template>
  <div class="search-bar">
    <input
      v-model="name"
      :placeholder="placeholder"
      class="search-input"
      type="text"
    />
    <select v-if="statusOptions" v-model="status" class="search-select">
      <option value="">All Status</option>
      <option value="alive">Alive</option>
      <option value="dead">Dead</option>
      <option value="unknown">Unknown</option>
    </select>
  </div>
</template>

<style scoped>
.search-bar {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.search-input {
  flex: 1;
  min-width: 200px;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  border: 2px solid #3c3e44;
  background: #3c3e44;
  color: #fff;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;
}

.search-input:focus {
  border-color: #97ce4c;
}

.search-input::placeholder {
  color: #9e9e9e;
}

.search-select {
  padding: 0.75rem 1rem;
  border-radius: 8px;
  border: 2px solid #3c3e44;
  background: #3c3e44;
  color: #fff;
  font-size: 1rem;
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s;
}

.search-select:focus {
  border-color: #97ce4c;
}
</style>
