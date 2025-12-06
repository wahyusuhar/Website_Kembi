import { Link } from "wouter";
import kembiLogo from "@assets/generated_images/kembi_organization_logo.png";
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-white rounded-full p-1">
                <img src={kembiLogo} alt="KEMBI Logo" className="h-10 w-10 object-cover" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl leading-none">KEMBI</span>
                <span className="text-[10px] opacity-80">Keluarga Mahasiswa Jambi</span>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed mb-6">
              Wadah aspirasi, kreasi, dan kolaborasi mahasiswa Jambi untuk membangun daerah dan bangsa melalui semangat kekeluargaan.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 relative inline-block">
              Tautan Cepat
              <span className="absolute -bottom-2 left-0 w-10 h-1 bg-secondary rounded-full"></span>
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li><Link href="/profil"><a className="hover:text-white hover:translate-x-1 transition-all inline-block">Tentang Kami</a></Link></li>
              <li><Link href="/struktur"><a className="hover:text-white hover:translate-x-1 transition-all inline-block">Struktur Organisasi</a></Link></li>
              <li><Link href="/program"><a className="hover:text-white hover:translate-x-1 transition-all inline-block">Program Kerja</a></Link></li>
              <li><Link href="/berita"><a className="hover:text-white hover:translate-x-1 transition-all inline-block">Berita & Artikel</a></Link></li>
              <li><Link href="/admin-login"><a className="hover:text-white hover:translate-x-1 transition-all inline-block">Admin Login</a></Link></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 relative inline-block">
              Program Unggulan
              <span className="absolute -bottom-2 left-0 w-10 h-1 bg-secondary rounded-full"></span>
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li>KEMBI Mengabdi</li>
              <li>Festival Budaya Jambi</li>
              <li>Beasiswa KEMBI</li>
              <li>Seminar Nasional</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 relative inline-block">
              Hubungi Kami
              <span className="absolute -bottom-2 left-0 w-10 h-1 bg-secondary rounded-full"></span>
            </h3>
            <ul className="space-y-4 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 mt-0.5 text-secondary" />
                <span>Sekretariat KEMBI, Jl. Mahasiswa No. 123, Kota Jambi, Indonesia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-secondary" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-secondary" />
                <span>info@kembi.org</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} Keluarga Mahasiswa Jambi (KEMBI). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
