interface TechBadgeProps {
  label: string;
}

export default function TechBadge({ label }: TechBadgeProps) {
  return (
    <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-surface-2/60 text-body border border-line-2/50">
      {label}
    </span>
  );
}
