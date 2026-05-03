import testimonialProfile from "../assets/testimonial-profile.png";

const description =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis, dapibus posuere velit aliquet. Curabitur blandit tempus porttitor. Maecenas faucibus mollis interdum, sed posuere consectetur est at lobortis. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor, donec ullamcorper nulla non metus auctor fringilla urna.";

const testimonials = [
  {
    name: "Alya Rahman",
    role: "Product Manager, Nova Labs",
    quote: "Operational clarity improved across every team.",
    description,
  },
  {
    name: "Raka Pratama",
    role: "Head of Growth, Elevate Studio",
    quote: "The workflow feels fast, clean, and dependable.",
    description,
  },
  {
    name: "Dina Mahesa",
    role: "COO, Prism Works",
    quote: "We shipped faster with less manual coordination.",
    description,
  },
  {
    name: "Farhan Akbar",
    role: "Founder, Northlane Digital",
    quote: "The dashboard keeps our operations beautifully aligned.",
    description,
  },
  {
    name: "Salsa Putri",
    role: "Marketing Lead, Azure Peak",
    quote: "Execution feels lighter, faster, and far more structured.",
    description,
  },
];

const loopedTestimonials = [...testimonials, ...testimonials];

export default function Testimonials() {
  return (
    <section id="testimonials" className="glass-section px-6 py-16 md:px-20 md:py-24">
      <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white">Testimonials</h2>
          <p className="mt-3 max-w-2xl text-gray-300">
            Real feedback presented in an auto-running carousel. Hover the track if you want to pause and read.
          </p>
        </div>
      </div>

      <div className="overflow-hidden">
        <div className="testimonial-track flex w-max gap-6 pb-2">
          {loopedTestimonials.map((item, index) => (
            <article
              key={`${item.name}-${index}`}
              className="glass-card flex min-h-[320px] w-[320px] flex-col justify-between p-6 md:w-[380px]"
            >
              <div>
                <div className="mb-5 flex items-center gap-4">
                  <img
                    src={testimonialProfile}
                    alt={`${item.name} profile`}
                    className="h-16 w-16 rounded-full border border-sky-200/70 bg-sky-100/70 object-cover shadow-md"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">{item.name}</p>
                    <p className="text-sm text-slate-500">{item.role}</p>
                  </div>
                </div>
                <p className="text-lg font-semibold text-slate-900">"{item.quote}"</p>
                <p className="mt-4 text-sm leading-7 text-slate-600">{item.description}</p>
              </div>
              <div className="mt-6 border-t border-slate-200 pt-4">
                <p className="text-sm font-medium uppercase tracking-[0.28em] text-sky-600">
                  Verified client feedback
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
