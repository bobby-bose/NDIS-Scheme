import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import QuickLinksSection from '../components/QuickLinksSection';
import FeatureSection from '../components/FeatureSection';
import ServicesSection from '../components/ServicesSection';
import StatsSection from '../components/StatsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <QuickLinksSection />
        <FeatureSection />
        <ServicesSection />
        <StatsSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}
