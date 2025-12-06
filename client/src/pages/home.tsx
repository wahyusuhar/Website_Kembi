import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Users, Award, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { mockNews, mockProgramKerja } from "@/lib/mock-data";
import { motion } from "framer-motion";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-primary">
        {/* Abstract Background Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-blue-600/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-indigo-900/40 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10 text-white">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-6">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                <span className="text-xs font-medium tracking-wider uppercase">Selamat Datang di KEMBI</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-heading font-bold leading-tight mb-6">
                Bersatu Membangun <span className="text-secondary">Jambi</span> & Indonesia
              </h1>
              <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl leading-relaxed">
                Wadah aspirasi dan kreativitas mahasiswa Jambi untuk menciptakan dampak positif melalui kolaborasi, inovasi, dan pengabdian masyarakat.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/profil">
                  <Button size="lg" className="bg-secondary text-primary hover:bg-white font-semibold text-base px-8 h-12">
                    Tentang Kami
                  </Button>
                </Link>
                <Link href="/program">
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 font-medium text-base px-8 h-12">
                    Program Kerja
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6 mt-12">
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <Users className="w-10 h-10 text-primary mb-4" />
                    <h3 className="text-3xl font-bold text-gray-900 mb-1">500+</h3>
                    <p className="text-gray-600 text-sm">Anggota Aktif</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <Calendar className="w-10 h-10 text-primary mb-4" />
                    <h3 className="text-3xl font-bold text-gray-900 mb-1">24+</h3>
                    <p className="text-gray-600 text-sm">Program Tahunan</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="bg-primary p-6 rounded-2xl shadow-lg shadow-primary/20 text-white">
                    <Award className="w-10 h-10 text-secondary mb-4" />
                    <h3 className="text-3xl font-bold text-white mb-1">12+</h3>
                    <p className="text-white/80 text-sm">Penghargaan Nasional</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <Users className="w-10 h-10 text-primary mb-4" />
                    <h3 className="text-3xl font-bold text-gray-900 mb-1">50+</h3>
                    <p className="text-gray-600 text-sm">Alumni Sukses</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 md:order-2">
              <span className="text-primary font-bold tracking-wider uppercase text-sm">Visi Kami</span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mt-2 mb-6">
                Mewujudkan Mahasiswa Jambi yang Berintegritas & Berdaya Saing
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                KEMBI berkomitmen untuk menjadi rumah bagi mahasiswa Jambi dalam mengembangkan potensi diri, baik dalam bidang akademik maupun non-akademik.
              </p>
              <ul className="space-y-4 mb-8">
                {['Membangun karakter kepemimpinan yang kuat', 'Meningkatkan kualitas akademik dan soft skills', 'Berkontribusi aktif dalam pembangunan daerah Jambi'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                      <ChevronRight className="w-4 h-4 text-green-600" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/profil">
                <Button variant="link" className="text-primary p-0 h-auto font-semibold group">
                  Baca Visi Misi Lengkap <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Program Kerja Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-primary font-bold tracking-wider uppercase text-sm">Kegiatan</span>
              <h2 className="text-3xl font-heading font-bold text-gray-900 mt-2">Program Kerja Terbaru</h2>
            </div>
            <Link href="/program">
              <Button variant="outline" className="hidden md:flex border-primary text-primary hover:bg-primary/5">
                Lihat Semua
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {mockProgramKerja.map((proker) => (
              <div key={proker.id} className="group bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary z-10">
                    {proker.status}
                  </div>
                  <img src={proker.image} alt={proker.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                    <Calendar className="w-3 h-3" />
                    {new Date(proker.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">{proker.title}</h3>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-4">{proker.description}</p>
                  <Link href="/program">
                    <span className="text-primary text-sm font-semibold cursor-pointer inline-flex items-center gap-1 hover:gap-2 transition-all">
                      Detail Kegiatan <ArrowRight className="w-3 h-3" />
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/program">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/5">
                Lihat Semua Program
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Berita & Artikel</span>
            <h2 className="text-3xl font-heading font-bold text-gray-900 mt-2">Kabar KEMBI Terkini</h2>
            <p className="text-gray-600 mt-4">Ikuti perkembangan terbaru dan cerita inspiratif dari mahasiswa Jambi.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {mockNews.map((item) => (
              <div key={item.id} className="flex flex-col md:flex-row gap-6 items-start group">
                <div className="w-full md:w-48 h-48 shrink-0 rounded-lg overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-blue-50 text-primary px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide">
                      {item.category}
                    </span>
                    <span className="text-xs text-gray-400">
                      {new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3 mb-3">
                    {item.summary}
                  </p>
                  <Link href="/berita">
                    <span className="text-primary text-sm font-medium cursor-pointer hover:underline">
                      Baca Selengkapnya
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
