import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

export default function CallToAction() {
  return (
    <section id="contact" className="glass-section px-6 py-16 md:px-20 md:py-24">
      <h2 className="mb-6 text-3xl font-bold text-white">Ready to Automate?</h2>
      <p className="mb-10 text-gray-300">Connect with us through any channel below:</p>

      <div className="flex flex-wrap gap-4">
        <a
          href="https://wa.me/6281234567890"
          className="glass-button inline-flex items-center gap-3"
        >
          <FontAwesomeIcon icon={faWhatsapp} className="text-base" />
          WhatsApp
        </a>
        <a
          href="https://instagram.com/yourusername"
          className="glass-button inline-flex items-center gap-3"
        >
          <FontAwesomeIcon icon={faInstagram} className="text-base" />
          Instagram
        </a>
        <a
          href="mailto:your@mail.com"
          className="glass-button inline-flex items-center gap-3"
        >
          <FontAwesomeIcon icon={faEnvelope} className="text-base" />
          Gmail
        </a>
      </div>
    </section>
  );
}
