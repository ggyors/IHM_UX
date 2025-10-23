<template>
  <div class="password-form">
    <div v-if="error" class="error-message">{{ error }}</div>
    <div v-if="success" class="success-message">{{ success }}</div>
    
    <div class="form-group">
      <label for="currentPassword">Mot de passe actuel:</label>
      <input 
        type="password" 
        id="currentPassword" 
        v-model="currentPassword"
        class="form-input"
      />
    </div>

    <div class="form-group">
      <label for="newPassword">Nouveau mot de passe:</label>
      <input 
        type="password" 
        id="newPassword" 
        v-model="newPassword"
        class="form-input"
      />
    </div>

    <div class="form-group">
      <label for="confirmPassword">Confirmer le nouveau mot de passe:</label>
      <input 
        type="password" 
        id="confirmPassword" 
        v-model="confirmPassword"
        class="form-input"
      />
    </div>

    <button @click="updatePassword" class="submit-btn">
      Mettre à jour le mot de passe
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
const currentPassword = ref('');
const newPassword = ref('');
const confirmPassword = ref('');
const error = ref('');
const success = ref('');

const updatePassword = () => {
  error.value = '';
  success.value = '';

  if (!currentPassword.value || !newPassword.value || !confirmPassword.value) {
    error.value = 'Veuillez remplir tous les champs';
    return;
  }

  if (newPassword.value !== confirmPassword.value) {
    error.value = 'Les nouveaux mots de passe ne correspondent pas';
    return;
  }

  if (currentPassword.value !== 'admin') { // Simplified validation for demo
    error.value = 'Le mot de passe actuel est incorrect';
    return;
  }

  success.value = 'Mot de passe mis à jour avec succès';
  currentPassword.value = '';
  newPassword.value = '';
  confirmPassword.value = '';
};
</script>

<style scoped>
.password-form {
  margin-top: 1rem;
}

.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.form-input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  transition: border-color 0.2s ease;
}

.form-input:focus {
  outline: none;
  border-color: #a5b68d;
}

.submit-btn {
  background-color: #a5b68d;
  color: white;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.submit-btn:hover {
  background-color: #94a57c;
}

.error-message {
  background-color: #fee2e2;
  color: #dc2626;
  padding: 0.75rem;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.success-message {
  background-color: #dcfce7;
  color: #15803d;
  padding: 0.75rem;
  border-radius: 4px;
  margin-bottom: 1rem;
}
</style>