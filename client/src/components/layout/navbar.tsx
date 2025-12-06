import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, UserCog } from "lucide-react";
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

  // Logic for text color: 
  // If scrolled -> Text is dark (bg is white)
  // If not scrolled and on Home page -> Text is white (bg is transparent over dark hero)
  // If not scrolled and on OTHER pages -> Text is dark (bg is transparent over light/white content?) 
  // Wait, other pages have `PageHeader` which is Navy. So if transparent over Navy, text should be white.
  // Actually, let's look at `PageHeader`. It has `pt-32`. Navbar is fixed.
  // So Navbar sits ON TOP of PageHeader (Navy).
  // So text should ALWAYS be white when transparent (at top), because all pages start with a dark section (Hero or PageHeader).
  // EXCEPT if there are pages that don't start with a dark section.
  // Currently Home has dark hero. About/Structure/Program/Contact use PageHeader (Navy).
  // So safe assumption: Top = White Text. Scrolled = Dark Text.

  const isTransparent = !scrolled;
  
  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled ? "bg-white/95 backdrop-blur-md shadow-md py-2" : "bg-transparent py-4"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-3 group">
            <div className={cn(
              "relative overflow-hidden rounded-full border-2 transition-colors",
              scrolled ? "border-primary/20 group-hover:border-primary" : "border-white/20 group-hover:border-white"
            )}>
              <img src={kembiLogo} alt="KEMBI Logo" className="h-10 w-10 md:h-12 md:w-12 object-cover" />
            </div>
            <div className="flex flex-col">
              <span className={cn(
                "font-heading font-bold text-lg md:text-xl leading-none transition-colors", 
                scrolled ? "text-primary" : "text-white"
              )}>
                KEMBI
              </span>
              <span className={cn(
                "text-[10px] md:text-xs font-medium tracking-wider transition-colors", 
                scrolled ? "text-gray-600" : "text-white/80"
              )}>
                Keluarga Mahasiswa Jambi
              </span>
            </div>
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href}>
              <a
                className={cn(
                  "text-sm font-medium transition-colors relative py-1 hover:opacity-100",
                  location === link.href ? "font-bold opacity-100" : "opacity-80 hover:opacity-100",
                  scrolled ? "text-gray-700 hover:text-primary" : "text-white hover:text-white"
                )}
              >
                {link.name}
                {location === link.href && (
                  <span className={cn(
                    "absolute bottom-0 left-0 w-full h-0.5 rounded-full",
                    scrolled ? "bg-primary" : "bg-white"
                  )} />
                )}
              </a>
            </Link>
          ))}
          
          <div className="h-6 w-px bg-current opacity-20 mx-2"></div>
          
          <Link href="/admin-login">
            <Button 
              variant="ghost" 
              size="sm" 
              className={cn(
                "gap-2 px-3",
                scrolled ? "text-gray-600 hover:text-primary hover:bg-primary/5" : "text-white/80 hover:text-white hover:bg-white/10"
              )}
            >
              <UserCog className="w-4 h-4" />
              <span className="hidden lg:inline">Admin</span>
            </Button>
          </Link>

          <Link href="/daftar">
            <Button className={cn(
              "shadow-lg transition-all hover:-translate-y-0.5 font-semibold",
              scrolled 
                ? "bg-primary hover:bg-primary/90 text-white shadow-primary/20" 
                : "bg-white hover:bg-white/90 text-primary shadow-black/20"
            )}>
              Daftar Anggota
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={cn("md:hidden p-2 transition-colors", scrolled ? "text-gray-900" : "text-white")}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl animate-in slide-in-from-top-5 duration-300 flex flex-col max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col p-4 gap-2">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                <a
                  className={cn(
                    "text-base font-medium py-3 px-4 rounded-lg transition-colors",
                    location === link.href ? "bg-primary/5 text-primary" : "text-gray-600 hover:bg-gray-50"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              </Link>
            ))}
            <div className="h-px bg-gray-100 my-2"></div>
            <Link href="/admin-login">
              <Button variant="outline" className="w-full justify-start gap-2" onClick={() => setIsOpen(false)}>
                <UserCog className="w-4 h-4" /> Login Admin
              </Button>
            </Link>
            <Link href="/daftar">
              <Button className="w-full bg-primary text-white mt-2" onClick={() => setIsOpen(false)}>
                Daftar Anggota Baru
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
