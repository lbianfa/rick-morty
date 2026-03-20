<template>
  <div class="loader-container">
    <div class="portal">
      <div class="ring ring-1"></div>
      <div class="ring ring-2"></div>
      <div class="ring ring-3"></div>
    </div>
    <p class="loader-text">Loading...</p>
  </div>
</template>

<style scoped>
.loader-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 0;
}

.portal {
  position: relative;
  width: 80px;
  height: 80px;
}

.ring {
  position: absolute;
  border-radius: 50%;
  border: 3px solid transparent;
  animation: spin 1.2s linear infinite;
}

.ring-1 {
  width: 80px;
  height: 80px;
  border-top-color: #97ce4c;
  top: 0;
  left: 0;
}

.ring-2 {
  width: 60px;
  height: 60px;
  border-right-color: #00b0c8;
  top: 10px;
  left: 10px;
  animation-duration: 0.9s;
  animation-direction: reverse;
}

.ring-3 {
  width: 40px;
  height: 40px;
  border-bottom-color: #f77b2f;
  top: 20px;
  left: 20px;
  animation-duration: 0.6s;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.loader-text {
  margin-top: 1.5rem;
  color: #9e9e9e;
  font-size: 0.95rem;
}
</style>
