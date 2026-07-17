function WhoWeAre() {
  return (
    <section className="grid min-h-screen scroll-mt-20 grid-cols-1 items-center gap-12 bg-neutral-100 px-7 py-18 text-neutral-800 lg:scroll-mt-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 lg:p-24" id="who-we-are" aria-labelledby="who-we-are-title">
      <div className="group aspect-4/3" aria-hidden="true">
        <div className="grid h-full scale-95 place-items-center rounded-[20px] border border-neutral-300 bg-neutral-300 text-xs font-bold tracking-[0.13em] text-neutral-500 uppercase opacity-0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none [@media(hover:none)]:scale-100 [@media(hover:none)]:opacity-100">
          About visual placeholder
        </div>
      </div>
      <div className="max-w-3xl">
        <p className="mb-5 text-xs font-bold tracking-[0.16em] text-neutral-500 uppercase">Who we are</p>
        <h2 className="mb-6 text-4xl leading-none font-medium tracking-[-0.05em] sm:text-5xl lg:text-7xl" id="who-we-are-title">Introduce your business and the people behind it.</h2>
        <p className="mb-5 max-w-xl text-lg leading-relaxed text-neutral-500">Use this section to explain your background, purpose, and the problem that inspired your business.</p>
        <p className="max-w-xl leading-relaxed text-neutral-500">Add another short paragraph about your values, experience, location, or the customers you serve.</p>
      </div>
    </section>
  );
}

export default WhoWeAre;
