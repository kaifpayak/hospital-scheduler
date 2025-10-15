import { useEffect, useState } from 'react';
import { doctorService } from '../services/DoctorService';

export const DoctorSelector = ({ selectedDoctorId, onDoctorChange, disabled = false }) => {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    async function loadDoctors() {
      const list = await doctorService.getAllDoctors();
      setDoctors(list);
    }
    loadDoctors();
  }, []);

  const selectedDoctor = doctors.find(doc => doc.id === selectedDoctorId);

  // ... (rest of original component)
};
