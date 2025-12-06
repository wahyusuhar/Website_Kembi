import AdminLayout from "@/components/layout/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, MoreHorizontal, Eye, CheckCircle, XCircle } from "lucide-react";
import { useState } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";

// Mock Members Data
const mockMembers = [
  { id: 1, name: "Budi Santoso", nim: "F1E120001", university: "Universitas Jambi", major: "Sistem Informasi", status: "Pending", date: "2025-01-10" },
  { id: 2, name: "Siti Nurhaliza", nim: "F1E120045", university: "UIN STS Jambi", major: "Ekonomi Syariah", status: "Approved", date: "2025-01-12" },
  { id: 3, name: "Rian Pratama", nim: "E1B119023", university: "Universitas Batanghari", major: "Hukum", status: "Rejected", date: "2025-01-15" },
];

export default function AdminMember() {
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  const filteredMembers = mockMembers.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.nim.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleApprove = (name: string) => {
    toast({ title: "Member Disetujui", description: `${name} telah diterima sebagai anggota.` });
  };

  const handleReject = (name: string) => {
    toast({ title: "Member Ditolak", description: `Pendaftaran ${name} ditolak.`, variant: "destructive" });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Data Member Baru</h1>
            <p className="text-gray-500 text-sm">Validasi pendaftaran anggota baru.</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input 
                placeholder="Cari nama atau NIM..." 
                className="pl-9 bg-gray-50 border-gray-200"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama Lengkap</TableHead>
                <TableHead>NIM</TableHead>
                <TableHead>Universitas</TableHead>
                <TableHead>Jurusan</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMembers.map((member) => (
                <TableRow key={member.id}>
                  <TableCell className="font-medium">
                    {member.name}
                    <div className="text-xs text-gray-400 font-normal">{member.date}</div>
                  </TableCell>
                  <TableCell>{member.nim}</TableCell>
                  <TableCell>{member.university}</TableCell>
                  <TableCell>{member.major}</TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      member.status === 'Approved' ? 'bg-green-100 text-green-800' :
                      member.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {member.status}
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
                        <DropdownMenuItem className="cursor-pointer">
                          <Eye className="mr-2 h-4 w-4" /> Detail
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer text-green-600 focus:text-green-600" onClick={() => handleApprove(member.name)}>
                          <CheckCircle className="mr-2 h-4 w-4" /> Terima
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer text-red-600 focus:text-red-600" onClick={() => handleReject(member.name)}>
                          <XCircle className="mr-2 h-4 w-4" /> Tolak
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
