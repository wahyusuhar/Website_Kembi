import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import PageHeader from "@/components/ui/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { useData } from "@/lib/data-context";

export default function About() {
  const { advisors } = useData(); // USE CONTEXT

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Tentang KEMBI" 
        description="Mengenal lebih dekat Keluarga Mahasiswa Jambi, sejarah, visi misi, dan nilai-nilai yang kami junjung tinggi."
      />

      <div className="container mx-auto px-4 md:px-6 py-16 -mt-8">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 min-h-[600px]">
          <Tabs defaultValue="profil" className="w-full">
            <TabsList className="grid w-full md:w-[600px] grid-cols-4 mx-auto mb-12 bg-gray-100 p-1 h-auto rounded-full">
              <TabsTrigger value="profil" className="rounded-full py-2 data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-md transition-all">Profil</TabsTrigger>
              <TabsTrigger value="sejarah" className="rounded-full py-2 data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-md transition-all">Sejarah</TabsTrigger>
              <TabsTrigger value="visi-misi" className="rounded-full py-2 data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-md transition-all">Visi Misi</TabsTrigger>
              <TabsTrigger value="pembina" className="rounded-full py-2 data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-md transition-all">Pembina</TabsTrigger>
            </TabsList>

            <TabsContent value="profil" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-heading font-bold text-gray-900 mb-6">Siapa Kami?</h2>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Keluarga Mahasiswa Jambi (KEMBI) adalah organisasi kedaerahan yang mewadahi seluruh mahasiswa asal Provinsi Jambi yang sedang menempuh pendidikan di perantauan.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Kami hadir sebagai rumah kedua bagi mahasiswa Jambi untuk saling bertukar pikiran, mengembangkan potensi, dan menjaga silaturahmi antar sesama mahasiswa perantauan.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Dengan semangat "Sepucuk Jambi Sembilan Lurah", kami berkomitmen untuk menjaga nilai-nilai budaya Jambi dan berkontribusi bagi kemajuan daerah.
                  </p>
                </div>
                <div className="relative">
                  <div className="aspect-video rounded-xl overflow-hidden shadow-lg bg-gray-200">
                    <img 
                      src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&q=80" 
                      alt="Kegiatan KEMBI" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-xl max-w-[250px] hidden md:block">
                    <p className="font-heading font-bold text-primary text-lg mb-1">Sepucuk Jambi Sembilan Lurah</p>
                    <p className="text-xs text-gray-500">Semboyan Provinsi Jambi yang menjunjung tinggi persatuan.</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-12 p-8 bg-blue-50 rounded-xl border border-blue-100">
                <h3 className="text-xl font-heading font-bold text-primary mb-4 text-center">Makna Logo KEMBI</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center p-4">
                    <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">1</div>
                    <h4 className="font-bold mb-2">Warna Biru Navy</h4>
                    <p className="text-sm text-gray-600">Melambangkan kedalaman ilmu, integritas, dan profesionalisme.</p>
                  </div>
                  <div className="text-center p-4">
                    <div className="w-12 h-12 bg-white border-2 border-primary text-primary rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">2</div>
                    <h4 className="font-bold mb-2">Bentuk Perisai</h4>
                    <p className="text-sm text-gray-600">Simbol perlindungan dan persatuan seluruh anggota KEMBI.</p>
                  </div>
                  <div className="text-center p-4">
                    <div className="w-12 h-12 bg-secondary text-primary rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">3</div>
                    <h4 className="font-bold mb-2">Pena & Buku</h4>
                    <p className="text-sm text-gray-600">Fokus utama sebagai kaum intelektual dan akademisi.</p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="sejarah" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl font-heading font-bold text-gray-900 mb-8 text-center">Jejak Langkah KEMBI</h2>
                <div className="space-y-8 border-l-2 border-primary/20 ml-4 pl-8 relative">
                  {[
                    { year: '2010', title: 'Pendirian Awal', desc: 'KEMBI didirikan oleh 15 mahasiswa perantauan Jambi sebagai forum komunikasi.' },
                    { year: '2012', title: 'Formalisasi Organisasi', desc: 'KEMBI resmi berbadan hukum dan memiliki AD/ART yang jelas.' },
                    { year: '2015', title: 'Ekspansi Program', desc: 'Mulai menjalankan program pengabdian masyarakat rutin setiap tahun.' },
                    { year: '2020', title: 'Transformasi Digital', desc: 'Adaptasi kegiatan di era pandemi dan pengembangan sistem informasi organisasi.' },
                    { year: '2024', title: 'KEMBI Saat Ini', desc: 'Menjadi organisasi daerah terbesar dengan lebih dari 500 anggota aktif.' }
                  ].map((item, i) => (
                    <div key={i} className="relative">
                      <span className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-primary border-4 border-white shadow-sm"></span>
                      <span className="text-sm font-bold text-primary mb-1 block">{item.year}</span>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="visi-misi" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="bg-primary/5 p-8 rounded-2xl border border-primary/10">
                  <h2 className="text-2xl font-heading font-bold text-primary mb-6 flex items-center gap-3">
                    <span className="w-10 h-1 bg-primary"></span> Visi
                  </h2>
                  <p className="text-lg font-medium text-gray-800 italic leading-relaxed">
                    "Terwujudnya Keluarga Mahasiswa Jambi yang Solid, Berintegritas, Unggul dalam Prestasi, dan Berkontribusi Nyata bagi Daerah dan Bangsa."
                  </p>
                </div>

                <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                  <h2 className="text-2xl font-heading font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <span className="w-10 h-1 bg-gray-300"></span> Misi
                  </h2>
                  <ul className="space-y-4">
                    {[
                      'Mempererat tali persaudaraan antar mahasiswa Jambi.',
                      'Mewadahi pengembangan minat dan bakat anggota.',
                      'Meningkatkan kualitas akademik dan profesionalisme anggota.',
                      'Melaksanakan pengabdian masyarakat sebagai wujud kepedulian sosial.',
                      'Menjalin kerjasama dengan berbagai pihak untuk kemajuan organisasi.'
                    ].map((misi, i) => (
                      <li key={i} className="flex gap-3 text-gray-700">
                        <span className="font-bold text-primary/50">{i+1}.</span>
                        {misi}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="pembina" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-3xl font-heading font-bold text-gray-900 mb-8 text-center">Dewan Pembina KEMBI</h2>
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {advisors.map((advisor) => (
                  <Card key={advisor.id} className="overflow-hidden hover:shadow-lg transition-shadow border-t-4 border-t-primary">
                    <CardContent className="p-0 flex flex-col md:flex-row items-center md:items-start gap-6 p-6">
                      <div className="w-24 h-24 rounded-full overflow-hidden shrink-0 border-2 border-gray-100">
                        <img src={advisor.image} alt={advisor.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="text-center md:text-left">
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{advisor.name}</h3>
                        <p className="text-primary font-medium text-sm mb-3">{advisor.position}</p>
                        <p className="text-gray-600 text-sm">
                          Beliau senantiasa memberikan arahan dan bimbingan strategis bagi kemajuan organisasi KEMBI.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      <Footer />
    </div>
  );
}
