import { useEffect, useState } from "react";

const menuItems = [
  { label: "About Us", href: "#about-us" },
  { label: "Services", href: "#services" },
  { label: "Why Choose Us", href: "#why-choose-us" },
  { label: "FAQ", href: "#faq" },
];

const trackedSections = [
  "home",
  "about-us",
  "services",
  "why-choose-us",
  "faq",
  "register-interest",
];

function Navbar() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let animationFrame = 0;

    const updateNavigation = () => {
      const activationLine = window.innerHeight * 0.7;
      let currentSection = "home";

      for (const sectionId of trackedSections) {
        const section = document.getElementById(sectionId);

        if (section && section.getBoundingClientRect().top <= activationLine) {
          currentSection = sectionId;
        }
      }

      const isMenuSection = menuItems.some(
        (item) => item.href.slice(1) === currentSection,
      );

      setActiveSection(isMenuSection ? currentSection : null);
      setIsScrolled(window.scrollY > 72);
      animationFrame = 0;
    };

    const handleScroll = () => {
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(updateNavigation);
      }
    };

    updateNavigation();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <header
      className={`pointer-events-none fixed top-0 right-0 left-0 z-50 flex justify-center transition-all duration-300 ${
        isScrolled ? "px-3 pt-4" : "bg-white/50"
      }`}
    >
      <nav
        className={`pointer-events-auto flex items-center transition-all duration-300 ${
          isScrolled
            ? "min-h-18 w-fit max-w-[calc(100vw-24px)] rounded-full border border-neutral-200 bg-white/50 px-4 backdrop-blur-lg sm:px-5"
            : "min-h-24 w-full px-6 lg:px-12"
        }`}
        aria-label="Main navigation"
      >
        <a
          className={`shrink-0 font-bold tracking-[-0.04em] text-neutral-900 no-underline transition-all duration-300 ${
            isScrolled ? "text-sm" : "text-xl sm:text-2xl"
          }`}
          href="#home"
        >
          Business Name
        </a>

        <div
          className={`flex items-center gap-1 overflow-x-auto text-sm whitespace-nowrap sm:gap-2 ${
            isScrolled ? "mx-4 px-0 sm:mx-6" : "mx-auto px-4 lg:gap-3"
          }`}
        >
          {menuItems.map((item) => {
            const sectionId = item.href.slice(1);
            const isActive = activeSection === sectionId;

            return (
              <a
                className={`rounded-full px-3 py-2.5 no-underline transition-colors duration-300 sm:px-4 ${
                  isActive
                    ? "bg-neutral-200 font-bold text-neutral-900"
                    : "font-normal text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                }`}
                href={item.href}
                key={item.href}
                aria-current={isActive ? "location" : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <a
          className="shrink-0 rounded-full bg-neutral-900 px-5 py-3 text-sm font-bold text-white no-underline shadow-sm transition hover:-translate-y-0.5 hover:bg-neutral-700 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-neutral-500 sm:px-6"
          href="#register-interest"
        >
          Register Interest
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
