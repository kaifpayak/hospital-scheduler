class DoctorService {
  constructor() {
    this.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  }

  async getAllDoctors() {
    try {
      const response = await fetch(`${this.baseURL}/doctors`);
      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error('Error fetching doctors:', error);
      return [];
    }
  }

  async getDoctorById(doctorId) {
    try {
      const response = await fetch(`${this.baseURL}/doctors/${doctorId}`);
      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error('Error fetching doctor:', error);
      return null;
    }
  }
}

export const doctorService = new DoctorService();
