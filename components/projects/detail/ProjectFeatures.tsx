import SectionTitle from "@/components/ui/SectionTitle";

interface ProjectFeaturesProps {
  title: string;
  features: string[];
}

export default function ProjectFeatures({ title, features }: ProjectFeaturesProps) {
  if (!features || features.length === 0) return null;

  return (
    <section className="animate-fade-in">
      
      {/* Nuestro nuevo componente de título estandarizado */}
      <SectionTitle title={title} />
      
      {/* Grid: 1 columna en móvil, 2 columnas a partir de tablets (sm) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
        
        {features.map((feature, index) => (
          <div 
            key={index}
            className="group flex items-start gap-4 p-5 rounded-xl border border-line bg-surface/60 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-surface"
          >
            {/* Pequeño "led" indicador que reacciona al pasar el ratón (Hover) */}
            <div className="mt-1.5 w-2 h-2 rounded-full bg-line-2 group-hover:bg-accent transition-all duration-300 shrink-0 group-hover:shadow-[0_0_8px_var(--accent)]" />
            
            <span className="text-body text-sm md:text-base leading-relaxed group-hover:text-fg transition-colors duration-300">
              {feature}
            </span>
            
          </div>
        ))}
        
      </div>

    </section>
  );
}