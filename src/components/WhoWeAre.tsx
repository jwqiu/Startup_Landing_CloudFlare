import useSectionReveal from "../hooks/useSectionReveal";

function WhoWeAre() {
  const { sectionRef, isVisible } = useSectionReveal();

  return (
    <section className="grid min-h-screen grid-cols-1 items-center gap-12 bg-neutral-100 px-7 py-18 text-neutral-800 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 lg:p-24" id="about-us" aria-labelledby="about-us-title" ref={sectionRef}>
      <div className="aspect-4/3" aria-hidden="true">
        <div className={`grid h-full place-items-center rounded-[20px] border border-neutral-300 bg-neutral-300 text-xs font-bold tracking-[0.13em] text-neutral-500 uppercase transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
          About visual placeholder
        </div>
      </div>
      <div className="max-w-3xl">
        <p className="mb-5 text-xs font-bold tracking-[0.16em] text-neutral-500 uppercase">About Us</p>
        <h2 className="mb-6 text-4xl leading-none font-medium tracking-[-0.05em] sm:text-5xl lg:text-7xl" id="about-us-title">Introduce your business and the people behind it.</h2>
        <p className="mb-5 max-w-xl text-lg leading-relaxed text-neutral-500">Use this section to explain your background, purpose, and the problem that inspired your business.</p>
        <p className="max-w-xl leading-relaxed text-neutral-500">Add another short paragraph about your values, experience, location, or the customers you serve.</p>
      </div>
    </section>
  );
}

export default WhoWeAre;
