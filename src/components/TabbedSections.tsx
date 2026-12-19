import { useEffect, useState } from "react";
import Services from "@/components/Services";
import WhyMe from "@/components/WhyMe";
import Testimonials from "@/components/Testimonials";
import SoMe from "@/components/SoMe";

const TabbedSections = () => {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  useEffect(() => {
    // The anchor may have been hidden when the browser first tried to scroll.
    const frame = requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <>
      <div hidden={hash !== "#konsultationer" && hash !== "#event"}>
        <Services />
      </div>
      <div hidden={hash !== "#hvorfor-vaelge-mig"}>
        <WhyMe />
      </div>
      <div hidden={hash !== "#udtalelser"}>
        <Testimonials />
      </div>
      <div hidden={hash !== "#some"}>
        <SoMe />
      </div>
    </>
  );
};

export default TabbedSections;
