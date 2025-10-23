import { ref, watch } from 'vue';

export interface Appointment {
  id: number;
  date: Date;
  time: string;
  userId: string;
}

const STORAGE_KEY = 'appointments';

export const useAppointments = (userId: string) => {
  const appointments = ref<Appointment[]>([]);

  // Load appointments from localStorage
  const loadAppointments = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      appointments.value = parsed.map((apt: any) => ({
        ...apt,
        date: new Date(apt.date)
      })).filter((apt: Appointment) => apt.userId === userId);
    }
  };

  // Save appointments to localStorage
  const saveAppointments = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments.value));
  };

  // Add new appointment
  const addAppointment = (date: Date, time: string) => {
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

  // Cancel appointment
  const cancelAppointment = (id: number) => {
    const index = appointments.value.findIndex(apt => apt.id === id);
    if (index !== -1) {
      appointments.value.splice(index, 1);
      saveAppointments();
    }
  };

  // Watch for changes and save to localStorage
  watch(appointments, saveAppointments, { deep: true });

  // Initial load
  loadAppointments();

  return {
    appointments,
    addAppointment,
    cancelAppointment
  };
};