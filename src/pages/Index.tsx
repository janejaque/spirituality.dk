import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TabbedSections from "@/components/TabbedSections";
import PriceList from "@/components/PriceList";
import LedigeTider from "@/components/LedigeTider";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <TabbedSections />
      <PriceList />
      <LedigeTider />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
