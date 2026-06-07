export function StatsCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: string;
}) {
  return (
    <div className="card-widget p-5">
      <div className="text-2xl mb-2">{icon}</div>
      <p className="text-3xl font-bold mb-1" style={{ color: "#49b1f5" }}>
        {value}
      </p>
      <p className="text-sm" style={{ color: "var(--card-meta)" }}>
        {label}
      </p>
    </div>
  );
}
