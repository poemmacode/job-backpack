interface MetricCardProps {
  title: string;
  value: number | string;
  color: string;
  subtitle?: string;
}

export function MetricCard({ title, value, color, subtitle }: MetricCardProps) {
  return (
    <div className="bg-card rounded-xl border border-line p-6">
      <h3 className="text-sm font-medium text-muted">{title}</h3>
      <p className={`text-3xl font-bold mt-2 ${color}`}>{value}</p>
      {subtitle && <p className="text-xs text-muted mt-1">{subtitle}</p>}
    </div>
  );
}
