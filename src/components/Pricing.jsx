export default function Pricing() {
  return (
    <section id="pricing" className="glass-section px-6 py-16 md:px-20 md:py-24">
      <h2 className="mb-12 text-3xl font-bold text-white">Pricing</h2>
      <div className="grid gap-8 md:grid-cols-3">
        {["Starter", "Growth", "Enterprise"].map((tier) => (
          <div
            key={tier}
            className="glass-card p-8 transition hover:-translate-y-1 hover:shadow-[0_24px_55px_rgba(255,255,255,0.16)]"
          >
            <h3 className="mb-4 text-2xl font-semibold">{tier}</h3>
            <p className="mb-6 text-slate-600">Feature-rich plan for scalable needs.</p>
            <button className="glass-button">
              Select Plan
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
