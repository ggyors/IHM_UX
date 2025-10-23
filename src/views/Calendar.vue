<template>
  <Header/>
  <div class="calendar-page">
    <div class="calendar-container">
      <VueDatePicker v-model="selectedDate" inline auto-apply />
    </div>
    <div class="availability-container">
      <h2>Horaires disponibles</h2>
      <div class="availability-options">
        <div class="availability-option" v-for="(time, index) in availableTimes" :key="index">
          <input type="radio" :id="'time-' + index" v-model="selectedTime" :value="time" />
          <label :for="'time-' + index">{{ time }}</label>
        </div>
        <button
          class="confirm-btn"
          v-if="selectedTime && selectedDate"
          @click="confirmAppointment"
        >
          <span class="confirm-btn-text">Confirmer</span>
        </button>
      </div>
    </div>
    <AppointmentList />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import VueDatePicker from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css';
import Header from "@/components/Header.vue";
import AppointmentList from "@/components/AppointmentList.vue";
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useAppointmentsStore } from '@/stores/appointments';

const router = useRouter();
const authStore = useAuthStore();
const appointmentsStore = useAppointmentsStore();

const selectedDate = ref<Date | null>(null);
const selectedTime = ref<string | null>(null);
const availableTimes = ['17h - 17h15', '17h15 - 17h30', '17h30 - 17h45', '17h45 - 18h'];

const formatDate = (date: Date | null) => {
  return date?.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }) || '';
};

const confirmAppointment = () => {
  if (selectedDate.value && selectedTime.value && authStore.user?.email) {
    appointmentsStore.addAppointment(selectedDate.value, selectedTime.value, authStore.user.email);
    router.push({
      name: 'confirmation',
      query: {
        date: formatDate(selectedDate.value),
        time: selectedTime.value
      }
    });
  }
};
</script>

<style scoped>
.calendar-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.calendar-container,
.availability-container {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  width: 100%;
}

.availability-container {
  width: 100%;
}

.availability-options {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;
}

.availability-option {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.2s ease;
}

.availability-option:hover {
  background-color: #f8f9fa;
}

.confirm-btn {
  margin-top: 2rem;
  background-color: #a5b68d;
  color: white;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  transition: background-color 0.2s ease;
}

.confirm-btn:hover {
  background-color: #94a57c;
}

.confirm-btn-text {
  text-align: center;
}

@media (min-width: 768px) {
  .calendar-page {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
  }

  .calendar-container,
  .availability-container {
    flex: 1;
    min-width: 300px;
    max-width: 500px;
  }
}
</style>

