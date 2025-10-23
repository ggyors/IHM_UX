<script setup lang="ts">
import Header from '@/components/Header.vue';
import Banner from '@/components/home/Banner.vue';
import AboutSection from '@/components/home/AboutSection.vue';
import ServicesSection from '@/components/home/ServicesSection.vue';
</script>

<template>
  <Header />
  <div class="main-content">
    <!-- Banner avec une image à droite -->
    <div class="section-container">
      <Banner />
      <img
        src="@/assets/images/banner-image.jpg"
        alt="Illustration Banner"
        class="section-image right-image"
      />
    </div>

    <!-- AboutSection avec une image à gauche -->
    <div class="section-container">
      <img
        src="@/assets/images/about-image.png"
        alt="Illustration About"
        class="section-image left-image"
      />
      <AboutSection />
    </div>

    <!-- Services Section -->
    <ServicesSection />
  </div>
</template>

<style scoped>
.main-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.section-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 2rem; /* Espacement entre les sections */
}

.section-image {
  width: 350px; /* Taille agrandie pour les images */
  height: auto;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); /* Ombre douce */
}

.right-image {
  margin-left: 1rem; /* Espacement entre l'image et le composant */
}

.left-image {
  margin-right: 1rem; /* Espacement entre l'image et le composant */
}
</style>
