interface PageTitleProps {
  title: string;
  badge?: string;
}

export default function PageTitle({ title, badge }: PageTitleProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mb-4">
      {/* pb-2 para que no se corten las letras con descendente (g, p) con bg-clip-text */}
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-fg to-muted pb-2">
        {title}
      </h1>

      {badge && (
        <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent shrink-0 self-start md:self-auto">
          {badge}
        </span>
      )}
    </div>
  );
}
