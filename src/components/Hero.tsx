function Hero() {
  return (
    <section
      className="flex min-h-screen flex-col items-center justify-center bg-white px-7 py-32 text-center text-neutral-800 lg:px-24"
      id="home"
      aria-labelledby="hero-title"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center">
        <h1
          className="max-w-6xl text-[clamp(3.5rem,8vw,8.5rem)] leading-[0.9] font-medium tracking-[-0.07em]"
          id="hero-title"
        >
          A clear headline about your business goes here.
        </h1>
        <p className="mt-10 max-w-3xl text-lg leading-relaxed text-neutral-500 sm:text-xl lg:text-2xl">
          Add a concise subtitle explaining what your business does, who it helps, and why visitors should care.
        </p>
        <a
          className="mt-10 inline-flex min-h-14 items-center justify-center rounded-full border border-neutral-800 bg-neutral-800 px-8 font-bold text-white no-underline transition hover:-translate-y-0.5 hover:bg-neutral-700 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-neutral-500 motion-reduce:transition-none"
          href="#register-interest"
        >
          Register interest
        </a>
      </div>
    </section>
  );
}

export default Hero;
