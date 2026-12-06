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

// Fixed navbar is ~57px tall (measured). The tab bar is the container's first
// child, so aligning the container's top with the navbar's bottom puts the tab
// bar flush under the navbar and the section content right below it.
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
          const el = containerRef.current;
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

  const selectTab = (id: TabId) => {
    setActive(id);
    // Keep the URL in sync without triggering a native anchor jump.
    window.history.replaceState(null, "", `#${id}`);
    const el = containerRef.current;
    if (!el) return;
    const top =
      el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
  };

  return (
    <div ref={containerRef}>
      {/* Left-aligned tab bar, sticks just below the fixed navbar */}
      <div className="sticky top-[52px] z-40 bg-background/95 backdrop-blur-md border-y border-border/60">
        <div className="container mx-auto px-4">
          <div
            role="tablist"
            aria-label="Sektioner"
            className="flex w-full items-center gap-2 md:gap-4 overflow-x-auto whitespace-nowrap py-3"
          >
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active === t.id}
                onClick={() => selectTab(t.id)}
                className={
                  "font-body text-xs md:text-sm uppercase tracking-[0.18em] px-4 md:px-5 py-2 rounded-full border transition-all duration-300 " +
                  (active === t.id
                    ? "bg-primary text-primary-foreground border-primary shadow-md shadow-primary/20"
                    : "bg-transparent text-muted-foreground border-border hover:border-accent/60 hover:text-accent")
                }
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div role="tabpanel">
        <div hidden={active !== "konsultationer"}><Services /></div>
        <div hidden={active !== "hvorfor-vaelge-mig"}><WhyMe /></div>
        <div hidden={active !== "udtalelser"}><Testimonials /></div>
        <div hidden={active !== "some"}><SoMe /></div>
      </div>
    </div>
  );
};

export default TabbedSections;
