import { defineStore } from 'pinia';
import { ref, watch } from 'vue';

export interface Appointment {
  id: number;
  date: Date;
  time: string;
  userId: string;
}

export const useAppointmentsStore = defineStore('appointments', () => {
  const appointments = ref<Appointment[]>([]);
  const STORAGE_KEY = 'appointments';

  // Charger les rendez-vous depuis le localStorage
  const loadAppointments = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      appointments.value = JSON.parse(stored).map((apt: any) => ({
        ...apt,
        date: new Date(apt.date)
      }));
    }
  };

  // Sauvegarder les rendez-vous dans le localStorage
  const saveAppointments = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments.value));
  };

  // Ajouter un nouveau rendez-vous
  const addAppointment = (date: Date, time: string, userId: string) => {
    const maxId = appointments.value.reduce((max, apt) => Math.max(max, apt.id), 0);
    const newAppointment: Appointment = {
      id: maxId + 1,
      date,
      time,
      userId
    };
    appointments.value.push(newAppointment);
    saveAppointments();
  };

  // Annuler un rendez-vous
  const cancelAppointment = (id: number) => {
    appointments.value = appointments.value.filter(apt => apt.id !== id);
    saveAppointments();
  };

  // Obtenir les rendez-vous d'un utilisateur
  const getUserAppointments = (userId: string) => {
    return appointments.value.filter(apt => apt.userId === userId);
  };

  // Charger les rendez-vous au démarrage
  loadAppointments();

  // Observer les changements et sauvegarder
  watch(appointments, saveAppointments, { deep: true });

  return {
    appointments,
    addAppointment,
    cancelAppointment,
    getUserAppointments,
    loadAppointments
  };
});