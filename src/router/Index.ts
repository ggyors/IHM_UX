import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import Login from '@/views/Login.vue';
import HomePage from '@/views/Home.vue';
import Register from '@/views/Register.vue';
import Calendar from "@/views/Calendar.vue";
import Confirmation from "@/views/Confirmation.vue";
import Profile from "@/views/Profile.vue";
import AdminDashboard from "@/views/Admin.vue";
import ImportantInfo from "@/views/ImportantInfo.vue";
import Catalogue from "@/views/Catalogue.vue";

export const routes: Array<RouteRecordRaw> = [
  {
    path: '/login',
    name: 'login',
    component: Login
  },
  {
    path: '/',
    name: 'home',
    component: HomePage
  },
  {
    path: '/register',
    name: 'register',
    component: Register
  },
  {
    path: '/calendar',
    name: 'calendar',
    component: Calendar,
    meta: { requiresAuth: true }
  },
  {
    path: '/catalogue',
    name: 'catalogue',
    component: Catalogue,
    meta: { requiresAuth: true }
  },
  {
    path: '/confirmation',
    name: 'confirmation',
    component: Confirmation,
    meta: { requiresAuth: true }
  },
  {
    path: '/profile',
    name: 'profile',
    component: Profile,
    meta: { requiresAuth: true }
  },
  {
    path: '/admin',
    name: 'admin',
    component: AdminDashboard,
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/informations',
    name: 'informations',
    component: ImportantInfo
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login');
  } else if (to.meta.requiresAdmin && !authStore.isAdmin) {
    next('/');
  } else {
    next();
  }
});

export default router;