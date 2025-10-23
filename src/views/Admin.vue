<template>
  <div>
    <Header />
    <div class="admin-dashboard">
      <h1>Admin</h1>
    </div>
  </div>
</template>

<script setup lang="ts">
import Header from '@/components/Header.vue';
</script>

<style scoped>
.admin-dashboard {
  padding: 2rem;
}

h1 {
  margin-bottom: 2rem;
  color: #333;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.stat-card {
  background-color: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.stat-number {
  font-size: 2rem;
  font-weight: bold;
  color: #a5b68d;
  margin-top: 0.5rem;
}

h3 {
  color: #666;
  font-size: 1rem;
  margin: 0;
}
</style>
