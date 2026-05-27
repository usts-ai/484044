import Header from "../components/Header";
import Hero from "../components/Hero";
import FeatureCards from "../components/FeatureCards";
import VoiceOrderSection from "../components/VoiceOrderSection";
import CatalogSection from "../components/CatalogSection";
import InvoiceSection from "../components/InvoiceSection";
import WorkflowSection from "../components/WorkflowSection";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <FeatureCards />
        <VoiceOrderSection />
        <CatalogSection />
        <InvoiceSection />
        <WorkflowSection />
      </main>
      <Footer />
    </div>
  );
}
