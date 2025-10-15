export class TimeSlot {
  constructor(start, end) {
    this.start = start;
    this.end = end;
  }

  overlaps(other) {
    return this.start < other.end && this.end > other.start;
  }

  static fromAppointment(appointment) {
    const [hours, minutes] = appointment.startTime.split(':').map(Number);
    const startMinutes = hours * 60 + minutes;
    const endMinutes = startMinutes + appointment.duration;
    
    return new TimeSlot(startMinutes, endMinutes);
  }

  static generateTimeSlots(startHour = 8, endHour = 18, intervalMinutes = 30) {
    const slots = [];
    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += intervalMinutes) {
        const start = hour * 60 + minute;
        const end = start + intervalMinutes;
        if (end <= endHour * 60) {
          slots.push(new TimeSlot(start, end));
        }
      }
    }
    return slots;
  }
}
