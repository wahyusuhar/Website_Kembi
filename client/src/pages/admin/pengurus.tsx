import AdminLayout from "@/components/layout/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, Search, Pencil, Trash2, MoreHorizontal } from "lucide-react";
import { useState } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { useData } from "@/lib/data-context";

export default function AdminPengurus() {
  const { officers, setOfficers } = useData(); // USE CONTEXT
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingOfficer, setEditingOfficer] = useState<any>(null);
  const [formData, setFormData] = useState({ name: "", position: "", image: "" });
  const { toast } = useToast();

  const handleDelete = (id: number, name: string) => {
    setOfficers(officers.filter(o => o.id !== id));
    toast({
      title: "Pengurus Dihapus",
      description: `${name} telah dihapus dari daftar pengurus.`,
    });
  };

  const handleAdd = () => {
    const newOfficer = {
      id: officers.length > 0 ? Math.max(...officers.map(o => o.id)) + 1 : 1,
      ...formData,
      image: formData.image || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
    };
    setOfficers([...officers, newOfficer]);
    setFormData({ name: "", position: "", image: "" });
    setIsAddOpen(false);
    toast({ title: "Berhasil", description: "Data pengurus berhasil ditambahkan." });
  };

  const handleEditClick = (officer: any) => {
    setEditingOfficer(officer);
    setFormData({ name: officer.name, position: officer.position, image: officer.image });
    setIsEditOpen(true);
  };

  const handleUpdate = () => {
    setOfficers(officers.map(o => o.id === editingOfficer.id ? { ...o, ...formData } : o));
    setIsEditOpen(false);
    setEditingOfficer(null);
    setFormData({ name: "", position: "", image: "" });
    toast({ title: "Berhasil", description: "Data pengurus berhasil diperbarui." });
  };

  const filteredOfficers = officers.filter(o => 
    o.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    o.position.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Kelola Pengurus</h1>
            <p className="text-gray-500 text-sm">Daftar struktur kepengurusan KEMBI saat ini.</p>
          </div>
          
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90">
                <Plus className="w-4 h-4 mr-2" />
                Tambah Pengurus
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Tambah Pengurus Baru</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input 
                    id="name" 
                    value={formData.name} 
                    onChange={(e) => setFormData({...formData, name: e.target.value})} 
                    placeholder="Contoh: Ahmad Fauzan" 
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="position">Jabatan</Label>
                  <Input 
                    id="position" 
                    value={formData.position} 
                    onChange={(e) => setFormData({...formData, position: e.target.value})} 
                    placeholder="Contoh: Ketua Departemen PSDM" 
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="image">Foto URL (Opsional)</Label>
                  <Input 
                    id="image" 
                    value={formData.image} 
                    onChange={(e) => setFormData({...formData, image: e.target.value})} 
                    placeholder="https://..." 
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={handleAdd}>Simpan Data</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Edit Dialog */}
          <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Data Pengurus</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-name">Nama Lengkap</Label>
                  <Input 
                    id="edit-name" 
                    value={formData.name} 
                    onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-position">Jabatan</Label>
                  <Input 
                    id="edit-position" 
                    value={formData.position} 
                    onChange={(e) => setFormData({...formData, position: e.target.value})} 
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-image">Foto URL</Label>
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
                placeholder="Cari nama atau jabatan..." 
                className="pl-9 bg-gray-50 border-gray-200"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Foto</TableHead>
                <TableHead>Nama Lengkap</TableHead>
                <TableHead>Jabatan</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOfficers.map((officer) => (
                <TableRow key={officer.id}>
                  <TableCell>
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100">
                      <img src={officer.image} alt={officer.name} className="w-full h-full object-cover" />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{officer.name}</TableCell>
                  <TableCell>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {officer.position}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="cursor-pointer" onClick={() => handleEditClick(officer)}>
                          <Pencil className="mr-2 h-4 w-4" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer text-red-600 focus:text-red-600" onClick={() => handleDelete(officer.id, officer.name)}>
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
