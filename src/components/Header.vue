<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import IconCalendar from '@/assets/icons/IconCalendar.vue';
import IconUser from '@/assets/icons/IconUser.vue';
import IconInfo from '@/assets/icons/IconInfo.vue';
import IconCatalogue from '@/assets/icons/IconCatalogue.vue';

const router = useRouter();
const authStore = useAuthStore();
const showDropdown = ref(false);

const calendarTitle = 'Réserver un créneau de distribution';
const userTitle = computed(() =>
  authStore.isAuthenticated ? 'Profil' : 'Connexion / Inscription'
);

const handleLogout = () => {
  authStore.logout();
  router.push('/login');
  showDropdown.value = false;
};

const navigateTo = (route: string) => {
  router.push(route);
  showDropdown.value = false;
};
</script>

<template>
  <header class="header">
    <div class="header-left">
      <router-link :to="{ name: 'home' }">
        <img src="@/assets/icons/logo.png" alt="Logo Solid'Alim" class="icon" />
      </router-link>
    </div>

    <div class="header-center">
      <h1 class="site-title">Solid'Alim</h1>
    </div>

    <div class="header-right">
      <div class="icon-container">
        <router-link
          to="/informations"
          class="icon-link"
          title="Informations importantes"
        >
          <IconInfo class="icon" />
        </router-link>
      </div>

      <div class="icon-container" v-if="authStore.isAuthenticated">
        <router-link
          to="/catalogue"
          class="icon-link catalogue-icon"
          title="Catalogue des produits"
        >
          <IconCatalogue class="icon" />
        </router-link>
      </div>

      <div class="profile-container" v-if="authStore.isAuthenticated">
        <div
          class="profile-trigger"
          @mouseenter="showDropdown = true"
          @mouseleave="showDropdown = false"
        >
          <IconUser class="icon" />
          <div class="dropdown-menu" v-show="showDropdown">
            <div class="dropdown-header">
              <span class="user-email">{{ authStore.user?.email }}</span>
            </div>
            <div class="dropdown-divider"></div>
            <button @click="navigateTo('/profile')" class="dropdown-item">
              Profile
            </button>
            <button
              v-if="authStore.isAdmin"
              @click="navigateTo('/admin')"
              class="dropdown-item"
            >
              Admin Dashboard
            </button>
            <button @click="handleLogout" class="dropdown-item logout">
              Déconnexion
            </button>
          </div>
        </div>
      </div>

      <div :title="userTitle" v-else>
        <router-link to="/login">
          <IconUser class="icon" />
        </router-link>
      </div>

      <div :title="calendarTitle" v-if="authStore.isAuthenticated">
        <router-link to="/calendar" class="icon-link">
          <IconCalendar class="icon" />
        </router-link>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px; /* Grossissement global */
  background-color: #da8359; /* Couleur de fond du header */
}

.header-left {
  flex: 1;
  display: flex;
  justify-content: flex-start;
}

.header-left img {
  height: 90px; /* Taille augmentée pour le logo */
  width: auto; /* Maintenir les proportions */
  transition: transform 0.2s; /* Effet d'agrandissement fluide */
}

.header-left img:hover {
  transform: scale(1.1); /* Légère élévation au survol */
}

.header-center {
  flex: 2;
  display: flex;
  justify-content: center;
}

.site-title {
  font-size: 2rem; /* Grossissement du titre */
  color: #fff;
  font-weight: bold;
  text-align: center;
  margin: 0;
}

.header-right {
  flex: 1;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 1.5rem; /* Espace augmenté entre les icônes */
}

.icon {
  margin: 0 8px;
  height: 50px; /* Taille des icônes augmentée */
}

.icon-link {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem;
  border-radius: 8px;
  background-color: #da8359; /* Même couleur que le fond du header */
  transition: background-color 0.3s, transform 0.2s;
}

/* Effet Hover : Box légèrement plus sombre */
.icon-link:hover {
  background-color: #c26f47; /* Couleur légèrement plus sombre */
  transform: scale(1.05); /* Légère élévation */
}

/* Styles spécifiques pour l'icône calendrier */
.icon-link.calendar-icon {
  background-color: #da8359; /* Couleur de base */
}

.icon-link.calendar-icon:hover {
  background-color: #c26f47; /* Couleur plus sombre */
  transform: scale(1.05);
}

/* Styles spécifiques pour l'icône utilisateur */
.icon-link.user-icon {
  background-color: #da8359; /* Couleur de base */
}

.icon-link.user-icon:hover {
  background-color: #c26f47; /* Couleur plus sombre */
  transform: scale(1.05);
}

.profile-container {
  position: relative;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  right: 0;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  min-width: 200px;
  margin-top: 0rem;
  z-index: 1000;
}

.dropdown-header {
  padding: 1rem;
  border-bottom: 1px solid #eee;
}

.dropdown-divider {
  height: 1px;
  background-color: #eee;
  margin: 0.5rem 0;
}

.user-email {
  color: #666;
  font-size: 0.9rem;
  display: block;
}

.dropdown-item {
  display: block;
  width: 100%;
  padding: 0.75rem 1rem;
  text-align: left;
  background: none;
  border: none;
  color: #333;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background-color 0.2s;
}

.dropdown-item:hover {
  background-color: #f8f9fa;
}

.dropdown-item.logout {
  color: #dc2626;
}
</style>
