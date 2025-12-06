import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import PageHeader from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { useData } from "@/lib/data-context";

const OfficerCard = ({ officer }: { officer: any }) => (
  <div className="flex flex-col items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all w-48 z-10 relative group">
    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-gray-50 shadow-inner mb-3 group-hover:scale-105 transition-transform">
      <img src={officer.image} alt={officer.name} className="w-full h-full object-cover" />
    </div>
    <h4 className="font-bold text-gray-900 text-center text-sm">{officer.name}</h4>
    <p className="text-primary text-xs font-medium text-center">{officer.position}</p>
  </div>
);

export default function Structure() {
  const { officers } = useData(); // USE CONTEXT
  
  const ketua = officers.find(o => o.position === "Ketua Umum");
  const wakil = officers.find(o => o.position === "Wakil Ketua");
  const sekjen = officers.find(o => o.position === "Sekretaris Jenderal");
  const bendahara = officers.find(o => o.position === "Bendahara Umum");

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <PageHeader 
        title="Struktur Organisasi" 
        description="Susunan pengurus KEMBI Periode 2025-2026 yang siap melayani dengan sepenuh hati."
      />

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="max-w-5xl mx-auto overflow-x-auto pb-12">
          {/* Flowchart Container */}
          <div className="min-w-[800px] flex flex-col items-center relative space-y-16 p-8">
            
            {/* Level 1: Ketua */}
            <div className="relative">
              {ketua && <OfficerCard officer={ketua} />}
              <div className="absolute top-full left-1/2 -translate-x-1/2 h-16 w-0.5 bg-gray-300"></div>
            </div>

            {/* Level 2: Wakil */}
            <div className="relative">
              {wakil && <OfficerCard officer={wakil} />}
              <div className="absolute top-full left-1/2 -translate-x-1/2 h-16 w-0.5 bg-gray-300"></div>
              {/* Horizontal Line for Sekjen & Bendahara */}
              <div className="absolute top-full mt-8 left-1/2 -translate-x-1/2 w-[400px] h-0.5 bg-gray-300"></div>
              <div className="absolute top-full mt-8 left-[calc(50%-200px)] h-8 w-0.5 bg-gray-300"></div>
              <div className="absolute top-full mt-8 right-[calc(50%-200px)] h-8 w-0.5 bg-gray-300"></div>
            </div>

            {/* Level 3: Sekjen & Bendahara */}
            <div className="flex justify-between w-[600px]">
              {sekjen && <OfficerCard officer={sekjen} />}
              {bendahara && <OfficerCard officer={bendahara} />}
            </div>

            {/* Departments Section */}
            <div className="w-full pt-12 border-t-2 border-dashed border-gray-200 mt-8 relative">
              <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-50 px-4 text-gray-400 font-medium text-sm">
                Departemen & Divisi
              </span>
              
              <div className="grid grid-cols-4 gap-6 mt-8">
                {['PSDM', 'Humas', 'Sosmas', 'Kestari'].map((dept, i) => (
                  <Card key={i} className="bg-white border-t-4 border-t-primary hover:translate-y-[-4px] transition-transform duration-300">
                    <CardContent className="p-4 text-center">
                      <h5 className="font-bold text-gray-900 mb-3">Departemen {dept}</h5>
                      <div className="space-y-2">
                        <div className="bg-gray-100 h-2 w-16 mx-auto rounded-full"></div>
                        <div className="bg-gray-100 h-2 w-20 mx-auto rounded-full"></div>
                        <div className="bg-gray-100 h-2 w-14 mx-auto rounded-full"></div>
                      </div>
                      <p className="text-xs text-gray-400 mt-4">3 Staff</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
