import React from 'react';
import { getTimeSlotHeight, getTimeSlotPosition } from '../utils/timeHelpers';

export const AppointmentCard = ({ appointment, color }) => {
  const height = getTimeSlotHeight(appointment.duration);
  const top = getTimeSlotPosition(appointment.startTime);

  return (
    <div
      className="appointment-card"
      style={{
        backgroundColor: color,
        height: `${height}px`,
        top: `${top}px`,
      }}
    >
      <div className="appointment-patient">{appointment.patientName}</div>
      <div className="appointment-type">{appointment.type}</div>
      <div className="appointment-duration">{appointment.duration} min</div>
    </div>
  );
};
