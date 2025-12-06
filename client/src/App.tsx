import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import About from "@/pages/about";
import Structure from "@/pages/structure";
import Program from "@/pages/program";
import Contact from "@/pages/contact";
import Register from "@/pages/register";
import AdminLogin from "@/pages/admin-login";
import AdminDashboard from "@/pages/admin/dashboard";
import AdminPengurus from "@/pages/admin/pengurus";
import AdminProker from "@/pages/admin/proker";
import AdminBerita from "@/pages/admin/berita";
import AdminGaleri from "@/pages/admin/galeri";
import AdminPembina from "@/pages/admin/pembina";
import AdminMember from "@/pages/admin/member";
import AdminPesan from "@/pages/admin/pesan";

// Placeholder pages for routes not yet implemented
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <h1 className="text-3xl font-bold text-primary mb-4">{title}</h1>
      <p className="text-gray-500">Halaman ini sedang dalam pengembangan.</p>
      <a href="/" className="text-primary hover:underline mt-4 block">Kembali ke Beranda</a>
    </div>
  </div>
);

function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/" component={Home} />
      <Route path="/profil" component={About} />
      <Route path="/struktur" component={Structure} />
      <Route path="/program" component={Program} />
      <Route path="/kontak" component={Contact} />
      <Route path="/daftar" component={Register} />
      
      <Route path="/berita" component={() => <PlaceholderPage title="Berita & Artikel" />} />
      <Route path="/galeri" component={() => <PlaceholderPage title="Galeri Foto" />} />
      
      {/* Admin Routes */}
      <Route path="/admin-login" component={AdminLogin} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/pengurus" component={AdminPengurus} />
      <Route path="/admin/proker" component={AdminProker} />
      <Route path="/admin/berita" component={AdminBerita} />
      <Route path="/admin/galeri" component={AdminGaleri} />
      <Route path="/admin/pembina" component={AdminPembina} />
      <Route path="/admin/member" component={AdminMember} />
      <Route path="/admin/pesan" component={AdminPesan} />
      
      {/* Fallback */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
