import React from 'react';
import { getWeekDates, getDayName, getDayNumber, dateToString } from '../utils/dateHelpers';
import { formatTime } from '../utils/timeHelpers';
import { useAppointmentScheduler } from '../hooks/useAppointmentScheduler';
import { getTimeSlotHeight, getTimeSlotPosition } from '../utils/timeHelpers';

export const WeekViewCalendar = ({ doctorId, date }) => {
  const weekDates = getWeekDates(date);
  const { appointments, timeSlots, loading, getAppointmentColor } = useAppointmentScheduler(
    doctorId,
    dateToString(weekDates[0]),
    'week'
  );

  const getAppointmentsForDate = (dateObj) => {
    const dateStr = dateToString(dateObj);
    return appointments.filter(apt => apt.date === dateStr);
  };

  if (loading) {
    return <div className="calendar-loading">Loading...</div>;
  }

  return (
    <div className="week-view-calendar">
      <div className="week-grid">
        {/* Header row with day names and dates */}
        <div className="week-header">
          <div className="time-column-header">Time</div>
          {weekDates.map((dateObj, index) => (
            <div key={index} className="day-header">
              <div className="day-name">{getDayName(dateObj)}</div>
              <div className="day-number">{getDayNumber(dateObj)}</div>
            </div>
          ))}
        </div>

        {/* Time slots with appointments */}
        <div className="week-body">
          <div className="time-column">
            {timeSlots.map((slot, index) => (
              <div key={index} className="time-slot-week">
                <span className="time-label-week">{formatTime(slot.start)}</span>
              </div>
            ))}
          </div>

          {weekDates.map((dateObj, dayIndex) => (
            <div key={dayIndex} className="day-column">
              {timeSlots.map((slot, slotIndex) => (
                <div key={slotIndex} className="time-slot-week">
                  <div className="slot-line"></div>
                </div>
              ))}
              <div className="day-appointments">
                {getAppointmentsForDate(dateObj).map(appointment => {
                  const height = getTimeSlotHeight(appointment.duration);
                  const top = getTimeSlotPosition(appointment.startTime);
                  const color = getAppointmentColor(appointment.type);

                  return (
                    <div
                      key={appointment.id}
                      className="week-appointment"
                      style={{
                        backgroundColor: color,
                        height: `${height}px`,
                        top: `${top}px`,
                      }}
                    >
                      <div className="week-apt-patient">{appointment.patientName}</div>
                      <div className="week-apt-type">{appointment.type}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
