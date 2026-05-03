import { useEffect, useState } from "react";

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-[9999]">
      <div
        className={`glass-header flex w-full items-center justify-between gap-6 px-5 py-3 transition-shadow duration-300 md:px-8 ${isScrolled ? "header-scrolled" : ""} `}
      >
        <a
          href="#hero"
          className="shrink-0 text-base font-semibold tracking-[0.24em] text-white md:text-lg"
        >
          Your Company
        </a>

        <nav className="flex flex-1 items-center justify-center">
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-white transition hover:bg-white/18 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        <div className="hidden w-[84px] shrink-0 md:block" />
      </div>
    </header>
  );
}
