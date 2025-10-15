import { 
  MOCK_APPOINTMENTS, 
  getAppointmentsByDoctor,
  getAppointmentsByDoctorAndDate,
  getAppointmentsByDoctorAndWeek,
  getPatientById
} from '../data/mockData';

class AppointmentService {
  getAllAppointments() {
    return MOCK_APPOINTMENTS;
  }

  getAppointmentsByDoctorAndDate(doctorId, date) {
    return getAppointmentsByDoctorAndDate(doctorId, date);
  }

  getAppointmentsByDoctorAndWeek(doctorId, startDate) {
    return getAppointmentsByDoctorAndWeek(doctorId, startDate);
  }

  getAppointmentTypeColor(type) {
    const colors = {
      'checkup': '#3b82f6',
      'consultation': '#10b981',
      'follow-up': '#f59e0b',
      'procedure': '#8b5cf6'
    };
    return colors[type.toLowerCase()] || '#6b7280';
  }

  // Get appointment with patient details
  getAppointmentWithPatient(appointment) {
    const patient = getPatientById(appointment.patientId);
    return {
      ...appointment,
      patientName: patient ? patient.name : 'Unknown Patient'
    };
  }

  // Get appointments with patient details
  getAppointmentsWithPatients(appointments) {
    return appointments.map(apt => this.getAppointmentWithPatient(apt));
  }
}

export const appointmentService = new AppointmentService();
