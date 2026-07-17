import { useEffect, useRef, useState } from "react";

function ExpressInterest() {
  const [showComingSoon, setShowComingSoon] = useState(false);
  const dismissTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (dismissTimer.current) window.clearTimeout(dismissTimer.current);
    };
  }, []);

  const showComingSoonMessage = () => {
    if (dismissTimer.current) window.clearTimeout(dismissTimer.current);

    setShowComingSoon(true);
    dismissTimer.current = window.setTimeout(() => {
      setShowComingSoon(false);
      dismissTimer.current = null;
    }, 3000);
  };

  return (
    <section className="grid min-h-screen grid-cols-1 items-center gap-12 bg-neutral-100 px-7 pt-28 pb-16 text-neutral-800 lg:grid-cols-2 lg:gap-24 lg:px-24 lg:pt-36 lg:pb-20" id="register-interest" aria-labelledby="register-interest-title">
      <div className="max-w-3xl">
        <p className="mb-5 text-xs font-bold tracking-[0.16em] text-neutral-500 uppercase">Register Interest</p>
        <h2 className="mb-5 text-4xl leading-none font-medium tracking-[-0.05em] sm:text-5xl lg:text-7xl" id="register-interest-title">Invite visitors to register their interest.</h2>
        <p className="mb-8 max-w-xl leading-relaxed text-neutral-500">Visitors can leave their contact information using the form. If you have any questions, you can also contact us directly.</p>
        <p className="max-w-xl text-lg leading-relaxed text-neutral-600">
          Email us at{" "}
          <a className="font-bold text-neutral-900 underline decoration-neutral-400 underline-offset-4 transition-colors hover:text-neutral-600" href="mailto:info@mybusiness.co.nz">
            info@mybusiness.co.nz
          </a>
        </p>
      </div>
      <form className="grid content-start gap-4 rounded-[18px] border border-neutral-400 bg-neutral-200 p-7" onSubmit={(event) => { event.preventDefault(); showComingSoonMessage(); }}>
        <label className="grid gap-2 text-sm font-bold">Name<input className="min-h-13 rounded-[10px] border border-neutral-300 bg-neutral-50 px-4 placeholder:font-normal placeholder:text-neutral-400 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-neutral-500" type="text" name="name" placeholder="Your name" /></label>
        <label className="grid gap-2 text-sm font-bold">Email<input className="min-h-13 rounded-[10px] border border-neutral-300 bg-neutral-50 px-4 placeholder:font-normal placeholder:text-neutral-400 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-neutral-500" type="email" name="email" placeholder="you@example.com" /></label>
        <label className="grid gap-2 text-sm font-bold">Phone<input className="min-h-13 rounded-[10px] border border-neutral-300 bg-neutral-50 px-4 placeholder:font-normal placeholder:text-neutral-400 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-neutral-500" type="tel" name="phone" placeholder="Your phone number" /></label>
        <label className="grid gap-2 text-sm font-bold">Message<textarea className="min-h-32 resize-y rounded-[10px] border border-neutral-300 bg-neutral-50 p-4 placeholder:font-normal placeholder:text-neutral-400 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-neutral-500" name="message" placeholder="Tell us what you are interested in" /></label>
        <button className="mt-1 min-h-13 cursor-pointer rounded-full border border-neutral-800 bg-neutral-800 px-6 font-bold text-white transition hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-neutral-500" type="submit">Register interest</button>
        <p className="m-0 text-xs leading-relaxed text-neutral-500">Placeholder privacy and consent message. This form is not connected to a backend yet.</p>
      </form>
      {showComingSoon && (
        <div className="pointer-events-none fixed inset-0 z-[100] grid place-items-center px-6" role="status" aria-live="polite">
          <div className="max-w-md rounded-2xl border border-neutral-200 bg-white/90 px-8 py-6 text-center text-base font-normal text-neutral-700 shadow-2xl shadow-black/15 backdrop-blur-lg">
            Coming soon — online registration will be available shortly.
          </div>
        </div>
      )}
    </section>
  );
}

export default ExpressInterest;
