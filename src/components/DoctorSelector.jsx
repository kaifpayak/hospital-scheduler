import React from 'react';
import { doctorService } from '../services/DoctorService';

export const DoctorSelector = ({ selectedDoctorId, onDoctorChange, disabled = false }) => {
  const doctors = doctorService.getAllDoctors();
  const selectedDoctor = doctorService.getDoctorById(selectedDoctorId);

  return (
    <div className="doctor-selector">
      <label htmlFor="doctor-select">Select Doctor:</label>
      <select
        id="doctor-select"
        value={selectedDoctorId}
        onChange={(e) => onDoctorChange(e.target.value)}
        disabled={disabled}
        className="doctor-select"
      >
        {doctors.map(doctor => (
          <option key={doctor.id} value={doctor.id}>
            {doctor.name}
          </option>
        ))}
      </select>
      {selectedDoctor && (
        <div className="doctor-info">
          <span className="specialty">{selectedDoctor.specialty}</span>
          <span className="working-hours">• {selectedDoctor.workingHours}</span>
        </div>
      )}
    </div>
  );
};
