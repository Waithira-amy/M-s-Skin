import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CollectionSection from "@/components/CollectionSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#FFFDF9] text-[#1F1A17]">
      <Navbar />
      <HeroSection />
      <CollectionSection />
      <AboutSection />
      <ContactSection />
      <FloatingWhatsApp />
    </main>
  );
}