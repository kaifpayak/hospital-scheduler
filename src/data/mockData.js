// src/data/mockData.js

export const MOCK_DOCTORS = [
  {
    id: 'doc-1',
    name: 'Dr. Sarah Chen',
    specialty: 'Cardiology',
    email: 'sarah.chen@hospital.com',
    phone: '(555) 123-4567',
    workingHours: '9 AM - 5 PM',
  },
  {
    id: 'doc-2',
    name: 'Dr. Michael Rodriguez',
    specialty: 'Pediatrics',
    email: 'michael.rodriguez@hospital.com',
    phone: '(555) 234-5678',
    workingHours: '8 AM - 4 PM',
  },
  {
    id: 'doc-3',
    name: 'Dr. Emily Johnson',
    specialty: 'General Practice',
    email: 'emily.johnson@hospital.com',
    phone: '(555) 345-6789',
    workingHours: '10 AM - 6 PM',
  },
];

export const MOCK_PATIENTS = [
  { id: 'pat-1', name: 'John Smith', email: 'john.smith@email.com', phone: '(555) 111-0001', dateOfBirth: '1985-03-15' },
  { id: 'pat-2', name: 'Emma Johnson', email: 'emma.j@email.com', phone: '(555) 111-0002', dateOfBirth: '1990-07-22' },
  { id: 'pat-3', name: 'Michael Brown', email: 'michael.b@email.com', phone: '(555) 111-0003', dateOfBirth: '1978-11-30' },
  { id: 'pat-4', name: 'Sophia Davis', email: 'sophia.d@email.com', phone: '(555) 111-0004', dateOfBirth: '1995-01-08' },
  { id: 'pat-5', name: 'William Garcia', email: 'william.g@email.com', phone: '(555) 111-0005', dateOfBirth: '1982-05-19' },
  { id: 'pat-6', name: 'Olivia Martinez', email: 'olivia.m@email.com', phone: '(555) 111-0006', dateOfBirth: '1988-09-25' },
  { id: 'pat-7', name: 'James Wilson', email: 'james.w@email.com', phone: '(555) 111-0007', dateOfBirth: '1975-12-03' },
  { id: 'pat-8', name: 'Ava Anderson', email: 'ava.a@email.com', phone: '(555) 111-0008', dateOfBirth: '1992-04-17' },
  { id: 'pat-9', name: 'Robert Taylor', email: 'robert.t@email.com', phone: '(555) 111-0009', dateOfBirth: '1980-08-11' },
  { id: 'pat-10', name: 'Isabella Thomas', email: 'isabella.t@email.com', phone: '(555) 111-0010', dateOfBirth: '1987-02-28' },
  { id: 'pat-11', name: 'David Moore', email: 'david.m@email.com', phone: '(555) 111-0011', dateOfBirth: '1973-06-14' },
  { id: 'pat-12', name: 'Mia Jackson', email: 'mia.j@email.com', phone: '(555) 111-0012', dateOfBirth: '1991-10-20' },
  { id: 'pat-13', name: 'Joseph Martin', email: 'joseph.m@email.com', phone: '(555) 111-0013', dateOfBirth: '1984-03-07' },
  { id: 'pat-14', name: 'Charlotte Lee', email: 'charlotte.l@email.com', phone: '(555) 111-0014', dateOfBirth: '1989-07-15' },
  { id: 'pat-15', name: 'Daniel White', email: 'daniel.w@email.com', phone: '(555) 111-0015', dateOfBirth: '1977-11-22' },
  { id: 'pat-16', name: 'Amelia Harris', email: 'amelia.h@email.com', phone: '(555) 111-0016', dateOfBirth: '1993-05-30' },
  { id: 'pat-17', name: 'Matthew Clark', email: 'matthew.c@email.com', phone: '(555) 111-0017', dateOfBirth: '1981-09-08' },
  { id: 'pat-18', name: 'Harper Lewis', email: 'harper.l@email.com', phone: '(555) 111-0018', dateOfBirth: '1986-01-25' },
  { id: 'pat-19', name: 'Christopher Walker', email: 'christopher.w@email.com', phone: '(555) 111-0019', dateOfBirth: '1974-04-12' },
  { id: 'pat-20', name: 'Evelyn Hall', email: 'evelyn.h@email.com', phone: '(555) 111-0020', dateOfBirth: '1994-08-19' },
];

function getWeekDate(dayOffset, hour, minute) {
  const now = new Date();
  const monday = new Date(now);
  monday.setDate(now.getDate() - now.getDay() + 1);
  const date = new Date(monday);
  date.setDate(monday.getDate() + dayOffset);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString().split('T')[0]; // Return YYYY-MM-DD format
}

function formatTime(hour, minute) {
  return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
}

export const MOCK_APPOINTMENTS = [
  // Monday appointments
  { id: 'apt-1', patientId: 'pat-1', doctorId: 'doc-1', type: 'checkup', date: getWeekDate(0, 9, 0), startTime: formatTime(9, 0), duration: 30 },
  { id: 'apt-2', patientId: 'pat-2', doctorId: 'doc-1', type: 'consultation', date: getWeekDate(0, 10, 0), startTime: formatTime(10, 0), duration: 60 },
  { id: 'apt-3', patientId: 'pat-3', doctorId: 'doc-1', type: 'follow-up', date: getWeekDate(0, 11, 30), startTime: formatTime(11, 30), duration: 30 },
  { id: 'apt-4', patientId: 'pat-4', doctorId: 'doc-1', type: 'procedure', date: getWeekDate(0, 13, 0), startTime: formatTime(13, 0), duration: 90 },
  
  { id: 'apt-5', patientId: 'pat-5', doctorId: 'doc-2', type: 'checkup', date: getWeekDate(0, 8, 0), startTime: formatTime(8, 0), duration: 30 },
  { id: 'apt-6', patientId: 'pat-6', doctorId: 'doc-2', type: 'consultation', date: getWeekDate(0, 9, 0), startTime: formatTime(9, 0), duration: 60 },
  { id: 'apt-7', patientId: 'pat-7', doctorId: 'doc-2', type: 'follow-up', date: getWeekDate(0, 11, 0), startTime: formatTime(11, 0), duration: 30 },
  
  { id: 'apt-8', patientId: 'pat-8', doctorId: 'doc-3', type: 'checkup', date: getWeekDate(0, 10, 0), startTime: formatTime(10, 0), duration: 30 },
  { id: 'apt-9', patientId: 'pat-9', doctorId: 'doc-3', type: 'consultation', date: getWeekDate(0, 11, 0), startTime: formatTime(11, 0), duration: 60 },
  { id: 'apt-10', patientId: 'pat-10', doctorId: 'doc-3', type: 'follow-up', date: getWeekDate(0, 13, 0), startTime: formatTime(13, 0), duration: 30 },
  
  // Tuesday appointments
  { id: 'apt-11', patientId: 'pat-11', doctorId: 'doc-1', type: 'consultation', date: getWeekDate(1, 9, 30), startTime: formatTime(9, 30), duration: 60 },
  { id: 'apt-12', patientId: 'pat-12', doctorId: 'doc-1', type: 'checkup', date: getWeekDate(1, 11, 0), startTime: formatTime(11, 0), duration: 30 },
  { id: 'apt-13', patientId: 'pat-13', doctorId: 'doc-1', type: 'follow-up', date: getWeekDate(1, 14, 0), startTime: formatTime(14, 0), duration: 30 },
  
  { id: 'apt-14', patientId: 'pat-14', doctorId: 'doc-2', type: 'checkup', date: getWeekDate(1, 8, 30), startTime: formatTime(8, 30), duration: 30 },
  { id: 'apt-15', patientId: 'pat-15', doctorId: 'doc-2', type: 'consultation', date: getWeekDate(1, 10, 0), startTime: formatTime(10, 0), duration: 60 },
  
  { id: 'apt-16', patientId: 'pat-16', doctorId: 'doc-3', type: 'checkup', date: getWeekDate(1, 10, 30), startTime: formatTime(10, 30), duration: 30 },
  { id: 'apt-17', patientId: 'pat-17', doctorId: 'doc-3', type: 'consultation', date: getWeekDate(1, 12, 0), startTime: formatTime(12, 0), duration: 60 },
  
  // Wednesday appointments
  { id: 'apt-18', patientId: 'pat-18', doctorId: 'doc-1', type: 'procedure', date: getWeekDate(2, 9, 0), startTime: formatTime(9, 0), duration: 90 },
  { id: 'apt-19', patientId: 'pat-19', doctorId: 'doc-1', type: 'consultation', date: getWeekDate(2, 11, 0), startTime: formatTime(11, 0), duration: 60 },
  
  { id: 'apt-20', patientId: 'pat-20', doctorId: 'doc-2', type: 'checkup', date: getWeekDate(2, 8, 0), startTime: formatTime(8, 0), duration: 30 },
  { id: 'apt-21', patientId: 'pat-1', doctorId: 'doc-2', type: 'follow-up', date: getWeekDate(2, 12, 0), startTime: formatTime(12, 0), duration: 30 },
  
  // Thursday appointments
  { id: 'apt-22', patientId: 'pat-2', doctorId: 'doc-1', type: 'checkup', date: getWeekDate(3, 9, 0), startTime: formatTime(9, 0), duration: 30 },
  { id: 'apt-23', patientId: 'pat-3', doctorId: 'doc-1', type: 'consultation', date: getWeekDate(3, 10, 30), startTime: formatTime(10, 30), duration: 60 },
  
  { id: 'apt-24', patientId: 'pat-4', doctorId: 'doc-2', type: 'checkup', date: getWeekDate(3, 8, 30), startTime: formatTime(8, 30), duration: 30 },
  { id: 'apt-25', patientId: 'pat-5', doctorId: 'doc-2', type: 'consultation', date: getWeekDate(3, 10, 0), startTime: formatTime(10, 0), duration: 60 },
  
  { id: 'apt-26', patientId: 'pat-6', doctorId: 'doc-3', type: 'checkup', date: getWeekDate(3, 10, 0), startTime: formatTime(10, 0), duration: 30 },
  { id: 'apt-27', patientId: 'pat-7', doctorId: 'doc-3', type: 'consultation', date: getWeekDate(3, 11, 30), startTime: formatTime(11, 30), duration: 60 },
  
  // Friday appointments
  { id: 'apt-28', patientId: 'pat-8', doctorId: 'doc-1', type: 'checkup', date: getWeekDate(4, 9, 0), startTime: formatTime(9, 0), duration: 30 },
  { id: 'apt-29', patientId: 'pat-9', doctorId: 'doc-1', type: 'follow-up', date: getWeekDate(4, 13, 0), startTime: formatTime(13, 0), duration: 30 },
  
  { id: 'apt-30', patientId: 'pat-10', doctorId: 'doc-2', type: 'checkup', date: getWeekDate(4, 8, 0), startTime: formatTime(8, 0), duration: 30 },
  
  { id: 'apt-31', patientId: 'pat-11', doctorId: 'doc-3', type: 'checkup', date: getWeekDate(4, 10, 0), startTime: formatTime(10, 0), duration: 30 },
  { id: 'apt-32', patientId: 'pat-12', doctorId: 'doc-3', type: 'consultation', date: getWeekDate(4, 12, 0), startTime: formatTime(12, 0), duration: 60 },
];

// Helper functions
export const getDoctorById = (id) => {
  return MOCK_DOCTORS.find(d => d.id === id);
};

export const getPatientById = (id) => {
  return MOCK_PATIENTS.find(p => p.id === id);
};

export const getAppointmentsByDoctor = (doctorId) => {
  return MOCK_APPOINTMENTS.filter(apt => apt.doctorId === doctorId);
};

export const getAppointmentsByDoctorAndDate = (doctorId, date) => {
  return MOCK_APPOINTMENTS.filter(apt => 
    apt.doctorId === doctorId && apt.date === date
  );
};

export const getAppointmentsByDoctorAndWeek = (doctorId, startDate) => {
  const weekDates = getWeekDatesArray(startDate);
  return MOCK_APPOINTMENTS.filter(apt => 
    apt.doctorId === doctorId && weekDates.includes(apt.date)
  );
};

export const getWeekDatesArray = (startDate) => {
  const dates = [];
  const current = new Date(startDate);
  
  // Find Monday of the week
  const dayOfWeek = current.getDay();
  const diff = current.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
  current.setDate(diff);
  
  for (let i = 0; i < 7; i++) {
    const year = current.getFullYear();
    const month = String(current.getMonth() + 1).padStart(2, '0');
    const day = String(current.getDate()).padStart(2, '0');
    dates.push(`${year}-${month}-${day}`);
    current.setDate(current.getDate() + 1);
  }
  
  return dates;
};
