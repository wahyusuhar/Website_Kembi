import { createContext, useContext, useState, ReactNode } from "react";
import { 
  mockProgramKerja, 
  mockNews, 
  mockOfficers, 
  mockAdvisors,
  ProgramKerja,
  NewsItem,
  Officer
} from "./mock-data";

// Define Gallery Type
export type GalleryItem = {
  id: number;
  title: string;
  image: string;
};

const initialGallery: GalleryItem[] = [
  { id: 1, title: "Pelantikan 2025", image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=80" },
  { id: 2, title: "Baksos Desa", image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&q=80" },
  { id: 3, title: "Seminar Nasional", image: "https://images.unsplash.com/photo-1475721027767-96625897c027?w=800&q=80" },
  { id: 4, title: "Rapat Kerja", image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80" },
];

interface DataContextType {
  programs: ProgramKerja[];
  setPrograms: (programs: ProgramKerja[]) => void;
  news: NewsItem[];
  setNews: (news: NewsItem[]) => void;
  officers: Officer[];
  setOfficers: (officers: Officer[]) => void;
  advisors: Officer[];
  setAdvisors: (advisors: Officer[]) => void;
  gallery: GalleryItem[];
  setGallery: (gallery: GalleryItem[]) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [programs, setPrograms] = useState<ProgramKerja[]>(mockProgramKerja);
  const [news, setNews] = useState<NewsItem[]>(mockNews);
  const [officers, setOfficers] = useState<Officer[]>(mockOfficers);
  const [advisors, setAdvisors] = useState<Officer[]>(mockAdvisors);
  const [gallery, setGallery] = useState<GalleryItem[]>(initialGallery);

  return (
    <DataContext.Provider value={{
      programs, setPrograms,
      news, setNews,
      officers, setOfficers,
      advisors, setAdvisors,
      gallery, setGallery
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
}
