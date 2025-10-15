import React from 'react';
import { formatDate, formatWeekRange } from '../utils/dateHelpers';

export const ScheduleHeader = ({ 
  doctor, 
  currentDate, 
  viewMode, 
  onViewModeChange, 
  onPrevious, 
  onNext,
  onDateChange 
}) => {
  const displayDate = viewMode === 'day' 
    ? formatDate(currentDate) 
    : formatWeekRange(currentDate);

  return (
    <div className="schedule-header">
      <div className="header-top">
        <h1 className="doctor-title">
          {doctor.name} - {doctor.specialty}
        </h1>
        <div className="view-mode-toggle">
          <button
            className={viewMode === 'day' ? 'active' : ''}
            onClick={() => onViewModeChange('day')}
          >
            Day View
          </button>
          <button
            className={viewMode === 'week' ? 'active' : ''}
            onClick={() => onViewModeChange('week')}
          >
            Week View
          </button>
        </div>
      </div>

      <div className="header-controls">
        <div className="date-navigation">
          <button onClick={onPrevious} className="nav-button">
            ← {viewMode === 'day' ? 'Previous Day' : 'Previous Week'}
          </button>
          <div className="current-date">{displayDate}</div>
          <button onClick={onNext} className="nav-button">
            {viewMode === 'day' ? 'Next Day' : 'Next Week'} →
          </button>
        </div>
        <div className="date-picker-container">
          <input
            type="date"
            value={currentDate}
            onChange={(e) => onDateChange(e.target.value)}
            className="date-picker"
          />
        </div>
      </div>
    </div>
  );
};
