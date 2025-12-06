import AdminLayout from "@/components/layout/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, MoreHorizontal, Eye, Mail } from "lucide-react";
import { useState } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

// Mock Messages Data
const mockMessages = [
  { id: 1, name: "Andi Wijaya", email: "andi@gmail.com", subject: "Pertanyaan Pendaftaran", message: "Halo, saya ingin bertanya tentang syarat pendaftaran member...", date: "2025-02-01", read: false },
  { id: 2, name: "Sari Indah", email: "sari@yahoo.com", subject: "Kerjasama Sponsorship", message: "Kami dari PT Maju Jaya ingin menawarkan kerjasama sponsorship...", date: "2025-01-28", read: true },
];

export default function AdminPesan() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMessage, setSelectedMessage] = useState<any>(null);

  const filteredMessages = mockMessages.filter(m => 
    m.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Pesan Masuk</h1>
            <p className="text-gray-500 text-sm">Kotak masuk dari form kontak website.</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input 
                placeholder="Cari pengirim atau subjek..." 
                className="pl-9 bg-gray-50 border-gray-200"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[30px]"></TableHead>
                <TableHead>Pengirim</TableHead>
                <TableHead>Subjek</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMessages.map((msg) => (
                <TableRow key={msg.id} className={!msg.read ? "bg-blue-50/50" : ""}>
                  <TableCell>
                    {!msg.read && <div className="w-2 h-2 rounded-full bg-blue-600" />}
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{msg.name}</div>
                    <div className="text-xs text-gray-500">{msg.email}</div>
                  </TableCell>
                  <TableCell className="font-medium text-gray-700">{msg.subject}</TableCell>
                  <TableCell className="text-gray-500">{msg.date}</TableCell>
                  <TableCell className="text-right">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm" onClick={() => setSelectedMessage(msg)}>
                          <Eye className="w-4 h-4 mr-2" /> Baca
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2">
                            <Mail className="w-5 h-5" /> {selectedMessage?.subject}
                          </DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="flex justify-between text-sm text-gray-500 border-b pb-2">
                            <span>Dari: <span className="font-bold text-gray-900">{selectedMessage?.name}</span> ({selectedMessage?.email})</span>
                            <span>{selectedMessage?.date}</span>
                          </div>
                          <div className="text-gray-700 leading-relaxed">
                            {selectedMessage?.message}
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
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
