function Hero() {
  return (
    <section
      className="grid min-h-[calc(100vh-80px)] scroll-mt-20 grid-cols-1 items-center gap-12 bg-white px-7 py-14 text-neutral-800 lg:min-h-[calc(100vh-96px)] lg:scroll-mt-24 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20 lg:p-24"
      id="home"
      aria-labelledby="hero-title"
    >
      <div className="max-w-3xl">
        <p className="mb-5 text-xs font-bold tracking-[0.16em] text-neutral-500 uppercase">Your business name</p>
        <h1 className="text-5xl leading-[0.98] font-medium tracking-[-0.06em] sm:text-6xl lg:text-8xl" id="hero-title">
          A clear headline about your business goes here.
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-neutral-500">
          Add a short introduction explaining what your business does and who it helps. Replace this placeholder when your final copy is ready.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a className="inline-flex min-h-13 items-center justify-center rounded-full border border-neutral-800 bg-neutral-800 px-6 font-bold text-white no-underline transition hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-neutral-500 max-sm:w-full" href="#express-interest">
            Express interest
          </a>
        </div>
      </div>
      <div className="group aspect-4/3 lg:aspect-4/5" aria-hidden="true">
        <div className="grid h-full scale-95 place-items-center rounded-[20px] border border-neutral-300 bg-neutral-300 text-xs font-bold tracking-[0.13em] text-neutral-500 uppercase opacity-0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none [@media(hover:none)]:scale-100 [@media(hover:none)]:opacity-100">
          Hero visual placeholder
        </div>
      </div>
    </section>
  );
}

export default Hero;
