import React from 'react';
import { TimelineGrid } from './TimelineGrid';
import { AppointmentCard } from './AppointmentCard';
import { useAppointmentScheduler } from '../hooks/useAppointmentScheduler';

export const DayViewCalendar = ({ doctorId, date }) => {
  const { appointments, timeSlots, loading, getAppointmentColor } = useAppointmentScheduler(
    doctorId,
    date,
    'day'
  );

  if (loading) {
    return <div className="calendar-loading">Loading...</div>;
  }

  return (
    <div className="day-view-calendar">
      <div className="calendar-container">
        <TimelineGrid timeSlots={timeSlots} />
        <div className="appointments-column">
          {appointments.length === 0 ? (
            <div className="empty-state">
              <p>No appointments scheduled for this day</p>
            </div>
          ) : (
            <div className="appointments-container">
              {appointments.map(appointment => (
                <AppointmentCard
                  key={appointment.id}
                  appointment={appointment}
                  color={getAppointmentColor(appointment.type)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
