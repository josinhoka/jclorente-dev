interface SectionTitleProps {
  title: string;
}

export default function SectionTitle({ title }: SectionTitleProps) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-fg-2 whitespace-nowrap">
        {title}
      </h2>
      <div className="h-px w-full bg-gradient-to-r from-line-2 to-transparent" />
    </div>
  );
}
