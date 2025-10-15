import { useState } from 'react';
import { dateToString } from '../utils/dateHelpers';

export const useDateNavigation = (initialDate = new Date()) => {
  const [currentDate, setCurrentDate] = useState(initialDate);

  const nextDay = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 1);
    setCurrentDate(newDate);
  };

  const previousDay = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 1);
    setCurrentDate(newDate);
  };

  const nextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  const previousWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const setDate = (date) => {
    setCurrentDate(new Date(date));
  };

  const currentDateString = dateToString(currentDate);

  return {
    currentDate,
    currentDateString,
    nextDay,
    previousDay,
    nextWeek,
    previousWeek,
    setDate,
  };
};
