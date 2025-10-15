class AppointmentService {
  constructor() {
    this.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  }

  async getAllAppointments() {
    try {
      const response = await fetch(`${this.baseURL}/appointments`);
      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error('Error fetching appointments:', error);
      return [];
    }
  }

  async getAppointmentsByDoctorAndDate(doctorId, date) {
    try {
      const response = await fetch(`${this.baseURL}/appointments/doctor/${doctorId}/date/${date}`);
      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error('Error fetching appointments:', error);
      return [];
    }
  }

  async getAppointmentsByDoctorAndWeek(doctorId, startDate) {
    // Implement this as needed using your date logic or endpoints
    // For now, fallback to getting all and filtering in frontend (see hooks)
    return this.getAllAppointments();
  }

  getAppointmentTypeColor(type) {
    const colors = {
      'Checkup': '#3b82f6',
      'Consultation': '#10b981',
      'Follow-up': '#f59e0b',
      'Procedure': '#8b5cf6'
    };
    return colors[type] || '#6b7280';
  }
}

export const appointmentService = new AppointmentService();
