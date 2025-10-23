<template>
  <div class="appointments-section">
    <h2>Mes rendez-vous</h2>
    <div v-if="userAppointments.length === 0" class="no-appointments">
      Aucun rendez-vous programmé
    </div>
    <div v-else class="appointments-list">
      <div v-for="appointment in userAppointments" :key="appointment.id" class="appointment-card">
        <div class="appointment-info">
          <div class="appointment-date">{{ formatDate(appointment.date) }}</div>
          <div class="appointment-time">{{ appointment.time }}</div>
        </div>
        <button @click="handleCancelAppointment(appointment.id)" class="cancel-btn" title="Annuler le rendez-vous">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" fill="currentColor"/>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useAppointmentsStore } from '@/stores/appointments';

const authStore = useAuthStore();
const appointmentsStore = useAppointmentsStore();

const userAppointments = computed(() => {
  return appointmentsStore.getUserAppointments(authStore.user?.email || '');
});

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('fr-FR', { 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  });
};

const handleCancelAppointment = (id: number) => {
  appointmentsStore.cancelAppointment(id);
};
</script>

<style scoped>
.appointments-section {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-top: 2rem;
  width: 100%;
}

.appointments-section h2 {
  margin-bottom: 1.5rem;
  color: #333;
}

.no-appointments {
  text-align: center;
  color: #666;
  padding: 2rem;
}

.appointments-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.appointment-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background-color: #f8f9fa;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.appointment-card:hover {
  background-color: #f0f1f2;
}

.appointment-info {
  display: flex;
  gap: 1rem;
}

.appointment-date {
  font-weight: 500;
}

.appointment-time {
  color: #666;
}

.cancel-btn {
  background: none;
  border: none;
  color: #dc2626;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 4px;
  transition: all 0.2s ease;
}

.cancel-btn:hover {
  background-color: #fee2e2;
}
</style>