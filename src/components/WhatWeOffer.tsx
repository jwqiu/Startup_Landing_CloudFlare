import useSectionReveal from "../hooks/useSectionReveal";

const offers = [
  { title: "Primary offer placeholder", delay: "delay-0" },
  { title: "Secondary offer placeholder", delay: "delay-150" },
  { title: "Additional offer placeholder", delay: "delay-300" },
];

function WhatWeOffer() {
  const { sectionRef, isVisible } = useSectionReveal();

  return (
    <section className="min-h-screen bg-white px-7 pt-28 pb-16 text-neutral-800 lg:px-24 lg:pt-36 lg:pb-20" id="services" aria-labelledby="services-title" ref={sectionRef}>
      <div className="mb-14 max-w-3xl">
        <p className="mb-5 text-xs font-bold tracking-[0.16em] text-neutral-500 uppercase">Services</p>
        <h2 className="mb-5 text-4xl leading-none font-medium tracking-[-0.05em] sm:text-5xl lg:text-7xl" id="services-title">Present your main services or products here.</h2>
        <p className="max-w-xl leading-relaxed text-neutral-500">Use these cards to give visitors a quick overview of what they can get from your business.</p>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {offers.map((offer, index) => (
          <article
            className={`rounded-[18px] border border-neutral-300 bg-neutral-200 p-7 transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none lg:min-h-80 ${offer.delay} ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
            key={offer.title}
          >
            <span className="mb-7 block text-xs font-bold text-neutral-500">0{index + 1}</span>
            <div className="mb-7 h-28 rounded-xl bg-neutral-300" aria-hidden="true" />
            <h3 className="mb-2.5 text-xl font-bold">{offer.title}</h3>
            <p className="leading-relaxed text-neutral-500">Add a concise explanation of this offer, its scope, and who it is for.</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default WhatWeOffer;
