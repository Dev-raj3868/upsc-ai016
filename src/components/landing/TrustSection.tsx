const institutions = ["DELHI UNIVERSITY", "JNU", "IIT DELHI", "BHU", "JAMIA MILLIA", "IGNOU"];

export function TrustSection() {
  return (
    <section className="border-y border-border bg-card py-10">
      <div className="container">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Trusted by aspirants from leading institutions
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
          {institutions.map((name) => (
            <span
              key={name}
              className="text-sm font-bold tracking-wide text-muted-foreground/60 transition-colors duration-300 hover:text-primary"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
