import heroImage from "../assets/hero-image.png";

export default function Hero() {
  return (
    <section id="hero" className="glass-section px-6 py-16 md:px-20 md:py-24">
      <div className="flex flex-col items-center gap-10 md:flex-row">
        <div className="max-w-xl">
          <span className="mb-4 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-sm text-gray-200">
            Built for modern teams
          </span>
          <h1 className="mb-6 text-5xl font-bold leading-tight text-white">
            Automate Your Workflow <br /> With Modern Efficiency
          </h1>
          <p className="mb-8 text-lg text-gray-300">
            Streamline your process with a scalable automation engine.
          </p>
          <a href="#contact" className="glass-button inline-flex">
            Explore Now
          </a>
        </div>

        <img
          src={heroImage}
          alt="Hero visual"
          className="glass-surface w-full object-cover p-3 md:w-1/2"
        />
      </div>
    </section>
  );
}
