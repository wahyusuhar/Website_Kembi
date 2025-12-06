import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import kembiLogo from "@assets/generated_images/kembi_organization_logo.png";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Beranda", href: "/" },
    { name: "Profil", href: "/profil" },
    { name: "Struktur", href: "/struktur" },
    { name: "Program Kerja", href: "/program" },
    { name: "Berita", href: "/berita" },
    { name: "Kontak", href: "/kontak" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled ? "bg-white/90 backdrop-blur-md shadow-md py-2" : "bg-transparent py-4"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-3 group">
            <div className="relative overflow-hidden rounded-full border-2 border-primary/20 group-hover:border-primary transition-colors">
              <img src={kembiLogo} alt="KEMBI Logo" className="h-10 w-10 md:h-12 md:w-12 object-cover" />
            </div>
            <div className="flex flex-col">
              <span className={cn("font-heading font-bold text-lg md:text-xl leading-none", scrolled ? "text-primary" : "text-primary")}>
                KEMBI
              </span>
              <span className={cn("text-[10px] md:text-xs font-medium tracking-wider", scrolled ? "text-gray-600" : "text-gray-600")}>
                Keluarga Mahasiswa Jambi
              </span>
            </div>
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href}>
              <a
                className={cn(
                  "text-sm font-medium transition-colors relative py-1",
                  location === link.href
                    ? "text-primary font-semibold"
                    : "text-gray-600 hover:text-primary"
                )}
              >
                {link.name}
                {location === link.href && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full" />
                )}
              </a>
            </Link>
          ))}
          <Link href="/daftar">
            <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5">
              Daftar Anggota
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl animate-in slide-in-from-top-5 duration-300">
          <div className="flex flex-col p-4 gap-4">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                <a
                  className={cn(
                    "text-base font-medium py-2 border-b border-gray-50",
                    location === link.href ? "text-primary" : "text-gray-600"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              </Link>
            ))}
            <Link href="/daftar">
              <Button className="w-full bg-primary text-white" onClick={() => setIsOpen(false)}>
                Daftar Anggota
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
