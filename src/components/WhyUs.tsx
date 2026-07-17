const reasons = ["Reason to choose us one", "Reason to choose us two", "Reason to choose us three", "Reason to choose us four"];

function WhyUs() {
  return (
    <section className="grid min-h-screen scroll-mt-20 grid-cols-1 gap-12 bg-neutral-100 px-7 py-18 text-neutral-800 lg:scroll-mt-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:p-24" id="why-us" aria-labelledby="why-us-title">
      <div className="max-w-3xl">
        <p className="mb-5 text-xs font-bold tracking-[0.16em] text-neutral-500 uppercase">Why us</p>
        <h2 className="mb-5 text-4xl leading-none font-medium tracking-[-0.05em] sm:text-5xl lg:text-7xl" id="why-us-title">Explain why visitors should choose your business.</h2>
        <p className="max-w-xl leading-relaxed text-neutral-500">Replace these placeholders with your strongest differentiators, proof points, or customer benefits.</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {reasons.map((reason) => (
          <article className="group rounded-[18px] border border-neutral-300 bg-neutral-200 p-7 sm:min-h-56" key={reason}>
            <div className="mb-8 h-14 w-14 scale-95 rounded-xl bg-neutral-300 opacity-0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none [@media(hover:none)]:scale-100 [@media(hover:none)]:opacity-100" aria-hidden="true" />
            <h3 className="mb-2.5 text-xl font-bold">{reason}</h3>
            <p className="leading-relaxed text-neutral-500">Add a short supporting statement or proof point here.</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default WhyUs;
