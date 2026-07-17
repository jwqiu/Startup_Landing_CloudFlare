import { useState } from "react";

function ExpressInterest() {
  const [showEmail, setShowEmail] = useState(false);

  return (
    <section className="grid min-h-screen scroll-mt-20 grid-cols-1 items-center gap-12 bg-neutral-100 px-7 py-18 text-neutral-800 lg:scroll-mt-24 lg:grid-cols-2 lg:gap-24 lg:p-24" id="express-interest" aria-labelledby="express-interest-title">
      <div className="max-w-3xl">
        <p className="mb-5 text-xs font-bold tracking-[0.16em] text-neutral-500 uppercase">Express interest</p>
        <h2 className="mb-5 text-4xl leading-none font-medium tracking-[-0.05em] sm:text-5xl lg:text-7xl" id="express-interest-title">Invite visitors to take the next step.</h2>
        <p className="mb-8 max-w-xl leading-relaxed text-neutral-500">Visitors can leave their contact information or view your business email and send a message directly.</p>
        <button className="min-h-13 cursor-pointer rounded-full border border-neutral-800 bg-transparent px-6 font-bold transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-neutral-500" type="button" onClick={() => setShowEmail((visible) => !visible)} aria-expanded={showEmail} aria-controls="business-email">
          View business email
        </button>
        <div className="mt-4 min-h-13" aria-live="polite">
          {showEmail && (
            <p className="w-fit rounded-xl border border-neutral-400 bg-white/50 px-4 py-3 text-neutral-600" id="business-email">
              Send a message to <strong className="text-neutral-800">info@mybusiness.co.nz</strong>
            </p>
          )}
        </div>
      </div>
      <form className="grid content-start gap-4 rounded-[18px] border border-neutral-400 bg-neutral-200 p-7" onSubmit={(event) => event.preventDefault()}>
        <label className="grid gap-2 text-sm font-bold">Name<input className="min-h-13 rounded-[10px] border border-neutral-300 bg-neutral-50 px-4 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-neutral-500" type="text" name="name" placeholder="Your name" /></label>
        <label className="grid gap-2 text-sm font-bold">Email<input className="min-h-13 rounded-[10px] border border-neutral-300 bg-neutral-50 px-4 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-neutral-500" type="email" name="email" placeholder="you@example.com" /></label>
        <label className="grid gap-2 text-sm font-bold">Message<textarea className="min-h-32 resize-y rounded-[10px] border border-neutral-300 bg-neutral-50 p-4 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-neutral-500" name="message" placeholder="Tell us what you are interested in" /></label>
        <button className="mt-1 min-h-13 cursor-pointer rounded-full border border-neutral-800 bg-neutral-800 px-6 font-bold text-white transition hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-neutral-500" type="submit">Leave my contact details</button>
        <p className="m-0 text-xs leading-relaxed text-neutral-500">Placeholder privacy and consent message. This form is not connected to a backend yet.</p>
      </form>
    </section>
  );
}

export default ExpressInterest;
