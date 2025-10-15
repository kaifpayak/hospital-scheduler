export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
  return date.toLocaleDateString('en-US', options);
};

export const getWeekDates = (startDate) => {
  const dates = [];
  const current = new Date(startDate);
  
  // Find Monday of the week
  const dayOfWeek = current.getDay();
  const diff = current.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
  current.setDate(diff);
  
  for (let i = 0; i < 7; i++) {
    dates.push(new Date(current));
    current.setDate(current.getDate() + 1);
  }
  
  return dates;
};

export const formatWeekRange = (startDate) => {
  const dates = getWeekDates(startDate);
  const start = dates[0];
  const end = dates[6];
  
  const monthStart = start.toLocaleDateString('en-US', { month: 'short' });
  const monthEnd = end.toLocaleDateString('en-US', { month: 'short' });
  const year = start.getFullYear();
  
  if (monthStart === monthEnd) {
    return `${monthStart} ${start.getDate()}-${end.getDate()}, ${year}`;
  } else {
    return `${monthStart} ${start.getDate()} - ${monthEnd} ${end.getDate()}, ${year}`;
  }
};

export const dateToString = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getDayName = (date) => {
  return date.toLocaleDateString('en-US', { weekday: 'short' });
};

export const getDayNumber = (date) => {
  return date.getDate();
};
