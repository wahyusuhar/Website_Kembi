import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs?: { label: string; href: string }[];
}

export default function PageHeader({ title, description, breadcrumbs = [] }: PageHeaderProps) {
  return (
    <div className="bg-primary text-white pt-32 pb-16">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {title}
        </h1>
        {description && (
          <p className="text-white/80 max-w-2xl mx-auto text-lg mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            {description}
          </p>
        )}
        
        <div className="flex items-center justify-center gap-2 text-sm text-white/60 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
          <Link href="/"><a className="hover:text-white transition-colors">Beranda</a></Link>
          {breadcrumbs.map((crumb, index) => (
            <div key={index} className="flex items-center gap-2">
              <ChevronRight className="w-3 h-3" />
              <Link href={crumb.href}>
                <a className="hover:text-white transition-colors">{crumb.label}</a>
              </Link>
            </div>
          ))}
          <div className="flex items-center gap-2">
            <ChevronRight className="w-3 h-3" />
            <span className="text-white font-medium">{title}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
