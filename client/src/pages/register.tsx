import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import PageHeader from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle2 } from "lucide-react";

const registerSchema = z.object({
  fullName: z.string().min(3, "Nama lengkap harus diisi"),
  nim: z.string().min(5, "NIM harus diisi"),
  university: z.string().min(3, "Nama universitas harus diisi"),
  major: z.string().min(3, "Jurusan harus diisi"),
  year: z.string().min(4, "Angkatan harus diisi"),
  email: z.string().email("Email tidak valid"),
  phone: z.string().min(10, "Nomor WhatsApp harus valid"),
  address_jambi: z.string().min(5, "Alamat asal di Jambi harus diisi"),
  address_rantau: z.string().min(5, "Alamat di perantauan harus diisi"),
});

export default function Register() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
  });

  function onSubmit(data: z.infer<typeof registerSchema>) {
    console.log(data);
    toast({
      title: "Pendaftaran Berhasil!",
      description: "Data Anda telah kami terima. Silakan tunggu konfirmasi dari admin.",
    });
    form.reset();
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Pendaftaran Anggota" 
        description="Bergabunglah menjadi bagian dari keluarga besar mahasiswa Jambi dan berkontribusi bersama."
      />

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Relasi Luas</h3>
              <p className="text-sm text-gray-600">Terhubung dengan mahasiswa Jambi dari berbagai universitas.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Pengembangan Diri</h3>
              <p className="text-sm text-gray-600">Akses ke berbagai pelatihan dan kegiatan positif.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Kontribusi Nyata</h3>
              <p className="text-sm text-gray-600">Ikut serta membangun daerah melalui program pengabdian.</p>
            </div>
          </div>

          <Card className="border-none shadow-xl overflow-hidden">
            <div className="h-2 bg-primary w-full"></div>
            <CardContent className="p-8">
              <h3 className="text-2xl font-heading font-bold text-gray-900 mb-6">Formulir Pendaftaran</h3>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  
                  {/* Data Diri */}
                  <div>
                    <h4 className="text-lg font-bold text-primary mb-4 pb-2 border-b border-gray-100">Data Pribadi</h4>
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nama Lengkap</FormLabel>
                            <FormControl>
                              <Input placeholder="Sesuai KTP/KTM" {...field} className="bg-gray-50" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="nim"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>NIM / NPM</FormLabel>
                            <FormControl>
                              <Input placeholder="Nomor Induk Mahasiswa" {...field} className="bg-gray-50" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="email@mahasiswa.ac.id" {...field} className="bg-gray-50" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>No. WhatsApp</FormLabel>
                            <FormControl>
                              <Input placeholder="08xxxxxxxxxx" {...field} className="bg-gray-50" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  {/* Data Akademik */}
                  <div>
                    <h4 className="text-lg font-bold text-primary mb-4 pb-2 border-b border-gray-100">Data Akademik</h4>
                    <div className="grid md:grid-cols-3 gap-6">
                      <FormField
                        control={form.control}
                        name="university"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Universitas / Kampus</FormLabel>
                            <FormControl>
                              <Input placeholder="Nama Kampus" {...field} className="bg-gray-50" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="major"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Fakultas / Jurusan</FormLabel>
                            <FormControl>
                              <Input placeholder="Jurusan Anda" {...field} className="bg-gray-50" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="year"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Angkatan</FormLabel>
                            <FormControl>
                              <Input placeholder="Tahun Masuk" {...field} className="bg-gray-50" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  {/* Data Alamat */}
                  <div>
                    <h4 className="text-lg font-bold text-primary mb-4 pb-2 border-b border-gray-100">Data Domisili</h4>
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="address_jambi"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Alamat Asal (Jambi)</FormLabel>
                            <FormControl>
                              <Input placeholder="Alamat lengkap di Jambi" {...field} className="bg-gray-50" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="address_rantau"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Alamat Domisili (Rantau)</FormLabel>
                            <FormControl>
                              <Input placeholder="Alamat kos/asrama saat ini" {...field} className="bg-gray-50" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                  
                  <div className="pt-4">
                    <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                      Kirim Pendaftaran
                    </Button>
                    <p className="text-xs text-center text-gray-500 mt-4">
                      Dengan mendaftar, Anda menyetujui AD/ART dan peraturan organisasi KEMBI.
                    </p>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
}
