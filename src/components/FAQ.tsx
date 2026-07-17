const questions = [
  "A frequently asked question goes here?",
  "Another common customer question goes here?",
  "Add a question about your process or service here?",
  "Add a final important question here?",
  "Add a question about pricing or availability here?",
  "Add a question about timelines or next steps here?",
  "Add another helpful customer question here?",
];

function FAQ() {
  return (
    <section
      className="grid min-h-screen grid-cols-1 gap-12 bg-white px-7 pt-28 pb-16 text-neutral-800 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-24 lg:pt-36 lg:pb-20"
      id="faq"
      aria-labelledby="faq-title"
    >
      <div className="max-w-3xl">
        <p className="mb-5 text-xs font-bold tracking-[0.16em] text-neutral-500 uppercase">FAQ</p>
        <h2 className="mb-5 text-4xl leading-none font-medium tracking-[-0.05em] sm:text-5xl lg:text-7xl" id="faq-title">
          Answer the questions visitors ask most often.
        </h2>
        <p className="max-w-xl leading-relaxed text-neutral-500">
          Replace these placeholders with concise answers about your business, services, process, or availability.
        </p>
      </div>
      <div className="border-t border-neutral-300">
        {questions.map((question) => (
          <details className="border-b border-neutral-300" key={question}>
            <summary className="cursor-pointer py-6 font-bold focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-neutral-500">
              {question}
            </summary>
            <p className="m-0 max-w-2xl pr-8 pb-6 leading-relaxed text-neutral-500">
              Add a clear and helpful answer to this question here.
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default FAQ;
