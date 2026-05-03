export default function Features() {
  const items = [
    { title: "Modular Architecture", desc: "Composable building blocks." },
    { title: "Lightning Fast", desc: "Low latency interaction layer." },
    { title: "Scalable", desc: "Optimized for enterprise workload." },
  ];

  return (
    <section id="features" className="glass-section px-6 py-16 md:px-20 md:py-24">
      <h2 className="mb-12 text-3xl font-bold text-white">Key Features</h2>
      <div className="grid gap-10 md:grid-cols-3">
        {items.map((item) => (
          <div key={item.title} className="glass-card p-6 transition hover:-translate-y-1 hover:shadow-[0_24px_55px_rgba(255,255,255,0.16)]">
            <h3 className="mb-3 text-xl font-semibold">{item.title}</h3>
            <p className="text-slate-600">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
