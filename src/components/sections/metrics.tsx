interface MetricsProps {
  metrics: { label: string; value: string }[];
}

export function Metrics({ metrics }: MetricsProps) {
  if (!metrics?.length) return null;

  return (
    <section className="border-y border-line bg-bg-alt">
      <div className="container-content grid grid-cols-2 gap-8 py-10 sm:grid-cols-4">
        {metrics.map((metric) => (
          <div key={metric.label}>
            <p className="font-display text-3xl font-medium text-fg sm:text-4xl">{metric.value}</p>
            <p className="mt-1 text-xs uppercase tracking-wide text-fg-muted">{metric.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
