<template>
  <section class="services-section">
    <h2>Nos Services</h2>
    <div class="services-grid">
      <!-- Section Catalogue des Produits -->
      <div class="service-card">
        <div class="service-icon">🥦</div>
        <h3>Catalogue des Produits</h3>
        <p v-if="!isAuthenticated">
          Veuillez vous connecter pour consulter le catalogue.
        </p>
        <router-link v-else to="/catalogue" class="service-button">
          Consulter le catalogue des produits
        </router-link>
      </div>

      <!-- Section Réservation de Créneaux -->
      <div class="service-card">
        <div class="service-icon">📅</div>
        <h3>Réservation de Créneaux</h3>
        <p v-if="!isAuthenticated">
          Veuillez vous connecter pour vous inscrire à un créneau de
          distribution.
        </p>
        <router-link v-else to="/calendar" class="service-button">
          Réserver un créneau
        </router-link>
      </div>
    </div>
  </section>

  <!-- Nouvelle Section : Nos informations importantes -->
  <section class="info-section">
    <h2>Nos informations importantes pour les bénévoles et bénéficiaires</h2>
    <div class="info-card">
      <div class="info-icon">
        <IconInfo />
      </div>
      <p>
        Consultez toutes les informations essentielles pour participer aux
        collectes et distributions.
      </p>
      <router-link to="/informations" class="info-button">
        Cliquez ici !
      </router-link>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';
import IconCalendar from '@/assets/icons/IconCalendar.vue';

const authStore = useAuthStore();
const isAuthenticated = authStore.isAuthenticated;
</script>

<style scoped>
.services-section,
.info-section {
  padding: 2rem;
  background-color: white;
  border-radius: 8px;
  margin-bottom: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

h2 {
  color: #333;
  margin-bottom: 2rem;
  font-size: 2rem;
  text-align: center;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.service-card,
.info-card {
  text-align: center;
  padding: 2rem;
  border-radius: 8px;
  background-color: #f8f9fa;
  transition: transform 0.2s;
}

.service-card:hover,
.info-card:hover {
  transform: translateY(-5px);
}

.service-icon,
.info-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #a5b68d;
}

h3 {
  color: #333;
  margin-bottom: 1rem;
}

.service-button,
.info-button {
  display: inline-block;
  background-color: #a5b68d;
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  text-decoration: none;
  transition: background-color 0.2s;
}

.service-button:hover,
.info-button:hover {
  background-color: #94a57c;
}

p {
  color: #666;
  margin-bottom: 1rem;
}

/* Style spécifique pour la section informations importantes */
.info-section {
  background-color: #eef5e4;
  border: 1px solid #d4e2c3;
}

.info-card {
  background-color: #f9fbf6;
  border: 1px solid #d4e2c3;
}
</style>
