export const formatTime = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${mins.toString().padStart(2, '0')} ${period}`;
};

export const timeStringToMinutes = (timeString) => {
  const [hours, minutes] = timeString.split(':').map(Number);
  return hours * 60 + minutes;
};

export const getTimeSlotHeight = (duration) => {
  // Each 30-minute slot is 60px tall
  return (duration / 30) * 60;
};

export const getTimeSlotPosition = (startTime) => {
  const startMinutes = timeStringToMinutes(startTime);
  const baseMinutes = 8 * 60; // 8 AM start
  const relativeMinutes = startMinutes - baseMinutes;
  return (relativeMinutes / 30) * 60; // 60px per 30-minute slot
};
