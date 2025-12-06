import AdminLayout from "@/components/layout/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";

// Mock Gallery Data
const initialGallery = [
  { id: 1, title: "Pelantikan 2025", image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=80" },
  { id: 2, title: "Baksos Desa", image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&q=80" },
  { id: 3, title: "Seminar Nasional", image: "https://images.unsplash.com/photo-1475721027767-96625897c027?w=800&q=80" },
  { id: 4, title: "Rapat Kerja", image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80" },
];

export default function AdminGaleri() {
  const [gallery, setGallery] = useState(initialGallery);
  const { toast } = useToast();
  const [formData, setFormData] = useState({ title: "", image: "" });
  const [isAddOpen, setIsAddOpen] = useState(false);

  const handleDelete = (id: number) => {
    setGallery(gallery.filter(item => item.id !== id));
    toast({
      title: "Foto Dihapus",
      description: "Foto berhasil dihapus dari galeri.",
    });
  };

  const handleAdd = () => {
    const newItem = {
      id: gallery.length + 1,
      title: formData.title,
      image: formData.image || "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&q=80"
    };
    setGallery([...gallery, newItem]);
    setFormData({ title: "", image: "" });
    setIsAddOpen(false);
    toast({ title: "Berhasil", description: "Foto berhasil diupload." });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Kelola Galeri</h1>
            <p className="text-gray-500 text-sm">Dokumentasi kegiatan KEMBI.</p>
          </div>
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90">
                <Plus className="w-4 h-4 mr-2" />
                Upload Foto
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Upload Foto Baru</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="title">Judul / Keterangan</Label>
                  <Input 
                    id="title" 
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    placeholder="Contoh: Kegiatan Baksos" 
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="image">File Foto (URL)</Label>
                  <Input 
                    id="image" 
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                    placeholder="https://..." 
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={handleAdd}>Upload</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {gallery.map((item) => (
            <Card key={item.id} className="overflow-hidden group relative">
              <div className="aspect-square overflow-hidden bg-gray-100 relative">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Button variant="destructive" size="icon" onClick={() => handleDelete(item.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-3">
                <p className="font-medium text-sm text-center truncate">{item.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
