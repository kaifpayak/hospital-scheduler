import { MOCK_DOCTORS, getDoctorById } from '../data/mockData';

class DoctorService {
  getAllDoctors() {
    return MOCK_DOCTORS;
  }

  getDoctorById(doctorId) {
    return getDoctorById(doctorId);
  }

  getDoctorWorkingHours(doctorId) {
    const doctor = this.getDoctorById(doctorId);
    return doctor ? doctor.workingHours : null;
  }
}

export const doctorService = new DoctorService();
