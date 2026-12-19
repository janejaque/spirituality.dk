import { render, screen, cleanup, act } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import TabbedSections from "@/components/TabbedSections";

vi.mock("@/components/Services", () => ({ default: () => <section>Tilbud og beskrivelser</section> }));
vi.mock("@/components/WhyMe", () => ({ default: () => <section>Hvorfor vælge mig</section> }));
vi.mock("@/components/Testimonials", () => ({ default: () => <section>Udtalelser</section> }));
vi.mock("@/components/SoMe", () => ({ default: () => <section>SoMe</section> }));

afterEach(() => { cleanup(); window.history.replaceState(null, "", "/"); });

it("hides menu-only sections before a visitor chooses one", () => {
  render(<TabbedSections />);
  for (const text of ["Tilbud og beskrivelser", "Hvorfor vælge mig", "Udtalelser", "SoMe"]) {
    expect(screen.getByText(text)).not.toBeVisible();
  }
});

it("opens only the selected section, including on direct links", () => {
  window.history.replaceState(null, "", "#hvorfor-vaelge-mig");
  render(<TabbedSections />);
  expect(screen.getByText("Hvorfor vælge mig")).toBeVisible();
  expect(screen.getByText("Tilbud og beskrivelser")).not.toBeVisible();
  expect(screen.getByText("Udtalelser")).not.toBeVisible();
  expect(screen.getByText("SoMe")).not.toBeVisible();

  act(() => {
    window.history.replaceState(null, "", "#some");
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  });
  expect(screen.getByText("SoMe")).toBeVisible();
  expect(screen.getByText("Hvorfor vælge mig")).not.toBeVisible();
});

it.each(["#konsultationer", "#event"])("opens service descriptions for %s", (hash) => {
  window.history.replaceState(null, "", hash);
  render(<TabbedSections />);
  expect(screen.getByText("Tilbud og beskrivelser")).toBeVisible();
  expect(screen.getByText("Hvorfor vælge mig")).not.toBeVisible();
});
