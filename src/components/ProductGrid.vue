<script setup lang="ts">
import { ref, computed } from "vue";
import Card from "./Card.vue";
import SearchBar from "./SearchBar.vue";
import productsData from "@/assets/products.json";

interface Product {
  id: number;
  image: string;
  title: string;
  category: string;
}

const props = defineProps<{
  isAdmin: boolean;
}>();

const categories = ["fruit", "legume", "hygiene", "frais"];
const products = ref<Product[]>([...productsData]); // Copie du tableau original
const selectedCategories = ref<string[]>([]);
const searchTerm = ref("");
const isFilterOpen = ref(false);

// Pour l'ajout de produit
const showAddForm = ref(false);
const newTitle = ref("");
const newImage = ref("");

// Filtrage
const filteredProducts = computed(() => {
  return products.value.filter((product: Product) => {
    const titleMatch = searchTerm.value
      ? product.title.toLowerCase().includes(searchTerm.value.toLowerCase())
      : true;

    const categoryMatch =
      selectedCategories.value.length === 0 ||
      selectedCategories.value.includes(product.category);

    return titleMatch && categoryMatch;
  });
});

function toggleCategory(category: string) {
  if (selectedCategories.value.includes(category)) {
    selectedCategories.value = selectedCategories.value.filter(
      (c) => c !== category
    );
  } else {
    selectedCategories.value.push(category);
  }
}

function toggleFilter() {
  isFilterOpen.value = !isFilterOpen.value;
}

// Ajout d'un produit
function addProduct() {
  if (newTitle.value.trim() === "" || newImage.value.trim() === "") {
    alert("Veuillez renseigner un titre et une image");
    return;
  }

  const maxId = products.value.reduce((acc, p) => (p.id > acc ? p.id : acc), 0);
  const newProduct: Product = {
    id: maxId + 1,
    image: newImage.value,
    title: newTitle.value,
    category: "fruit", // Par défaut, ou ajouter un champ si besoin
  };

  products.value.push(newProduct);

  // Réinitialise le formulaire
  newTitle.value = "";
  newImage.value = "";
  showAddForm.value = false;

  // Ici, vous pourriez faire un appel API pour mettre à jour le fichier products.json
  // fetch('/api/products', { method: 'POST', body: JSON.stringify(newProduct) })
  // ...
}

// Suppression d'un produit
function removeProduct(id: number) {
  const index = products.value.findIndex((p) => p.id === id);
  if (index !== -1) {
    products.value.splice(index, 1);
    // Idem, ici appeler l'API pour mettre à jour le products.json
    // fetch(`/api/products/${id}`, { method: 'DELETE' })
    // ...
  }
}
</script>

<template>
  <div class="product-grid-container">
    <h1 class="product-grid-title">Consultez nos produits disponibles</h1>

    <div class="product-grid-content">
      <!-- Section Filtre -->
      <div class="filter-section">
        <div class="filter" :class="{ 'filter-open': isFilterOpen }">
          <button class="filter-toggle" @click="toggleFilter">
            <span>Filtres</span>
            <span class="toggle-icon">{{ isFilterOpen ? "−" : "+" }}</span>
          </button>
          <div class="filter-content">
            <!-- Barre de recherche -->
            <SearchBar @update-search="searchTerm = $event" />

            <!-- Filtres par catégorie -->
            <div class="category-filter">
              <label
                v-for="category in categories"
                :key="category"
                class="filter-label"
              >
                <input type="checkbox" @change="toggleCategory(category)" />
                <span class="label-text">{{ category.toUpperCase() }}</span>
              </label>
            </div>
          </div>
        </div>

        <!-- Section Ajout de produit -->
        <div v-if="props.isAdmin" class="add-product">
          <div class="add-form">
            <input v-model="newTitle" placeholder="Titre" />
            <input v-model="newImage" placeholder="URL de l'image" />
            <button @click="addProduct">Ajouter un produit</button>
          </div>
        </div>
      </div>

      <!-- Grille des produits -->
      <div class="grid">
        <Card
          v-for="product in filteredProducts"
          :key="product.id"
          :image="product.image"
          :title="product.title"
          :id="product.id"
          :isAdmin="props.isAdmin"
          @remove-product="removeProduct"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.product-grid-container {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.product-grid-title {
  font-size: 2rem;
  font-weight: bold;
  color: #333;
  text-align: center;
  margin-bottom: 20px;
}

.product-grid-content {
  display: flex;
  gap: 20px;
  flex-wrap: wrap; /* Ensure the content wraps */
}

.filter-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Filtre */
.filter {
  background-color: #f4e3be;
  padding: 20px;
  min-width: 200px;
  max-width: 300px;
  height: fit-content;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  position: sticky;
  top: 20px;
}

.filter-content {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.category-filter {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.filter-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.label-text {
  font-size: 0.9rem;
}

/* Section Ajout de produit */
.add-product {
  background-color: #f4e3be;
  padding: 20px;
  min-width: 200px;
  max-width: 300px;
  height: fit-content;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.add-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.add-form input {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-family: inherit; /* Ensure the font is inherited */
}

.add-form input::placeholder {
  font-family: inherit; /* Ensure the font is inherited */
  color: #999; /* Placeholder color */
}

.add-form button {
  background-color: #a5b68d;
  border: none;
  padding: 10px;
  border-radius: 5px;
  cursor: pointer;
  color: white;
  font-weight: bold;
}

/* Grille des produits */
.grid {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}

.filter-toggle {
  display: none;
  width: 100%;
  padding: 12px;
  background-color: #f4e3be;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  margin-bottom: 10px;
  justify-content: space-between;
  align-items: center;
  color: white;
}

.toggle-icon {
  font-size: 1.5rem;
  line-height: 1;
}

@media (max-width: 768px) {
  .product-grid-content {
    flex-direction: column;
  }

  .filter,
  .add-product {
    max-width: 100%;
    position: static;
  }

  .grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
  }
}

@media (max-width: 480px) {
  .grid {
    grid-template-columns: repeat(1, 1fr);
    gap: 10px;
  }

  .product-grid-title {
    font-size: 1.5rem;
  }

  .label-text {
    font-size: 0.85rem;
  }
}
</style>
