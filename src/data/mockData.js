export const doctors = [
  { id: "1", name: "Dr. Sarah Chen", specialty: "Cardiology", workingHours: "8 AM - 4 PM" },
  { id: "2", name: "Dr. Raj Patel", specialty: "Dermatology", workingHours: "10 AM - 6 PM" },
  { id: "3", name: "Dr. Emily Wong", specialty: "Neurology", workingHours: "9 AM - 5 PM" },
];

export const appointments = [
  // Dr. Sarah Chen - Cardiology (ID: 1) - Week of Oct 14-20, 2025
  { id: "a1", doctorId: "1", patientName: "John Doe", type: "Checkup", date: "2025-10-14", startTime: "08:30", duration: 30 },
  { id: "a2", doctorId: "1", patientName: "Jane Smith", type: "Consultation", date: "2025-10-14", startTime: "10:00", duration: 60 },
  { id: "a3", doctorId: "1", patientName: "Robert Johnson", type: "Follow-up", date: "2025-10-14", startTime: "12:00", duration: 30 },
  { id: "a4", doctorId: "1", patientName: "Maria Garcia", type: "Procedure", date: "2025-10-15", startTime: "09:00", duration: 90 },
  { id: "a5", doctorId: "1", patientName: "David Lee", type: "Checkup", date: "2025-10-15", startTime: "13:00", duration: 30 },
  { id: "a6", doctorId: "1", patientName: "Susan White", type: "Consultation", date: "2025-10-16", startTime: "08:30", duration: 60 },
  { id: "a7", doctorId: "1", patientName: "Thomas Brown", type: "Follow-up", date: "2025-10-17", startTime: "11:00", duration: 30 },
  { id: "a8", doctorId: "1", patientName: "Lisa Anderson", type: "Checkup", date: "2025-10-18", startTime: "09:30", duration: 30 },
  
  // Dr. Raj Patel - Dermatology (ID: 2) - Week of Oct 14-20, 2025
  { id: "a9", doctorId: "2", patientName: "Michael Lee", type: "Follow-up", date: "2025-10-14", startTime: "10:00", duration: 30 },
  { id: "a10", doctorId: "2", patientName: "Emily Davis", type: "Consultation", date: "2025-10-14", startTime: "11:30", duration: 60 },
  { id: "a11", doctorId: "2", patientName: "Christopher Wilson", type: "Procedure", date: "2025-10-14", startTime: "14:00", duration: 90 },
  { id: "a12", doctorId: "2", patientName: "Sarah Martinez", type: "Checkup", date: "2025-10-15", startTime: "10:30", duration: 30 },
  { id: "a13", doctorId: "2", patientName: "James Taylor", type: "Consultation", date: "2025-10-15", startTime: "13:00", duration: 60 },
  { id: "a14", doctorId: "2", patientName: "Patricia Moore", type: "Follow-up", date: "2025-10-16", startTime: "11:00", duration: 30 },
  { id: "a15", doctorId: "2", patientName: "Daniel Jackson", type: "Checkup", date: "2025-10-17", startTime: "10:00", duration: 30 },
  { id: "a16", doctorId: "2", patientName: "Jennifer Harris", type: "Procedure", date: "2025-10-17", startTime: "15:00", duration: 90 },
  
  // Dr. Emily Wong - Neurology (ID: 3) - Week of Oct 14-20, 2025
  { id: "a17", doctorId: "3", patientName: "Matthew Clark", type: "Consultation", date: "2025-10-14", startTime: "09:00", duration: 60 },
  { id: "a18", doctorId: "3", patientName: "Amanda Lewis", type: "Checkup", date: "2025-10-14", startTime: "11:00", duration: 30 },
  { id: "a19", doctorId: "3", patientName: "Kevin Robinson", type: "Procedure", date: "2025-10-14", startTime: "14:00", duration: 120 },
  { id: "a20", doctorId: "3", patientName: "Michelle Walker", type: "Follow-up", date: "2025-10-15", startTime: "09:30", duration: 30 },
  { id: "a21", doctorId: "3", patientName: "Brian Young", type: "Consultation", date: "2025-10-15", startTime: "13:00", duration: 60 },
  { id: "a22", doctorId: "3", patientName: "Rebecca King", type: "Checkup", date: "2025-10-16", startTime: "09:00", duration: 30 },
  { id: "a23", doctorId: "3", patientName: "Jason Wright", type: "Procedure", date: "2025-10-16", startTime: "11:00", duration: 90 },
  { id: "a24", doctorId: "3", patientName: "Stephanie Hill", type: "Follow-up", date: "2025-10-17", startTime: "09:00", duration: 30 },
  { id: "a25", doctorId: "3", patientName: "Andrew Green", type: "Consultation", date: "2025-10-18", startTime: "10:00", duration: 60 },
  
  // Additional patients for variety
  { id: "a26", doctorId: "1", patientName: "Nicole Adams", type: "Checkup", date: "2025-10-16", startTime: "13:30", duration: 30 },
  { id: "a27", doctorId: "2", patientName: "Ryan Baker", type: "Follow-up", date: "2025-10-18", startTime: "11:00", duration: 30 },
  { id: "a28", doctorId: "3", patientName: "Lauren Mitchell", type: "Checkup", date: "2025-10-18", startTime: "14:00", duration: 30 },
  { id: "a29", doctorId: "1", patientName: "Mark Perez", type: "Consultation", date: "2025-10-17", startTime: "14:00", duration: 60 },
  { id: "a30", doctorId: "2", patientName: "Karen Roberts", type: "Procedure", date: "2025-10-16", startTime: "14:30", duration: 90 },
];
