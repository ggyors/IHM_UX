<script setup lang="ts">
import { ref } from "vue";
import IconSearch from "@/assets/icons/IconSearch.vue";

const emit = defineEmits<{
  (event: "update-search", value: string): void;
}>();

const searchQuery = ref("");

function updateSearch() {
  emit("update-search", searchQuery.value);
}
</script>

<template>
  <div class="search-bar">
    <input
      type="text"
      v-model="searchQuery"
      placeholder="Rechercher"
      class="search-input"
      @input="updateSearch"
    />
    <button class="search-button">
      <IconSearch />
    </button>
  </div>
</template>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
  background-color: white;
  border-radius: 25px;
  padding: 5px 6px 5px 10px;
  height: 40px;
  width: 100%;
  max-width: 400px;
}

.search-input {
  flex-grow: 1;
  border: none;
  outline: none;
  padding: 10px;
  font-size: 16px;
  border-radius: 28px 0 0 28px;
}

.search-button {
  background-color: #a5b68d;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
