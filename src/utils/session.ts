import { ref, computed } from "vue";

const isAuthenticated = ref<boolean>(false);

export const login = (): void => {
  isAuthenticated.value = true;
  localStorage.setItem("isAuthenticated", "true");
};

export const logout = (): void => {
  // A utiliser plus tard si besoin
  isAuthenticated.value = false;
  localStorage.removeItem("isAuthenticated");
};

export const checkAuth = (): void => {
  isAuthenticated.value = localStorage.getItem("isAuthenticated") === "true";
};

export const useAuth = computed(() => isAuthenticated.value);

export default useAuth;
