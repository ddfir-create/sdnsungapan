export type StaffCategory = "pimpinan" | "guru" | "tendik";

export interface PrincipalInfo {
  name: string;
  nip: string;
  title: string;
  greetingTitle: string;
  greetingParagraphs: string[];
  photoUrl: string;
}

export interface SchoolProfile {
  name: string;
  shortName: string;
  npsn: string;
  nss: string;
  status: string;
  accreditation: string;
  skPendirian: string;
  tglPendirian: string;
  skAkreditasi: string;
  tglAkreditasi: string;
  curriculum: string;
  address: string;
  village: string;
  district: string;
  regency: string;
  province: string;
  postalCode: string;
  phone: string;
  email: string;
  website: string;
  operationalHours: string;
  motto: string;
  tagline: string;
  vision: string;
  missions: string[];
  history: string[];
  principal: PrincipalInfo;
  heroImage1: string;
  heroImage2: string;
  socialMedia: {
    instagram?: string;
    facebook?: string;
    youtube?: string;
    whatsapp?: string;
  };
}

export interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  imageUrl: string;
}

export interface SchoolStat {
  id: string;
  label: string;
  value: string;
  suffix?: string;
  description: string;
  icon: "users" | "graduation" | "book" | "award";
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: "Kegiatan" | "Prestasi" | "Edukasi" | "Pengumuman";
  publishedAt: string;
  author: string;
  imageUrl: string;
  featured?: boolean;
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  urgent?: boolean;
}

export interface AgendaEvent {
  id: string;
  title: string;
  date: string;
  dayNumber: string;
  monthShort: string;
  time: string;
  location: string;
  category: string;
  description: string;
}

export interface StaffMember {
  id: string;
  name: string;
  nip: string;
  position: string;
  subjectOrClass: string;
  education: string;
  category: StaffCategory;
  photoUrl: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  type: "foto" | "video";
  date: string;
  thumbnailUrl: string;
  videoUrl?: string;
  description: string;
}

export interface DownloadItem {
  id: string;
  title: string;
  category: "SPMB / PPDB" | "Akademik" | "Tata Tertib" | "Formulir";
  fileSize: string;
  fileFormat: string;
  updatedAt: string;
  fileUrl: string;
  description: string;
}

export interface QuickService {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: "clipboard" | "book" | "calendar" | "download" | "users" | "phone";
  badge?: string;
}

export interface ClassSummary {
  grade: string;
  rombel: number;
  male: number;
  female: number;
  total: number;
}

export interface AcademicDatabaseSummary {
  academicYear: string;
  totalStudents: number;
  totalTeachers: number;
  totalStaff: number;
  totalRombel: number;
  classes: ClassSummary[];
}

export interface ContactMessageItem {
  id: string;
  name: string;
  phone: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface PpdbRegistrationItem {
  id: string;
  registrationNumber: string;
  pathway: string;
  studentName: string;
  nik: string;
  birthPlace: string;
  birthDate: string;
  gender: string;
  religion: string;
  previousSchool: string;
  address: string;
  rtRw: string;
  village: string;
  district: string;
  fatherName: string;
  motherName: string;
  parentOccupation: string;
  parentPhone: string;
  status: string;
  notes: string;
  createdAt: string;
}

export interface LearningResourceItem {
  id: string;
  title: string;
  type: "video" | "buku";
  category: string;
  grade: string;
  subject: string;
  url: string;
  thumbnailUrl: string;
  description: string;
  createdAt: string;
}
