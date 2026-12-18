import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import TabbedSections from "@/components/TabbedSections";

vi.mock("@/components/Services", () => ({ default: () => <section>Tilbud og beskrivelser</section> }));
vi.mock("@/components/WhyMe", () => ({ default: () => <section>Hvorfor vælge mig</section> }));
vi.mock("@/components/Testimonials", () => ({ default: () => <section>Udtalelser</section> }));
vi.mock("@/components/SoMe", () => ({ default: () => <section>SoMe</section> }));

afterEach(() => { cleanup(); window.history.replaceState(null, "", "/"); });

it("keeps all descriptions visible even when another section is selected", () => {
  window.history.replaceState(null, "", "#hvorfor-vaelge-mig");
  render(<TabbedSections />);
  for (const text of ["Tilbud og beskrivelser", "Hvorfor vælge mig", "Udtalelser", "SoMe"]) {
    expect(screen.getByText(text)).toBeVisible();
  }
});
