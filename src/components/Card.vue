<script setup lang="ts">
import { defineProps, defineEmits } from "vue";

interface CardProps {
  image: string;
  title: string;
  id: number;
  isAdmin: boolean;
}

const props = defineProps<CardProps>();
const emits = defineEmits(["remove-product"]);

function remove() {
  emits("remove-product", props.id);
}
</script>

<template>
  <div class="card">
    <div class="image-container">
      <img :src="props.image" alt="Product Image" class="product-image" />
    </div>
    <div class="info-container">
      <h2 class="product-title">{{ props.title }}</h2>
      <button v-if="props.isAdmin" class="remove-button" @click="remove">
        <img src="@/assets/icons/minus.png" alt="Remove" class="remove-icon" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.card {
  border-radius: 8px;
  overflow: hidden;
  width: 200px; /* Taille fixe */
  height: 300px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.image-container {
  background-color: #ecdfcc;
  height: 70%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.product-image {
  width: 90%;
  height: 90%;
  object-fit: cover;
}

.info-container {
  background-color: transparent;
  padding: 16px;
  text-align: center;
  border-top: 1px solid #ccc;
  height: 30%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
}

.product-title {
  font-size: 1.3rem;
  margin: 0;
  color: #333;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  text-overflow: ellipsis;
}

.remove-button {
  position: absolute;
  top: 5px;
  right: 5px;
  background: transparent;
  border: none;
  width: 25px;
  height: 25px;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
}

.remove-icon {
  width: 40px;
  height: 25px;
}
</style>
