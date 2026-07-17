import { useEffect, useState } from "react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Who we are", href: "#who-we-are" },
  { label: "What we offer", href: "#what-we-offer" },
  { label: "Why us", href: "#why-us" },
  { label: "FAQ", href: "#faq" },
  { label: "Express interest", href: "#express-interest" },
];

function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    let animationFrame = 0;

    const updateActiveSection = () => {
      const activationLine = window.innerHeight * 0.6;
      let currentSection = navigation[0].href.slice(1);

      for (const item of navigation) {
        const section = document.querySelector<HTMLElement>(item.href);

        if (section && section.getBoundingClientRect().top <= activationLine) {
          currentSection = item.href.slice(1);
        }
      }

      setActiveSection(currentSection);
      animationFrame = 0;
    };

    const handleScroll = () => {
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <header className="pointer-events-none fixed top-0 right-0 left-0 z-50 flex justify-center px-3 pt-4">
      <nav
        className="pointer-events-auto flex min-h-16 max-w-[calc(100vw-24px)] items-center overflow-hidden rounded-full  bg-white/50 px-2 backdrop-blur-lg sm:px-3"
        aria-label="Main navigation"
      >
        <div className="flex items-center gap-1 overflow-x-auto text-sm font-semibold whitespace-nowrap sm:gap-2">
          {navigation.map((item) => {
            const sectionId = item.href.slice(1);
            const isActive = activeSection === sectionId;

            return (
              <a
                className={`rounded-full px-4 py-3 no-underline transition-all duration-300 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neutral-600 ${
                  isActive
                    ? "bg-neutral-900 text-white shadow-sm"
                    : "text-neutral-500 opacity-65 hover:bg-white/50 hover:text-neutral-800 hover:opacity-100"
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
      </nav>
    </header>
  );
}

export default Navbar;
