import React from 'react';
import { formatTime } from '../utils/timeHelpers';

export const TimelineGrid = ({ timeSlots }) => {
  return (
    <div className="timeline-grid">
      {timeSlots.map((slot, index) => (
        <div key={index} className="time-slot">
          <div className="time-label">{formatTime(slot.start)}</div>
          <div className="time-line"></div>
        </div>
      ))}
    </div>
  );
};
