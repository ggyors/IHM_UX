<template>
  <section class="banner">
    <div class="banner-content">
      <h1>Solid'Alim</h1>
      <p class="welcome-text">
        Bienvenue sur Solid'Alim, l'association engagée dans la lutte contre la précarité étudiante. 
        Découvrez comment nous œuvrons pour un accès équitable aux produits essentiels grâce à la 
        solidarité de notre réseau.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import Carrousel from '@/components/Carrousel.vue';
</script>

<style scoped>
.banner {
  padding: 2rem;
  background-color: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 2rem;
}

.banner-content {
  text-align: center;
  max-width: 800px;
  margin: 0 auto 2rem;
}

h1 {
  font-size: 2.5rem;
  color: #333;
  margin-bottom: 1rem;
}

.welcome-text {
  font-size: 1.2rem;
  line-height: 1.6;
  color: #666;
}

.banner-carousel {
  max-width: 1000px;
  margin: 0 auto;
}
</style>