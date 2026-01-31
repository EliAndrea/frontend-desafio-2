
import apiClient from './apiClient';

export type AppointmentType = 'EVALUACION' | 'TRATAMIENTO';

export type Slot = {
  start: string;
  end: string;
}

export const getSlots = async (date: string, appointmentType: AppointmentType) => {
  const response = await apiClient.get(`slots?date=${date}&appointmentType=${appointmentType}`);
  return response.data;
}

type requestBookSlot = {
  start: string;
  end: string;
  type: AppointmentType;
}

export const bookSlot = async (slot: Slot, type: AppointmentType) => {
  const data: requestBookSlot = {
    start: slot.start,
    end: slot.end,
    type
  }
  const response = await apiClient.post(`slots/book`, data);
  return response.data;
}