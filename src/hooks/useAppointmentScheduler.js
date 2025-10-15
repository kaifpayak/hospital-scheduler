import { useState, useEffect, useMemo } from 'react';
import { appointmentService } from '../services/AppointmentService';
import { TimeSlot } from '../models/TimeSlot';

export const useAppointmentScheduler = (doctorId, date, viewMode = 'day') => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    
    try {
      let rawAppointments = [];
      
      if (viewMode === 'day') {
        rawAppointments = appointmentService.getAppointmentsByDoctorAndDate(doctorId, date);
      } else {
        rawAppointments = appointmentService.getAppointmentsByDoctorAndWeek(doctorId, date);
      }
      
      // Add patient names to appointments
      const appointmentsWithPatients = appointmentService.getAppointmentsWithPatients(rawAppointments);
      
      setAppointments(appointmentsWithPatients);
    } catch (err) {
      setError(err.message);
      setAppointments([]);
    } finally {
      // Simulate loading delay for better UX
      setTimeout(() => {
        setLoading(false);
      }, 200);
    }
  }, [doctorId, date, viewMode]);

  const timeSlots = useMemo(() => {
    return TimeSlot.generateTimeSlots(8, 18, 30);
  }, []);

  const getAppointmentColor = (type) => {
    return appointmentService.getAppointmentTypeColor(type);
  };

  return {
    appointments,
    timeSlots,
    loading,
    error,
    getAppointmentColor,
  };
};
