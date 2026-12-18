import { useState } from "react";

const navLinks = [
  { label: "Om mig", href: "#om-mig" },
  { label: "Konsultationer", href: "#konsultationer" },
  { label: "Event", href: "#event" },
  { label: "Hvorfor vælge mig", href: "#hvorfor-vaelge-mig" },
  { label: "Udtalelser", href: "#udtalelser" },
  { label: "Prisliste", href: "#priser" },
  { label: "Ledige tider", href: "#ledige-tider" },
  { label: "Kontakt", href: "#kontakt" },
  { label: "SoMe", href: "#some" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label="Hovedmenu" className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <a href="#" className="flex items-center gap-3">
          <span className="font-heading text-xl md:text-2xl font-light text-foreground tracking-wide">
            Velkommen
          </span>
        </a>

        {/* Desktop */}
        <ul className="hidden xl:flex items-center gap-4 whitespace-nowrap">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-body font-medium text-muted-foreground hover:text-accent transition-colors duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#kontakt"
              className="text-sm font-body font-medium bg-primary text-primary-foreground px-5 py-2.5 rounded-lg hover:bg-navy-light transition-colors duration-300"
            >
              Book en tid
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          className="xl:hidden flex items-center gap-3 text-primary bg-background border-2 border-primary/70 rounded-lg px-4 py-2 shadow-sm hover:bg-primary/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          onClick={() => setOpen(!open)}
          aria-label="Oversigt"
          aria-expanded={open}
          aria-controls="hovedmenu-links"
        >
          <span className="font-body text-base font-semibold">Oversigt</span>
          <svg aria-hidden="true" className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div id="hovedmenu-links" className="xl:hidden bg-background border-b border-border px-4 pb-4 max-h-[calc(100dvh-72px)] overflow-y-auto">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-body font-medium text-muted-foreground hover:text-accent transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#kontakt"
                onClick={() => setOpen(false)}
                className="inline-block text-sm font-body font-medium bg-primary text-primary-foreground px-5 py-2.5 rounded-lg"
              >
                Book en tid
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
