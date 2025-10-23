<template>
  <div>
    <Header />
    <div class="info-page">
      <h1>Informations Importantes</h1>
      
      <div class="info-section">
        <h2>Prochaine Collecte</h2>
        <div class="info-images">
          <img src="@/assets/carrousel/1.png" alt="Prochaine collecte" />
          <img src="@/assets/carrousel/2.png" alt="Intermarché Longchamps" />
          <img src="@/assets/carrousel/3.png" alt="Dates de collecte" />
        </div>
      </div>

      <div class="info-section">
        <h2>Horaires de Distribution</h2>
        <div class="info-images">
          <img src="@/assets/carrousel/4.png" alt="Retrouvez-nous" />
          <img src="@/assets/carrousel/5.png" alt="Horaires" />
          <img src="@/assets/carrousel/6.png" alt="Localisation" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Header from "@/components/Header.vue";
</script>

<style scoped>
.info-page {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 2rem;
}

h1 {
  color: #333;
  margin-bottom: 2rem;
  text-align: center;
  font-size: 2.5rem;
}

.info-section {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  margin-bottom: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: relative;
  overflow: hidden;
  border-radius: 10px;
}

h2 {
  color: #333;
  margin-bottom: 1.5rem;
  font-size: 1.8rem;
}

.info-images {
  background-color: #a5b68d;
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  border-radius: 10px;
}

.info-images img {
  max-width: 300px;
  height: auto;
  border-radius: 8px;
}

p {
  color: #666;
  line-height: 1.6;
  font-size: 1.2rem;
  text-align: center;
}

@media (max-width: 768px) {
  .info-page {
    padding: 1rem;
  }

  .info-images {
    gap: 1rem;
  }

  .info-images img {
    max-width: 100%;
  }

  h1 {
    font-size: 2rem;
  }

  h2 {
    font-size: 1.5rem;
  }

  p {
    font-size: 1.1rem;
  }
}
</style>