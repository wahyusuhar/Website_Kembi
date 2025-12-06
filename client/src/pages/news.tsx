import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import PageHeader from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowRight } from "lucide-react";
import { useData } from "@/lib/data-context";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function News() {
  const { news } = useData();
  const [categoryFilter, setCategoryFilter] = useState("All");

  const categories = ["All", ...Array.from(new Set(news.map(item => item.category)))];

  const filteredNews = categoryFilter === "All" 
    ? news 
    : news.filter(item => item.category === categoryFilter);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Berita & Artikel" 
        description="Informasi terbaru seputar kegiatan KEMBI, prestasi anggota, dan artikel inspiratif."
      />

      <div className="container mx-auto px-4 md:px-6 py-16">
        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setCategoryFilter(category)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-medium transition-all",
                categoryFilter === category
                  ? "bg-primary text-white shadow-md"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNews.map((item) => (
            <Card key={item.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 group border-none shadow-md bg-white flex flex-col h-full">
              <div className="h-56 overflow-hidden relative shrink-0">
                <div className="absolute top-4 left-4 z-10">
                  <Badge className="bg-primary/90 text-white border-none shadow-sm hover:bg-primary">
                    {item.category}
                  </Badge>
                </div>
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
              </div>
              
              <CardContent className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {item.author}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-gray-600 text-sm line-clamp-3 mb-6 flex-1">
                  {item.summary}
                </p>
                
                <Button variant="link" className="p-0 h-auto text-primary font-semibold self-start group/btn">
                  Baca Selengkapnya 
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredNews.length === 0 && (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-200">
            <p className="text-gray-500">Belum ada berita untuk kategori ini.</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
