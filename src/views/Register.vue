<template>
  <Header/>
  <div class="auth-page">
    <div class="auth-container">
      <div class="logo-container">
        <router-link to="/">
          <img src="@/assets/icons/logo.png" alt="Logo" class="logo" />
        </router-link>
      </div>

      <div class="auth-form">
        <h1 class="form-title">Créer un compte</h1>
        
        <div v-if="error" class="error-message">{{ error }}</div>

        <div class="form-group">
          <label for="firstName">Prénom :</label>
          <input
            type="text"
            id="firstName"
            v-model="firstName"
            required
            placeholder="Entrez votre prénom"
          />
        </div>

        <div class="form-group">
          <label for="lastName">Nom :</label>
          <input
            type="text"
            id="lastName"
            v-model="lastName"
            required
            placeholder="Entrez votre nom"
          />
        </div>

        <div class="form-group">
          <label for="email">Email :</label>
          <input
            type="email"
            id="email"
            v-model="email"
            required
            placeholder="Entrez votre email"
            @input="validateEmailInput"
          />
          <span v-if="emailError" class="field-error">{{ emailError }}</span>
        </div>

        <div class="form-group">
          <label for="password">Mot de passe :</label>
          <input
            type="password"
            id="password"
            v-model="password"
            required
            placeholder="Créez votre mot de passe"
          />
        </div>

        <div class="form-group">
          <label for="confirm-password">Confirmer le mot de passe :</label>
          <input
            type="password"
            id="confirm-password"
            v-model="confirmPassword"
            required
            placeholder="Confirmez votre mot de passe"
            @input="validatePasswordMatch"
          />
          <span v-if="passwordError" class="field-error">{{ passwordError }}</span>
        </div>

        <div class="form-actions">
          <button 
            class="btn-primary" 
            @click="register"
            :disabled="!isFormValid"
          >
            S'inscrire
          </button>
        </div>

        <div class="auth-switch">
          <span>Déjà un compte ?</span>
          <router-link to="/login">Se connecter</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import Header from "@/components/Header.vue";
import { validateEmail, getEmailError } from '@/utils/validation';

const router = useRouter();
const authStore = useAuthStore();

const firstName = ref('');
const lastName = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const error = ref('');
const emailError = ref('');
const passwordError = ref('');

const validateEmailInput = () => {
  emailError.value = getEmailError(email.value);
};

const validatePasswordMatch = () => {
  if (password.value !== confirmPassword.value) {
    passwordError.value = 'Les mots de passe ne correspondent pas';
  } else {
    passwordError.value = '';
  }
};

const isFormValid = computed(() => {
  return (
    firstName.value.trim() !== '' &&
    lastName.value.trim() !== '' &&
    email.value.trim() !== '' &&
    !emailError.value &&
    password.value.trim() !== '' &&
    confirmPassword.value.trim() !== '' &&
    !passwordError.value &&
    password.value === confirmPassword.value
  );
});

const register = async () => {
  error.value = '';
  
  if (!isFormValid.value) {
    error.value = 'Veuillez remplir correctement tous les champs';
    return;
  }

  try {
    // Simule l'enregistrement et la connexion automatique
    const success = authStore.login(email.value, password.value);
    
    if (success) {
      router.push('/calendar');
    } else {
      error.value = "Une erreur est survenue lors de l'inscription";
    }
  } catch (err) {
    error.value = "Une erreur est survenue lors de l'inscription";
  }
};
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background-color: #fafaf9;
}

.auth-container {
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
}

.logo-container {
  text-align: center;
  margin-bottom: 2rem;
}

.logo {
  max-width: 150px;
  height: auto;
}

.auth-form {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.form-title {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  text-align: center;
}

.error-message {
  background-color: #fee2e2;
  color: #dc2626;
  padding: 0.75rem;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.field-error {
  color: #dc2626;
  font-size: 0.875rem;
  margin-top: 0.25rem;
  display: block;
}

.form-group {
  margin-bottom: 1.25rem;
}

.form-group label {
  display: block;
  font-weight: 500;
  margin-bottom: 0.5rem;
}

.form-group input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.form-group input:focus {
  outline: none;
  border-color: #a5b68d;
}

.form-actions {
  margin: 2rem 0 1.5rem;
}

.btn-primary {
  background-color: #a5b68d;
  color: white;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  width: 100%;
  transition: background-color 0.2s;
}

.btn-primary:disabled {
  background-color: #d1d5db;
  cursor: not-allowed;
}

.btn-primary:not(:disabled):hover {
  background-color: #94a57c;
}

.auth-switch {
  text-align: center;
  font-size: 0.875rem;
  color: #666;
}

.auth-switch a {
  color: #12128c;
  text-decoration: none;
  margin-left: 0.5rem;
}

@media (max-width: 480px) {
  .auth-page {
    padding: 1rem;
    align-items: flex-start;
  }

  .auth-container {
    margin-top: 2rem;
  }

  .auth-form {
    padding: 1.5rem;
    border-radius: 4px;
  }

  .form-group {
    margin-bottom: 1rem;
  }

  .form-group label {
    font-size: 0.9rem;
  }

  .form-group input {
    padding: 0.625rem;
  }

  .form-actions {
    margin: 1.5rem 0 1rem;
  }
}
</style>