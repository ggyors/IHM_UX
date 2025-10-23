<template>
  <div>
    <Header />
    <div class="profile-page">
      <!-- Section Informations générales -->
      <div class="section">
        <h2>Informations générales</h2>
        <div class="info-container">
          <div class="info-item">
            <span class="label">Email:</span>
            <span class="value">{{ authStore.user?.email }}</span>
          </div>
          <div class="info-item">
            <span class="label">Type de compte:</span>
            <span class="value">{{ authStore.isAdmin ? 'Administrateur' : 'Utilisateur' }}</span>
          </div>
        </div>
      </div>

      <!-- Section Changement de mot de passe -->
      <div class="section">
        <h2>Changement de mot de passe</h2>
        <PasswordChangeForm />
      </div>

      <!-- Section Admin (visible uniquement pour les administrateurs) -->
      <div class="section" v-if="authStore.isAdmin">
        <h2>Administration</h2>
        <div class="info-container">
          <div class="info-item-adm">
            <router-link to="/admin" class="admin-link">Accéder à la page admin</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Header from '@/components/Header.vue';
import PasswordChangeForm from '@/components/PasswordChangeForm.vue';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
</script>

<style scoped>
.profile-page {
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
}

.section {
  background-color: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 600px;
}

.section h2 {
  color: #333;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
}

.info-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #e2e8f0;
}

.info-item-adm {
  display: flex;
  justify-content: center;
}

.label {
  font-weight: 500;
  color: #666;
}

.value {
  color: #333;
}

.admin-link {
  background-color: #a5b68d;
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.admin-link:hover {
  background-color: #94a57c;
}

@media (max-width: 768px) {
  .section {
    width: 90%;
  }
}
</style>