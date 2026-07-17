const offers = ["Primary offer placeholder", "Secondary offer placeholder", "Additional offer placeholder"];

function WhatWeOffer() {
  return (
    <section className="min-h-screen scroll-mt-20 bg-white px-7 py-18 text-neutral-800 lg:scroll-mt-24 lg:p-24" id="what-we-offer" aria-labelledby="what-we-offer-title">
      <div className="mb-14 max-w-3xl">
        <p className="mb-5 text-xs font-bold tracking-[0.16em] text-neutral-500 uppercase">What we offer</p>
        <h2 className="mb-5 text-4xl leading-none font-medium tracking-[-0.05em] sm:text-5xl lg:text-7xl" id="what-we-offer-title">Present your main services or products here.</h2>
        <p className="max-w-xl leading-relaxed text-neutral-500">Use these cards to give visitors a quick overview of what they can get from your business.</p>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {offers.map((offer, index) => (
          <article className="group rounded-[18px] border border-neutral-300 bg-neutral-200 p-7 lg:min-h-80" key={offer}>
            <span className="mb-7 block text-xs font-bold text-neutral-500">0{index + 1}</span>
            <div className="mb-7 h-28 scale-95 rounded-xl bg-neutral-300 opacity-0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none [@media(hover:none)]:scale-100 [@media(hover:none)]:opacity-100" aria-hidden="true" />
            <h3 className="mb-2.5 text-xl font-bold">{offer}</h3>
            <p className="leading-relaxed text-neutral-500">Add a concise explanation of this offer, its scope, and who it is for.</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default WhatWeOffer;
