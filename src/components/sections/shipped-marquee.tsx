const SHIPPED = [
  "Jobs Site",
  "Applicant Tracking System",
  "Samsung DOST",
  "Niyojan Setu",
  "Employer Portal",
  "Referral Portal",
  "QRM Admin",
  "Vendor Dashboard",
  "Hamara Suite",
  "HR Site",
  "Academy",
  "Benefits",
  "AppStorys",
];

export function ShippedMarquee() {
  return (
    <section aria-label="Products I helped ship" className="border-y border-line bg-bg-alt py-6">
      <div className="container-content mb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
          Helped ship to production <span className="text-fg-muted/60">· team products</span>
        </p>
      </div>

      <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
              {SHIPPED.map((name) => (
                <li
                  key={name}
                  className="flex items-center whitespace-nowrap font-display text-xl text-fg-muted transition-colors hover:text-fg sm:text-2xl"
                >
                  <span className="px-6">{name}</span>
                  <span className="text-brass">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
