import ExpressInterest from "../components/ExpressInterest";
import FAQ from "../components/FAQ";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import WhatWeOffer from "../components/WhatWeOffer";
import WhoWeAre from "../components/WhoWeAre";
import WhyUs from "../components/WhyUs";

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhoWeAre />
        <WhatWeOffer />
        <WhyUs />
        <FAQ />
        <ExpressInterest />
      </main>
    </>
  );
}

export default HomePage;
