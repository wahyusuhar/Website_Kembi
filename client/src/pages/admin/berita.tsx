import AdminLayout from "@/components/layout/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Search, Pencil, Trash2, MoreHorizontal } from "lucide-react";
import { useState } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { useData } from "@/lib/data-context";

export default function AdminBerita() {
  const { news, setNews } = useData(); // USE CONTEXT
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingNews, setEditingNews] = useState<any>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    title: "",
    category: "Organisasi",
    author: "",
    summary: "",
    content: "",
    image: ""
  });

  const handleDelete = (id: number, title: string) => {
    setNews(news.filter(n => n.id !== id));
    toast({
      title: "Berita Dihapus",
      description: `${title} telah dihapus dari daftar berita.`,
    });
  };

  const handleAdd = () => {
    const newItem = {
      id: news.length > 0 ? Math.max(...news.map(n => n.id)) + 1 : 1, // Safe ID generation
      ...formData,
      date: new Date().toISOString().split('T')[0],
      image: formData.image || "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80"
    };
    setNews([newItem, ...news]); // Add to beginning
    setFormData({ title: "", category: "Organisasi", author: "", summary: "", content: "", image: "" });
    setIsAddOpen(false);
    toast({ title: "Berhasil", description: "Berita berhasil dipublikasikan." });
  };

  const handleEditClick = (item: any) => {
    setEditingNews(item);
    setFormData({
      title: item.title,
      category: item.category,
      author: item.author,
      summary: item.summary,
      content: item.content,
      image: item.image
    });
    setIsEditOpen(true);
  };

  const handleUpdate = () => {
    setNews(news.map(n => n.id === editingNews.id ? { ...n, ...formData } : n));
    setIsEditOpen(false);
    setEditingNews(null);
    setFormData({ title: "", category: "Organisasi", author: "", summary: "", content: "", image: "" });
    toast({ title: "Berhasil", description: "Berita berhasil diperbarui." });
  };

  const filteredNews = news.filter(n => 
    n.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Kelola Berita</h1>
            <p className="text-gray-500 text-sm">Publikasi artikel dan informasi terbaru.</p>
          </div>
          
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90">
                <Plus className="w-4 h-4 mr-2" />
                Tulis Berita
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Tulis Berita Baru</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="title">Judul Berita</Label>
                  <Input 
                    id="title" 
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    placeholder="Contoh: Pelantikan Pengurus Baru" 
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="category">Kategori</Label>
                    <Select 
                      value={formData.category} 
                      onValueChange={(value) => setFormData({...formData, category: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih Kategori" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Organisasi">Organisasi</SelectItem>
                        <SelectItem value="Prestasi">Prestasi</SelectItem>
                        <SelectItem value="Kegiatan">Kegiatan</SelectItem>
                        <SelectItem value="Opini">Opini</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="author">Penulis</Label>
                    <Input 
                      id="author" 
                      value={formData.author}
                      onChange={(e) => setFormData({...formData, author: e.target.value})}
                      placeholder="Nama Penulis" 
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="summary">Ringkasan Singkat</Label>
                  <Textarea 
                    id="summary" 
                    value={formData.summary}
                    onChange={(e) => setFormData({...formData, summary: e.target.value})}
                    placeholder="Ringkasan untuk ditampilkan di card..." 
                    className="h-20" 
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="content">Isi Berita</Label>
                  <Textarea 
                    id="content" 
                    value={formData.content}
                    onChange={(e) => setFormData({...formData, content: e.target.value})}
                    placeholder="Isi berita lengkap..." 
                    className="h-40" 
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="image">Gambar Utama (URL)</Label>
                  <Input 
                    id="image" 
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                    placeholder="https://..." 
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={handleAdd}>Publikasi</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Edit Dialog */}
          <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Edit Berita</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-title">Judul Berita</Label>
                  <Input 
                    id="edit-title" 
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="edit-category">Kategori</Label>
                    <Select 
                      value={formData.category} 
                      onValueChange={(value) => setFormData({...formData, category: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih Kategori" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Organisasi">Organisasi</SelectItem>
                        <SelectItem value="Prestasi">Prestasi</SelectItem>
                        <SelectItem value="Kegiatan">Kegiatan</SelectItem>
                        <SelectItem value="Opini">Opini</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="edit-author">Penulis</Label>
                    <Input 
                      id="edit-author" 
                      value={formData.author}
                      onChange={(e) => setFormData({...formData, author: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-summary">Ringkasan Singkat</Label>
                  <Textarea 
                    id="edit-summary" 
                    value={formData.summary}
                    onChange={(e) => setFormData({...formData, summary: e.target.value})}
                    className="h-20" 
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-content">Isi Berita</Label>
                  <Textarea 
                    id="edit-content" 
                    value={formData.content}
                    onChange={(e) => setFormData({...formData, content: e.target.value})}
                    className="h-40" 
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-image">Gambar Utama (URL)</Label>
                  <Input 
                    id="edit-image" 
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={handleUpdate}>Simpan Perubahan</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input 
                placeholder="Cari judul berita..." 
                className="pl-9 bg-gray-50 border-gray-200"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[400px]">Judul</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead>Penulis</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredNews.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-10 rounded overflow-hidden bg-gray-100 shrink-0">
                        <img src={item.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <span className="font-medium line-clamp-2">{item.title}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 uppercase">
                      {item.category}
                    </span>
                  </TableCell>
                  <TableCell>{new Date(item.date).toLocaleDateString('id-ID')}</TableCell>
                  <TableCell>{item.author}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="cursor-pointer" onClick={() => handleEditClick(item)}>
                          <Pencil className="mr-2 h-4 w-4" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer text-red-600 focus:text-red-600" onClick={() => handleDelete(item.id, item.title)}>
                          <Trash2 className="mr-2 h-4 w-4" /> Hapus
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </AdminLayout>
  );
}
