import { useEffect, useRef, useState } from "react";
import Services from "@/components/Services";
import WhyMe from "@/components/WhyMe";
import Testimonials from "@/components/Testimonials";
import SoMe from "@/components/SoMe";

type TabId = "konsultationer" | "hvorfor-vaelge-mig" | "udtalelser" | "some";

const tabs: { id: TabId; label: string }[] = [
  { id: "konsultationer", label: "Konsultationer & events" },
  { id: "hvorfor-vaelge-mig", label: "Hvorfor vælge mig" },
  { id: "udtalelser", label: "Udtalelser" },
  { id: "some", label: "SoMe" },
];

// Leave room for the single fixed main menu when following section links.
const NAV_OFFSET = 57;

const TabbedSections = () => {
  const [active, setActive] = useState<TabId>("konsultationer");
  const containerRef = useRef<HTMLDivElement>(null);

  // Follow navbar/hash links (#konsultationer, #hvorfor-vaelge-mig, #udtalelser)
  useEffect(() => {
    const syncFromHash = () => {
      const raw = window.location.hash.replace("#", "");
      // The event block lives inside the "Konsultationer & events" tab.
      const hash = (raw === "event" ? "konsultationer" : raw) as TabId;
      if (!tabs.some((t) => t.id === hash)) return;
      setActive(hash);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const el = document.getElementById(raw) ?? containerRef.current;
          if (!el) return;
          const top =
            el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
          window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
        })
      );
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  return (
    <div ref={containerRef}>
      <div>
        <div hidden={active !== "konsultationer"}><Services /></div>
        <div hidden={active !== "hvorfor-vaelge-mig"}><WhyMe /></div>
        <div hidden={active !== "udtalelser"}><Testimonials /></div>
        <div hidden={active !== "some"}><SoMe /></div>
      </div>
    </div>
  );
};

export default TabbedSections;
