import useSectionReveal from "../hooks/useSectionReveal";

const reasons = [
  { title: "Reason to choose us one", delay: "delay-0" },
  { title: "Reason to choose us two", delay: "delay-150" },
  { title: "Reason to choose us three", delay: "delay-300" },
  { title: "Reason to choose us four", delay: "delay-[450ms]" },
];

function WhyUs() {
  const { sectionRef, isVisible } = useSectionReveal();

  return (
    <section className="grid min-h-screen grid-cols-1 gap-12 bg-neutral-100 px-7 pt-28 pb-16 text-neutral-800 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-24 lg:pt-36 lg:pb-20" id="why-choose-us" aria-labelledby="why-choose-us-title" ref={sectionRef}>
      <div className="max-w-3xl">
        <p className="mb-5 text-xs font-bold tracking-[0.16em] text-neutral-500 uppercase">Why Choose Us</p>
        <h2 className="mb-5 text-4xl leading-none font-medium tracking-[-0.05em] sm:text-5xl lg:text-7xl" id="why-choose-us-title">Explain why visitors should choose your business.</h2>
        <p className="max-w-xl leading-relaxed text-neutral-500">Replace these placeholders with your strongest differentiators, proof points, or customer benefits.</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {reasons.map((reason) => (
          <article
            className={`rounded-[18px] border border-neutral-300 bg-neutral-200 p-7 transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:min-h-56 ${reason.delay} ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
            key={reason.title}
          >
            <div className="mb-8 h-14 w-14 rounded-xl bg-neutral-300" aria-hidden="true" />
            <h3 className="mb-2.5 text-xl font-bold">{reason.title}</h3>
            <p className="leading-relaxed text-neutral-500">Add a short supporting statement or proof point here.</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default WhyUs;
