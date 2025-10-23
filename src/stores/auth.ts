import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

interface User {
  email: string;
  firstName?: string;
  lastName?: string;
  isAdmin: boolean;
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null);
  const isAuthenticated = computed(() => !!user.value);
  const isAdmin = computed(() => user.value?.isAdmin ?? false);

  function login(email: string, password: string): boolean {
    // Simple authentication logic
    if (email === 'admin@admin.com' && password === 'admin') {
      user.value = {
        email: 'admin@admin.com',
        firstName: 'Admin',
        lastName: 'User',
        isAdmin: true
      };
      // Stocker les informations de session
      sessionStorage.setItem('user', JSON.stringify(user.value));
      return true;
    } else if (email && password) { // Basic user login
      user.value = {
        email,
        firstName: '',
        lastName: '',
        isAdmin: false
      };
      // Stocker les informations de session
      sessionStorage.setItem('user', JSON.stringify(user.value));
      return true;
    }
    return false;
  }

  function logout() {
    user.value = null;
    sessionStorage.removeItem('user');
  }

  // Restaurer la session si elle existe
  function restoreSession() {
    const savedUser = sessionStorage.getItem('user');
    if (savedUser) {
      user.value = JSON.parse(savedUser);
    }
  }

  // Appeler restoreSession au démarrage
  restoreSession();

  return {
    user,
    isAuthenticated,
    isAdmin,
    login,
    logout,
    restoreSession
  };
});