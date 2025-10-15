import { useState, useEffect, useMemo } from 'react';
import { appointmentService } from '../services/AppointmentService';
import { TimeSlot } from '../models/TimeSlot';

export const useAppointmentScheduler = (doctorId, date, viewMode = 'day') => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    async function fetchData() {
      try {
        let result;
        if (viewMode === 'day') {
          result = await appointmentService.getAppointmentsByDoctorAndDate(doctorId, date);
        } else {
          // For week view you may need to implement week API
          result = await appointmentService.getAllAppointments();
          // Filter result by doctor and week dates here if needed
          result = result.filter(apt => apt.doctorId === doctorId);  
        }
        setAppointments(result);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    }
    fetchData();
  }, [doctorId, date, viewMode]);

  const timeSlots = useMemo(() => TimeSlot.generateTimeSlots(8, 18, 30), []);
  const getAppointmentColor = (type) => appointmentService.getAppointmentTypeColor(type);

  return {
    appointments,
    timeSlots,
    loading,
    error,
    getAppointmentColor,
  };
};
