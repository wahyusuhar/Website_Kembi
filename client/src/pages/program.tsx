import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import PageHeader from "@/components/ui/page-header";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";
import { useData } from "@/lib/data-context";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Program() {
  const { programs } = useData(); // USE CONTEXT
  const [filter, setFilter] = useState<"All" | "Upcoming" | "Ongoing" | "Completed">("All");

  const filteredPrograms = filter === "All" 
    ? programs 
    : programs.filter(p => p.status === filter);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Program Kerja" 
        description="Berbagai kegiatan dan inisiatif KEMBI untuk memberdayakan mahasiswa dan masyarakat."
      />

      <div className="container mx-auto px-4 md:px-6 py-16">
        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {["All", "Upcoming", "Ongoing", "Completed"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status as any)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all",
                filter === status
                  ? "bg-primary text-white shadow-md"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              )}
            >
              {status === "All" ? "Semua Program" : status}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrograms.map((proker) => (
            <Card key={proker.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 group border-none shadow-md bg-white">
              <div className="h-56 overflow-hidden relative">
                <div className="absolute top-4 right-4 z-10">
                  <Badge className={cn(
                    "px-3 py-1 text-xs font-bold uppercase tracking-wide border-none",
                    proker.status === "Upcoming" && "bg-blue-500",
                    proker.status === "Ongoing" && "bg-green-500",
                    proker.status === "Completed" && "bg-gray-500"
                  )}>
                    {proker.status}
                  </Badge>
                </div>
                <img 
                  src={proker.image} 
                  alt={proker.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span className="font-medium">
                    {new Date(proker.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-primary transition-colors">
                  {proker.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed">
                  {proker.description}
                </p>
              </CardContent>
              
              <CardFooter className="p-6 pt-0">
                <Button variant="ghost" className="w-full justify-between hover:bg-blue-50 text-primary hover:text-primary group/btn">
                  Lihat Detail
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {filteredPrograms.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">Tidak ada program kerja dengan status ini.</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
