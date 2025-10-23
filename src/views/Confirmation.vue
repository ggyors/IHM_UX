<template>
  <Header />
  <div class="confirmation-page">
    <h1>Rendez-vous confirmé !</h1>
    <p>Votre rendez-vous a été pris le {{ date }} à {{ time }}.</p>
    <router-link to="/" class="back-btn">Retour au menu</router-link>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router';
import Header from "@/components/Header.vue";

const route = useRoute();
const date = route.query.date;
const time = route.query.time;
</script>

<style scoped>
.confirmation-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #f5f5f5;
}

.back-btn {
  margin-top: 1rem;
  background-color: #a5b68d;
  color: white;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  text-decoration: none;
  cursor: pointer;
}
</style>
