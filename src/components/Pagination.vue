<script setup>
const props = defineProps({
  currentPage: { type: Number, required: true },
  totalPages: { type: Number, required: true },
})

const emit = defineEmits(['page-change'])

function goTo(page) {
  if (page >= 1 && page <= props.totalPages) {
    emit('page-change', page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
</script>

<template>
  <div class="pagination" v-if="totalPages > 1">
    <button class="page-btn" :disabled="currentPage === 1" @click="goTo(1)">
      &laquo;
    </button>
    <button class="page-btn" :disabled="currentPage === 1" @click="goTo(currentPage - 1)">
      &lsaquo;
    </button>
    <span class="page-info">{{ currentPage }} / {{ totalPages }}</span>
    <button class="page-btn" :disabled="currentPage === totalPages" @click="goTo(currentPage + 1)">
      &rsaquo;
    </button>
    <button class="page-btn" :disabled="currentPage === totalPages" @click="goTo(totalPages)">
      &raquo;
    </button>
  </div>
</template>

<style scoped>
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 2rem;
}

.page-btn {
  background: #3c3e44;
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 0.5rem 1rem;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background 0.2s;
}

.page-btn:hover:not(:disabled) {
  background: #97ce4c;
  color: #202329;
}

.page-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.page-info {
  color: #9e9e9e;
  font-size: 0.95rem;
  min-width: 80px;
  text-align: center;
}
</style>
