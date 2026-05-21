// Mock data for QurbanTrace Dashboard

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user" | "farmer";
  avatar?: string;
}

export interface QurbanAnimal {
  id: string;
  qrCode: string;
  type: "cow" | "goat" | "sheep";
  weight: number;
  farmerId: string;
  farmerName: string;
  location: string;
  healthStatus: "healthy" | "pending" | "checked";
  slaughterStatus: "registered" | "in-transit" | "arrived" | "slaughtered" | "distributed";
  registeredAt: string;
  price: number;
  image?: string;
  progress: number;
}

export interface Farmer {
  id: string;
  name: string;
  region: string;
  city: string;
  totalAnimals: number;
  verificationStatus: "verified" | "pending" | "rejected";
  contact: string;
  whatsapp: string;
  isActive: boolean;
  joinedAt: string;
  avatar?: string;
}

export interface TrackingEvent {
  id: string;
  animalId: string;
  status: string;
  timestamp: string;
  location: string;
  coordinates: { lat: number; lng: number };
  description: string;
  validator?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  isRead: boolean;
  timestamp: string;
}

export interface ValidationRecord {
  id: string;
  animalId: string;
  animalCode: string;
  type: "dental" | "veterinary" | "pmk" | "health" | "syariah";
  status: "approved" | "pending" | "rejected";
  validatorName: string;
  timestamp: string;
  notes?: string;
  certificateUrl?: string;
}

export interface SlaughterRecord {
  id: string;
  animalId: string;
  animalCode: string;
  slaughterhouseName: string;
  status: "waiting" | "in-progress" | "completed";
  assignedCommittee: string;
  scheduledTime: string;
  completedTime?: string;
  qrScanned: boolean;
  videoProofUrl?: string;
}

export interface DistributionRecord {
  id: string;
  animalId: string;
  region: string;
  recipientCount: number;
  deliveredCount: number;
  status: "pending" | "in-progress" | "completed";
  deliveryDate: string;
}

// Current user
export const currentUser: User = {
  id: "user-001",
  name: "Ahmad Ridwan",
  email: "ahmad.ridwan@email.com",
  role: "admin",
};

// Qurban Animals
export const qurbanAnimals: QurbanAnimal[] = [
  {
    id: "qrb-001",
    qrCode: "QRB-2026-001",
    type: "cow",
    weight: 450,
    farmerId: "farmer-001",
    farmerName: "Pak Hasan",
    location: "Boyolali, Central Java",
    healthStatus: "healthy",
    slaughterStatus: "slaughtered",
    registeredAt: "2026-05-01",
    price: 28500000,
    progress: 85,
  },
  {
    id: "qrb-002",
    qrCode: "QRB-2026-002",
    type: "goat",
    weight: 35,
    farmerId: "farmer-002",
    farmerName: "Bu Siti",
    location: "Purwokerto, Central Java",
    healthStatus: "healthy",
    slaughterStatus: "in-transit",
    registeredAt: "2026-05-05",
    price: 4500000,
    progress: 45,
  },
  {
    id: "qrb-003",
    qrCode: "QRB-2026-003",
    type: "cow",
    weight: 520,
    farmerId: "farmer-003",
    farmerName: "Pak Bambang",
    location: "Klaten, Central Java",
    healthStatus: "checked",
    slaughterStatus: "distributed",
    registeredAt: "2026-04-28",
    price: 32000000,
    progress: 100,
  },
  {
    id: "qrb-004",
    qrCode: "QRB-2026-004",
    type: "sheep",
    weight: 42,
    farmerId: "farmer-001",
    farmerName: "Pak Hasan",
    location: "Boyolali, Central Java",
    healthStatus: "pending",
    slaughterStatus: "registered",
    registeredAt: "2026-05-10",
    price: 5200000,
    progress: 15,
  },
  {
    id: "qrb-005",
    qrCode: "QRB-2026-005",
    type: "cow",
    weight: 480,
    farmerId: "farmer-004",
    farmerName: "Pak Joko",
    location: "Semarang, Central Java",
    healthStatus: "healthy",
    slaughterStatus: "arrived",
    registeredAt: "2026-05-08",
    price: 30000000,
    progress: 60,
  },
  {
    id: "qrb-006",
    qrCode: "QRB-2026-006",
    type: "goat",
    weight: 38,
    farmerId: "farmer-002",
    farmerName: "Bu Siti",
    location: "Purwokerto, Central Java",
    healthStatus: "healthy",
    slaughterStatus: "slaughtered",
    registeredAt: "2026-05-03",
    price: 4800000,
    progress: 80,
  },
];

// Farmers
export const farmers: Farmer[] = [
  {
    id: "farmer-001",
    name: "Pak Hasan",
    region: "Central Java",
    city: "Boyolali",
    totalAnimals: 24,
    verificationStatus: "verified",
    contact: "+62 812-3456-7890",
    whatsapp: "6281234567890",
    isActive: true,
    joinedAt: "2024-01-15",
  },
  {
    id: "farmer-002",
    name: "Bu Siti",
    region: "Central Java",
    city: "Purwokerto",
    totalAnimals: 18,
    verificationStatus: "verified",
    contact: "+62 813-9876-5432",
    whatsapp: "6281398765432",
    isActive: true,
    joinedAt: "2024-03-20",
  },
  {
    id: "farmer-003",
    name: "Pak Bambang",
    region: "Central Java",
    city: "Klaten",
    totalAnimals: 31,
    verificationStatus: "verified",
    contact: "+62 857-1234-5678",
    whatsapp: "6285712345678",
    isActive: true,
    joinedAt: "2023-11-08",
  },
  {
    id: "farmer-004",
    name: "Pak Joko",
    region: "Central Java",
    city: "Semarang",
    totalAnimals: 15,
    verificationStatus: "pending",
    contact: "+62 878-5555-1234",
    whatsapp: "6287855551234",
    isActive: true,
    joinedAt: "2025-02-14",
  },
  {
    id: "farmer-005",
    name: "Bu Ratna",
    region: "East Java",
    city: "Surabaya",
    totalAnimals: 22,
    verificationStatus: "verified",
    contact: "+62 819-7777-8888",
    whatsapp: "6281977778888",
    isActive: false,
    joinedAt: "2024-06-30",
  },
];

// Tracking Events
export const trackingEvents: TrackingEvent[] = [
  {
    id: "track-001",
    animalId: "qrb-001",
    status: "Registered",
    timestamp: "2026-05-01T08:00:00",
    location: "Boyolali Farm",
    coordinates: { lat: -7.5361, lng: 110.5968 },
    description: "Animal registered and QR code generated",
    validator: "System",
  },
  {
    id: "track-002",
    animalId: "qrb-001",
    status: "Farm Validation",
    timestamp: "2026-05-02T10:30:00",
    location: "Boyolali Farm",
    coordinates: { lat: -7.5361, lng: 110.5968 },
    description: "Farm inspection completed",
    validator: "Dr. Andi",
  },
  {
    id: "track-003",
    animalId: "qrb-001",
    status: "Health Checked",
    timestamp: "2026-05-03T14:15:00",
    location: "Veterinary Clinic Boyolali",
    coordinates: { lat: -7.5291, lng: 110.5918 },
    description: "Veterinary health check passed",
    validator: "Dr. Budi",
  },
  {
    id: "track-004",
    animalId: "qrb-001",
    status: "Delivery Process",
    timestamp: "2026-05-15T06:00:00",
    location: "In Transit",
    coordinates: { lat: -7.4500, lng: 110.4200 },
    description: "Animal picked up for delivery",
    validator: "Driver Ahmad",
  },
  {
    id: "track-005",
    animalId: "qrb-001",
    status: "Arrived at Slaughterhouse",
    timestamp: "2026-05-15T09:30:00",
    location: "Masjid Al-Hikmah Slaughterhouse",
    coordinates: { lat: -7.2575, lng: 112.7521 },
    description: "Animal arrived safely",
    validator: "Panitia Qurban",
  },
  {
    id: "track-006",
    animalId: "qrb-001",
    status: "Slaughtered",
    timestamp: "2026-05-16T07:00:00",
    location: "Masjid Al-Hikmah Slaughterhouse",
    coordinates: { lat: -7.2575, lng: 112.7521 },
    description: "Slaughter completed according to syariah",
    validator: "Ustadz Mahmud",
  },
];

// Notifications
export const notifications: Notification[] = [
  {
    id: "notif-001",
    title: "Slaughter Completed",
    message: "Cow #QRB-2026-001 has been slaughtered successfully at Masjid Al-Hikmah",
    type: "success",
    isRead: false,
    timestamp: "2026-05-16T07:05:00",
  },
  {
    id: "notif-002",
    title: "Health Validation Approved",
    message: "Goat #QRB-2026-002 passed veterinary health check",
    type: "success",
    isRead: false,
    timestamp: "2026-05-15T14:30:00",
  },
  {
    id: "notif-003",
    title: "Animal in Transit",
    message: "Cow #QRB-2026-005 is now being transported to slaughterhouse",
    type: "info",
    isRead: true,
    timestamp: "2026-05-15T06:00:00",
  },
  {
    id: "notif-004",
    title: "Distribution Completed",
    message: "Meat distribution for Cow #QRB-2026-003 has been completed to 150 recipients",
    type: "success",
    isRead: true,
    timestamp: "2026-05-14T16:00:00",
  },
  {
    id: "notif-005",
    title: "Pending Validation",
    message: "Sheep #QRB-2026-004 requires health validation",
    type: "warning",
    isRead: false,
    timestamp: "2026-05-13T09:00:00",
  },
];

// Validation Records
export const validationRecords: ValidationRecord[] = [
  {
    id: "val-001",
    animalId: "qrb-001",
    animalCode: "QRB-2026-001",
    type: "dental",
    status: "approved",
    validatorName: "Dr. Andi Veteriner",
    timestamp: "2026-05-02T10:00:00",
    notes: "Dental age verification: 2.5 years old",
  },
  {
    id: "val-002",
    animalId: "qrb-001",
    animalCode: "QRB-2026-001",
    type: "veterinary",
    status: "approved",
    validatorName: "Dr. Budi DVM",
    timestamp: "2026-05-03T14:00:00",
    notes: "General health excellent",
  },
  {
    id: "val-003",
    animalId: "qrb-001",
    animalCode: "QRB-2026-001",
    type: "pmk",
    status: "approved",
    validatorName: "Dinas Peternakan",
    timestamp: "2026-05-03T15:00:00",
    notes: "PMK-free certified",
  },
  {
    id: "val-004",
    animalId: "qrb-002",
    animalCode: "QRB-2026-002",
    type: "health",
    status: "approved",
    validatorName: "Dr. Rina",
    timestamp: "2026-05-06T11:00:00",
    notes: "Health inspection passed",
  },
  {
    id: "val-005",
    animalId: "qrb-004",
    animalCode: "QRB-2026-004",
    type: "veterinary",
    status: "pending",
    validatorName: "Awaiting Assignment",
    timestamp: "2026-05-11T08:00:00",
    notes: "Scheduled for inspection",
  },
];

// Slaughter Records
export const slaughterRecords: SlaughterRecord[] = [
  {
    id: "slt-001",
    animalId: "qrb-001",
    animalCode: "QRB-2026-001",
    slaughterhouseName: "Masjid Al-Hikmah",
    status: "completed",
    assignedCommittee: "Panitia Qurban Al-Hikmah",
    scheduledTime: "2026-05-16T07:00:00",
    completedTime: "2026-05-16T07:30:00",
    qrScanned: true,
  },
  {
    id: "slt-002",
    animalId: "qrb-003",
    animalCode: "QRB-2026-003",
    slaughterhouseName: "Masjid Agung Klaten",
    status: "completed",
    assignedCommittee: "Panitia Qurban Agung",
    scheduledTime: "2026-05-16T06:30:00",
    completedTime: "2026-05-16T07:00:00",
    qrScanned: true,
  },
  {
    id: "slt-003",
    animalId: "qrb-005",
    animalCode: "QRB-2026-005",
    slaughterhouseName: "Masjid Baiturrahman",
    status: "waiting",
    assignedCommittee: "Panitia Qurban Baiturrahman",
    scheduledTime: "2026-05-17T07:00:00",
    qrScanned: false,
  },
  {
    id: "slt-004",
    animalId: "qrb-006",
    animalCode: "QRB-2026-006",
    slaughterhouseName: "Masjid An-Nur",
    status: "in-progress",
    assignedCommittee: "Panitia Qurban An-Nur",
    scheduledTime: "2026-05-16T08:00:00",
    qrScanned: true,
  },
];

// Distribution Records
export const distributionRecords: DistributionRecord[] = [
  {
    id: "dist-001",
    animalId: "qrb-003",
    region: "Klaten City",
    recipientCount: 150,
    deliveredCount: 150,
    status: "completed",
    deliveryDate: "2026-05-16",
  },
  {
    id: "dist-002",
    animalId: "qrb-001",
    region: "Surabaya East",
    recipientCount: 200,
    deliveredCount: 75,
    status: "in-progress",
    deliveryDate: "2026-05-17",
  },
  {
    id: "dist-003",
    animalId: "qrb-006",
    region: "Purwokerto South",
    recipientCount: 80,
    deliveredCount: 0,
    status: "pending",
    deliveryDate: "2026-05-18",
  },
];

// Dashboard Stats
export const dashboardStats = {
  totalActiveQurban: 156,
  animalsInDelivery: 23,
  completedSlaughter: 89,
  distributionProgress: 72,
  totalFarmers: 45,
  totalRecipients: 12450,
  qrScansToday: 342,
  satisfactionRate: 98,
};

// Chart Data
export const qrScanChartData = [
  { day: "Mon", scans: 245 },
  { day: "Tue", scans: 312 },
  { day: "Wed", scans: 289 },
  { day: "Thu", scans: 356 },
  { day: "Fri", scans: 421 },
  { day: "Sat", scans: 398 },
  { day: "Sun", scans: 342 },
];

export const animalTypeDistribution = [
  { type: "Cow", count: 89, fill: "var(--chart-1)" },
  { type: "Goat", count: 52, fill: "var(--chart-2)" },
  { type: "Sheep", count: 15, fill: "var(--chart-3)" },
];

export const regionalStats = [
  { region: "Central Java", count: 78 },
  { region: "East Java", count: 45 },
  { region: "West Java", count: 23 },
  { region: "Jakarta", count: 10 },
];
