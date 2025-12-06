import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import PageHeader from "@/components/ui/page-header";
import { useData } from "@/lib/data-context";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";

export default function Gallery() {
  const { gallery } = useData();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Galeri Kegiatan" 
        description="Dokumentasi momen-momen berharga dari berbagai kegiatan dan acara KEMBI."
      />

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {gallery.map((item) => (
            <Dialog key={item.id}>
              <DialogTrigger asChild>
                <div 
                  className="group relative aspect-square overflow-hidden rounded-xl bg-gray-100 cursor-zoom-in shadow-sm hover:shadow-xl transition-all"
                  onClick={() => setSelectedImage(item.image)}
                >
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <p className="text-white font-medium text-sm truncate w-full">{item.title}</p>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl bg-transparent border-none shadow-none p-0 flex items-center justify-center">
                <div className="relative w-full max-h-[85vh] rounded-lg overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-contain max-h-[85vh]" 
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-black/50 p-4 backdrop-blur-sm">
                    <p className="text-white text-center font-medium text-lg">{item.title}</p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>

        {gallery.length === 0 && (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-200">
            <p className="text-gray-500">Belum ada foto di galeri.</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
