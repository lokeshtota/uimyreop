export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  lastVisit: string;
  condition: string;
  bloodGroup?: string;
  address?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  phone: string;
  email: string;
  available: boolean;
  experience?: number;
  consultationFee?: number;
}

export interface Appointment {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  status: "Scheduled" | "Completed" | "Cancelled";
  type: string;
}

export interface FollowUp {
  id: string;
  patientName: string;
  doctorName: string;
  originalDate: string;
  followUpDate: string;
  notes: string;
  status: "Pending" | "Completed" | "Overdue";
}

export interface Treatment {
  id: string;
  patientName: string;
  doctorName: string;
  treatmentType: string;
  startDate: string;
  endDate?: string;
  cost: number;
  status: "In Progress" | "Completed" | "Planned";
  notes: string;
}

export interface Invoice {
  id: string;
  patientName: string;
  treatmentType: string;
  date: string;
  amount: number;
  discount: number;
  total: number;
  status: "Paid" | "Unpaid" | "Partial";
  paymentMethod?: string;
}

export interface Prescription {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  medicines: { name: string; dosage: string; duration: string }[];
  notes: string;
}

export const patients: Patient[] = [
  { id: "P001", name: "Rahul Sharma", age: 32, gender: "Male", phone: "9876543210", email: "rahul@email.com", lastVisit: "2026-04-08", condition: "Root Canal", bloodGroup: "O+", address: "Mumbai" },
  { id: "P002", name: "Priya Patel", age: 28, gender: "Female", phone: "9876543211", email: "priya@email.com", lastVisit: "2026-04-06", condition: "Teeth Cleaning", bloodGroup: "A+", address: "Delhi" },
  { id: "P003", name: "Amit Kumar", age: 45, gender: "Male", phone: "9876543212", email: "amit@email.com", lastVisit: "2026-04-05", condition: "Dental Implant", bloodGroup: "B+", address: "Bangalore" },
  { id: "P004", name: "Sneha Reddy", age: 35, gender: "Female", phone: "9876543213", email: "sneha@email.com", lastVisit: "2026-04-03", condition: "Braces Adjustment", bloodGroup: "AB+", address: "Hyderabad" },
  { id: "P005", name: "Vikram Singh", age: 50, gender: "Male", phone: "9876543214", email: "vikram@email.com", lastVisit: "2026-04-01", condition: "Tooth Extraction", bloodGroup: "O-", address: "Chennai" },
  { id: "P006", name: "Neha Gupta", age: 26, gender: "Female", phone: "9876543215", email: "neha@email.com", lastVisit: "2026-04-09", condition: "Cavity Filling", bloodGroup: "A-", address: "Pune" },
  { id: "P007", name: "Arjun Mehta", age: 38, gender: "Male", phone: "9876543216", email: "arjun@email.com", lastVisit: "2026-04-07", condition: "Wisdom Tooth", bloodGroup: "B-", address: "Kolkata" },
  { id: "P008", name: "Kavita Rao", age: 42, gender: "Female", phone: "9876543217", email: "kavita@email.com", lastVisit: "2026-04-04", condition: "Gum Treatment", bloodGroup: "AB-", address: "Jaipur" },
];

export const doctors: Doctor[] = [
  { id: "D001", name: "Dr. Anita Desai", specialization: "Orthodontist", phone: "9988776601", email: "anita@clinic.com", available: true, experience: 12, consultationFee: 800 },
  { id: "D002", name: "Dr. Rajesh Gupta", specialization: "Endodontist", phone: "9988776602", email: "rajesh@clinic.com", available: true, experience: 15, consultationFee: 1000 },
  { id: "D003", name: "Dr. Meera Joshi", specialization: "Periodontist", phone: "9988776603", email: "meera@clinic.com", available: false, experience: 8, consultationFee: 700 },
  { id: "D004", name: "Dr. Suresh Nair", specialization: "Oral Surgeon", phone: "9988776604", email: "suresh@clinic.com", available: true, experience: 20, consultationFee: 1200 },
  { id: "D005", name: "Dr. Pooja Verma", specialization: "Pediatric Dentist", phone: "9988776605", email: "pooja@clinic.com", available: true, experience: 6, consultationFee: 600 },
];

export const appointments: Appointment[] = [
  { id: "A001", patientName: "Rahul Sharma", doctorName: "Dr. Rajesh Gupta", date: "2026-04-08", time: "10:30 AM", status: "Scheduled", type: "Root Canal" },
  { id: "A002", patientName: "Priya Patel", doctorName: "Dr. Anita Desai", date: "2026-04-09", time: "11:00 AM", status: "Scheduled", type: "Cleaning" },
  { id: "A003", patientName: "Amit Kumar", doctorName: "Dr. Suresh Nair", date: "2026-04-10", time: "02:00 PM", status: "Scheduled", type: "Implant Consultation" },
  { id: "A004", patientName: "Sneha Reddy", doctorName: "Dr. Anita Desai", date: "2026-04-07", time: "09:30 AM", status: "Completed", type: "Braces Check" },
  { id: "A005", patientName: "Vikram Singh", doctorName: "Dr. Meera Joshi", date: "2026-04-06", time: "03:00 PM", status: "Cancelled", type: "Extraction" },
  { id: "A006", patientName: "Neha Gupta", doctorName: "Dr. Pooja Verma", date: "2026-04-09", time: "04:00 PM", status: "Scheduled", type: "Cavity Filling" },
  { id: "A007", patientName: "Arjun Mehta", doctorName: "Dr. Suresh Nair", date: "2026-04-10", time: "10:00 AM", status: "Scheduled", type: "Wisdom Tooth Extraction" },
  { id: "A008", patientName: "Kavita Rao", doctorName: "Dr. Meera Joshi", date: "2026-04-05", time: "11:30 AM", status: "Completed", type: "Gum Treatment" },
];

export const followUps: FollowUp[] = [
  { id: "F001", patientName: "Rahul Sharma", doctorName: "Dr. Rajesh Gupta", originalDate: "2026-04-08", followUpDate: "2026-04-15", notes: "Check root canal healing", status: "Pending" },
  { id: "F002", patientName: "Sneha Reddy", doctorName: "Dr. Anita Desai", originalDate: "2026-04-07", followUpDate: "2026-05-07", notes: "Monthly braces adjustment", status: "Pending" },
  { id: "F003", patientName: "Amit Kumar", doctorName: "Dr. Suresh Nair", originalDate: "2026-04-05", followUpDate: "2026-04-12", notes: "Post-implant review", status: "Overdue" },
  { id: "F004", patientName: "Kavita Rao", doctorName: "Dr. Meera Joshi", originalDate: "2026-04-05", followUpDate: "2026-04-19", notes: "Gum healing check", status: "Pending" },
  { id: "F005", patientName: "Neha Gupta", doctorName: "Dr. Pooja Verma", originalDate: "2026-04-09", followUpDate: "2026-04-16", notes: "Filling sensitivity check", status: "Pending" },
];

export const treatments: Treatment[] = [
  { id: "T001", patientName: "Rahul Sharma", doctorName: "Dr. Rajesh Gupta", treatmentType: "Root Canal Treatment", startDate: "2026-04-08", cost: 8000, status: "In Progress", notes: "3 sessions planned" },
  { id: "T002", patientName: "Sneha Reddy", doctorName: "Dr. Anita Desai", treatmentType: "Orthodontic Braces", startDate: "2026-01-15", endDate: "2027-01-15", cost: 45000, status: "In Progress", notes: "Monthly adjustment required" },
  { id: "T003", patientName: "Amit Kumar", doctorName: "Dr. Suresh Nair", treatmentType: "Dental Implant", startDate: "2026-04-05", cost: 35000, status: "In Progress", notes: "Stage 1 completed - osseointegration phase" },
  { id: "T004", patientName: "Priya Patel", doctorName: "Dr. Anita Desai", treatmentType: "Professional Cleaning", startDate: "2026-04-06", endDate: "2026-04-06", cost: 2000, status: "Completed", notes: "Routine scaling done" },
  { id: "T005", patientName: "Vikram Singh", doctorName: "Dr. Suresh Nair", treatmentType: "Tooth Extraction", startDate: "2026-04-01", endDate: "2026-04-01", cost: 3000, status: "Completed", notes: "Simple extraction, healing well" },
  { id: "T006", patientName: "Neha Gupta", doctorName: "Dr. Pooja Verma", treatmentType: "Composite Filling", startDate: "2026-04-09", endDate: "2026-04-09", cost: 2500, status: "Completed", notes: "Single surface filling" },
  { id: "T007", patientName: "Arjun Mehta", doctorName: "Dr. Suresh Nair", treatmentType: "Wisdom Tooth Surgery", startDate: "2026-04-10", cost: 12000, status: "Planned", notes: "Impacted lower third molar" },
  { id: "T008", patientName: "Kavita Rao", doctorName: "Dr. Meera Joshi", treatmentType: "Periodontal Treatment", startDate: "2026-04-04", cost: 6000, status: "In Progress", notes: "Deep cleaning + medication" },
];

export const invoices: Invoice[] = [
  { id: "INV001", patientName: "Rahul Sharma", treatmentType: "Root Canal Treatment", date: "2026-04-08", amount: 8000, discount: 500, total: 7500, status: "Partial", paymentMethod: "UPI" },
  { id: "INV002", patientName: "Priya Patel", treatmentType: "Professional Cleaning", date: "2026-04-06", amount: 2000, discount: 0, total: 2000, status: "Paid", paymentMethod: "Cash" },
  { id: "INV003", patientName: "Amit Kumar", treatmentType: "Dental Implant", date: "2026-04-05", amount: 35000, discount: 2000, total: 33000, status: "Partial", paymentMethod: "Card" },
  { id: "INV004", patientName: "Sneha Reddy", treatmentType: "Orthodontic Braces", date: "2026-01-15", amount: 45000, discount: 3000, total: 42000, status: "Partial", paymentMethod: "EMI" },
  { id: "INV005", patientName: "Vikram Singh", treatmentType: "Tooth Extraction", date: "2026-04-01", amount: 3000, discount: 0, total: 3000, status: "Paid", paymentMethod: "Cash" },
  { id: "INV006", patientName: "Neha Gupta", treatmentType: "Composite Filling", date: "2026-04-09", amount: 2500, discount: 200, total: 2300, status: "Paid", paymentMethod: "UPI" },
  { id: "INV007", patientName: "Arjun Mehta", treatmentType: "Wisdom Tooth Surgery", date: "2026-04-10", amount: 12000, discount: 1000, total: 11000, status: "Unpaid" },
  { id: "INV008", patientName: "Kavita Rao", treatmentType: "Periodontal Treatment", date: "2026-04-04", amount: 6000, discount: 500, total: 5500, status: "Unpaid" },
];

export const prescriptions: Prescription[] = [
  {
    id: "RX001", patientName: "Rahul Sharma", doctorName: "Dr. Rajesh Gupta", date: "2026-04-08",
    medicines: [
      { name: "Amoxicillin 500mg", dosage: "1 tab 3 times/day", duration: "5 days" },
      { name: "Ibuprofen 400mg", dosage: "1 tab after meals", duration: "3 days" },
      { name: "Chlorhexidine Mouthwash", dosage: "Rinse twice daily", duration: "7 days" },
    ],
    notes: "Avoid hot food for 24 hours post procedure"
  },
  {
    id: "RX002", patientName: "Sneha Reddy", doctorName: "Dr. Anita Desai", date: "2026-04-07",
    medicines: [
      { name: "Orthodontic Wax", dosage: "Apply as needed", duration: "As required" },
      { name: "Sensodyne Toothpaste", dosage: "Use twice daily", duration: "Ongoing" },
    ],
    notes: "Use wax on brackets causing irritation"
  },
  {
    id: "RX003", patientName: "Vikram Singh", doctorName: "Dr. Suresh Nair", date: "2026-04-01",
    medicines: [
      { name: "Amoxicillin 500mg", dosage: "1 tab 3 times/day", duration: "5 days" },
      { name: "Paracetamol 650mg", dosage: "1 tab every 6 hours if pain", duration: "3 days" },
      { name: "Metronidazole 400mg", dosage: "1 tab 3 times/day", duration: "5 days" },
    ],
    notes: "Do not spit or use straw for 24 hours. Soft diet for 3 days."
  },
  {
    id: "RX004", patientName: "Kavita Rao", doctorName: "Dr. Meera Joshi", date: "2026-04-04",
    medicines: [
      { name: "Doxycycline 100mg", dosage: "1 tab twice daily", duration: "14 days" },
      { name: "Chlorhexidine Mouthwash", dosage: "Rinse twice daily", duration: "14 days" },
    ],
    notes: "Follow up in 2 weeks for reassessment"
  },
  {
    id: "RX005", patientName: "Neha Gupta", doctorName: "Dr. Pooja Verma", date: "2026-04-09",
    medicines: [
      { name: "Ibuprofen 200mg", dosage: "1 tab if pain", duration: "2 days" },
    ],
    notes: "Sensitivity may persist for 48 hours, normal post filling"
  },
];
