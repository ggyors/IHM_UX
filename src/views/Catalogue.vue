<template>
  <div>
    <Header />
    <div class="catalogue-container">
      <div class="catalogue-content">
        <ProductGrid :isAdmin="isAdmin" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Header from '@/components/Header.vue';
import ProductGrid from '@/components/ProductGrid.vue';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
const isAdmin = authStore.isAdmin;
</script>

<style scoped>
.catalogue-container {
  max-width: 1200px;
  margin: 2rem auto; /* Ajoute de l'espacement sous le header */
  padding: 2rem;
  min-height: 100vh;
  background-color: #fdfdfd; /* Fond blanc minimaliste */
  border-radius: 12px; /* Bords arrondis */
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); /* Ombre légère pour un effet de profondeur */
}

.catalogue-title {
  font-size: 2rem;
  color: #333;
  margin-bottom: 2rem;
  text-align: center;
}

.catalogue-content {
  margin-inline: 20px;
}

@media (max-width: 768px) {
  .catalogue-container {
    padding: 1rem;
    margin: 1rem auto; /* Ajustement de l'espacement pour mobile */
  }

  .catalogue-title {
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
  }

  .catalogue-content {
    margin-inline: 10px;
  }
}
</style>
