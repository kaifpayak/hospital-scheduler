import React, { useState } from 'react';
import { doctorService } from '../services/DoctorService';
import { useDateNavigation } from '../hooks/useDateNavigation';
import { ScheduleHeader } from './ScheduleHeader';
import { DayViewCalendar } from './DayViewCalendar';
import { WeekViewCalendar } from './WeekViewCalendar';
import { DoctorSelector } from './DoctorSelector';
import { RoleToggle } from './RoleToggle';
import { LoadingSpinner } from './LoadingSpinner';

export const ScheduleView = () => {
  const [selectedDoctorId, setSelectedDoctorId] = useState('1');
  const [viewMode, setViewMode] = useState('day');
  const [role, setRole] = useState('frontDesk');
  const [isLoading, setIsLoading] = useState(false);

  const {
    currentDate,
    currentDateString,
    nextDay,
    previousDay,
    nextWeek,
    previousWeek,
    setDate,
  } = useDateNavigation(new Date('2025-10-14'));

  const selectedDoctor = doctorService.getDoctorById(selectedDoctorId);

  const handlePrevious = () => {
    viewMode === 'day' ? previousDay() : previousWeek();
  };

  const handleNext = () => {
    viewMode === 'day' ? nextDay() : nextWeek();
  };

  const handleDateChange = (dateString) => {
    setDate(dateString);
  };

  const handleDoctorChange = (doctorId) => {
    setIsLoading(true);
    setTimeout(() => {
      setSelectedDoctorId(doctorId);
      setIsLoading(false);
    }, 200);
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="schedule-view">
      <div className="controls-panel">
        <RoleToggle role={role} onRoleChange={setRole} />
        <DoctorSelector
          selectedDoctorId={selectedDoctorId}
          onDoctorChange={handleDoctorChange}
          disabled={role === 'doctor'}
        />
      </div>

      <ScheduleHeader
        doctor={selectedDoctor}
        currentDate={currentDateString}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onDateChange={handleDateChange}
      />

      <div className="calendar-wrapper">
        {viewMode === 'day' ? (
          <DayViewCalendar doctorId={selectedDoctorId} date={currentDateString} />
        ) : (
          <WeekViewCalendar doctorId={selectedDoctorId} date={currentDate} />
        )}
      </div>

      <div className="legend">
        <h3>Appointment Types</h3>
        <div className="legend-items">
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: '#3b82f6' }}></span>
            <span>Checkup</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: '#10b981' }}></span>
            <span>Consultation</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: '#f59e0b' }}></span>
            <span>Follow-up</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: '#8b5cf6' }}></span>
            <span>Procedure</span>
          </div>
        </div>
      </div>
    </div>
  );
};
