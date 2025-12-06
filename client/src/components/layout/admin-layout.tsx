import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  FileText, 
  Image as ImageIcon, 
  UserCheck, 
  Mail, 
  LogOut,
  Menu,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import kembiLogo from "@assets/generated_images/kembi_organization_logo.png";
import { Button } from "@/components/ui/button";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/admin/dashboard" },
  { icon: Users, label: "Pengurus", href: "/admin/pengurus" },
  { icon: Calendar, label: "Program Kerja", href: "/admin/proker" },
  { icon: FileText, label: "Berita", href: "/admin/berita" },
  { icon: ImageIcon, label: "Galeri", href: "/admin/galeri" },
  { icon: UserCheck, label: "Pembina", href: "/admin/pembina" },
  { icon: Users, label: "Member Baru", href: "/admin/member" },
  { icon: Mail, label: "Pesan Masuk", href: "/admin/pesan" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 flex font-sans">
      {/* Mobile Sidebar Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden" 
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed md:sticky top-0 left-0 z-50 h-screen w-64 bg-primary text-white transition-transform duration-300 ease-in-out md:translate-x-0 shadow-xl",
        isMobileOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 flex items-center gap-3 border-b border-white/10">
          <div className="w-8 h-8 bg-white rounded-full p-0.5 shrink-0">
            <img src={kembiLogo} alt="Logo" className="w-full h-full object-contain" />
          </div>
          <span className="font-heading font-bold text-lg">KEMBI Admin</span>
        </div>

        <div className="py-4 px-3 space-y-1 overflow-y-auto max-h-[calc(100vh-140px)]">
          {sidebarItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <a className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group",
                  isActive 
                    ? "bg-white text-primary font-semibold shadow-sm" 
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                )}>
                  <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-white/70 group-hover:text-white")} />
                  {item.label}
                </a>
              </Link>
            );
          })}
        </div>

        <div className="absolute bottom-0 left-0 w-full p-4 border-t border-white/10 bg-primary">
          <Link href="/admin-login">
            <button className="flex items-center gap-2 text-white/80 hover:text-red-300 w-full px-2 py-2 transition-colors">
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 h-16 flex items-center px-6 sticky top-0 z-30">
          <button 
            className="md:hidden mr-4 text-gray-600"
            onClick={() => setIsMobileOpen(true)}
          >
            <Menu />
          </button>
          <h2 className="font-bold text-gray-800">
            {sidebarItems.find(i => i.href === location)?.label || "Dashboard"}
          </h2>
          <div className="ml-auto flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs">
                A
              </div>
              <span className="text-sm font-medium text-gray-700 hidden sm:inline-block">Administrator</span>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <div className="p-6 flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
