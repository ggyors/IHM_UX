<script setup lang="ts">
import { ref } from "vue";
import IconArrow from "@/assets/icons/IconArrow.vue";

const currentSlideIndex = ref(-1);

function nextSlide() {
  currentSlideIndex.value = -currentSlideIndex.value;
}
</script>

<template>
  <div class="carousel">
    <div v-if="currentSlideIndex === -1" class="slide">
      <div class="slide-content">
        <img src="@/assets/carrousel/1.png" alt="Image 1" width="300" />
        <img src="@/assets/carrousel/2.png" alt="Image 2" width="280" />
        <img src="@/assets/carrousel/3.png" alt="Image 3" width="260" />
      </div>
      <button :onClick="nextSlide" class="next-button" aria-label="Next slide">
        <IconArrow class="arrow-icon" />
      </button>
    </div>

    <div v-else-if="currentSlideIndex === 1" class="slide">
      <div class="slide-content">
        <img src="@/assets/carrousel/4.png" alt="Image 4" width="300" />
        <img src="@/assets/carrousel/5.png" alt="Image 5" width="300" />
        <img src="@/assets/carrousel/6.png" alt="Image 6" width="300" />
      </div>
      <button :onClick="nextSlide" class="prev-button" aria-label="Previous slide">
        <IconArrow class="arrow-icon arrow-icon-left" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.carousel {
  margin-top: 20px;
  background-color: #a5b68d;
  border-radius: 10px;
  position: relative;
  overflow: hidden;
}

.slide {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
}

.slide-content {
  display: flex;
  align-items: center;
  justify-content: space-around;
  width: 80%;
  padding: 20px 0;
}

.slide-content img {
  margin: 0 10px;
  height: auto;
}

.next-button,
.prev-button {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: white;
  border: 1px solid #000;
  padding: 8px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
}

.next-button {
  right: 10px;
}

.prev-button {
  left: 10px;
}

.arrow-icon {
  width: 24px;
  height: 24px;
}

.arrow-icon-left {
  transform: rotate(180deg);
}

@media (max-width: 1000px) {
  .next-button,
  .prev-button {
    position: static;
    transform: none;
    margin-top: 10px;
    display: flex;
  }

  .slide {
    flex-direction: column;
  }
}
</style>
