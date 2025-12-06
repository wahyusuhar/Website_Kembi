import { z } from "zod";

// Types
export type ProgramKerja = {
  id: number;
  title: string;
  description: string;
  date: string;
  status: "Upcoming" | "Ongoing" | "Completed";
  image: string;
};

export type NewsItem = {
  id: number;
  title: string;
  summary: string;
  content: string;
  date: string;
  author: string;
  image: string;
  category: string;
};

export type Officer = {
  id: number;
  name: string;
  position: string;
  department?: string;
  image: string;
  email?: string;
};

// Mock Data
export const mockProgramKerja: ProgramKerja[] = [
  {
    id: 1,
    title: "KEMBI Mengabdi 2025",
    description: "Program pengabdian masyarakat di desa binaan Muaro Jambi.",
    date: "2025-06-15",
    status: "Upcoming",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&q=80",
  },
  {
    id: 2,
    title: "Seminar Nasional Kepemimpinan",
    description: "Membangun jiwa kepemimpinan mahasiswa Jambi di era digital.",
    date: "2025-03-10",
    status: "Ongoing",
    image: "https://images.unsplash.com/photo-1475721027767-96625897c027?w=800&q=80",
  },
  {
    id: 3,
    title: "Malam Keakraban Anggota Baru",
    description: "Penyambutan dan orientasi anggota baru KEMBI angkatan 2024.",
    date: "2024-12-20",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=80",
  }
];

export const mockNews: NewsItem[] = [
  {
    id: 1,
    title: "Pelantikan Pengurus KEMBI Periode 2025-2026",
    summary: "Kepengurusan baru KEMBI resmi dilantik dengan semangat pembaharuan.",
    content: "Lorem ipsum dolor sit amet...",
    date: "2025-01-15",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80",
    category: "Organisasi"
  },
  {
    id: 2,
    title: "Prestasi Mahasiswa Jambi di Kancah Nasional",
    summary: "Delegasi KEMBI berhasil meraih juara 1 dalam lomba debat nasional.",
    content: "Lorem ipsum dolor sit amet...",
    date: "2025-02-01",
    author: "Humas",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80",
    category: "Prestasi"
  }
];

export const mockOfficers: Officer[] = [
  { id: 1, name: "Ahmad Fauzan", position: "Ketua Umum", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80" },
  { id: 2, name: "Siti Aminah", position: "Wakil Ketua", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80" },
  { id: 3, name: "Rudi Hartono", position: "Sekretaris Jenderal", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80" },
  { id: 4, name: "Dewi Sartika", position: "Bendahara Umum", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&q=80" },
];

export const mockAdvisors: Officer[] = [
  { id: 1, name: "Dr. Ir. H. Burhanuddin, M.Sc", position: "Pembina Utama", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80" },
  { id: 2, name: "Prof. Dr. Hj. Maimunah, M.Pd", position: "Pembina Akademik", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80" },
];
