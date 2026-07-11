export default function LabelChip({ label }: { label: string }) {
  return <span className="rounded-full bg-primary-soft px-3 py-1 text-foreground text-sm">{label}</span>;
}
