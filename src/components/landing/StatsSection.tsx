export function StatsSection() {
  const stats = [
    { value: "10,000+", label: "Active Aspirants" },
    { value: "500K+", label: "Answers Evaluated" },
    { value: "94%", label: "Report Better Scores" },
    { value: "24/7", label: "AI Mentor Support" },
  ];

  return (
    <section className="py-16">
      <div className="container">
        <div className="gradient-bg rounded-3xl px-8 py-12">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl md:text-4xl font-extrabold text-primary-foreground">{s.value}</p>
                <p className="mt-1 text-sm text-primary-foreground/80">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
