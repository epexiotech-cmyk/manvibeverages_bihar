import { AboutVision } from './components/AboutVision';
import { Bottle3D } from './components/Bottle3D';
import { DealershipCTA } from './components/DealershipCTA';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProductShowcase } from './components/ProductShowcase';
import { PurificationProcess } from './components/PurificationProcess';
import { WaterBottleCursor } from './components/WaterBottleCursor';
import { WhyChooseUs } from './components/WhyChooseUs';

export default function App() {
  return (
    <div className="min-h-screen bg-water-white text-slate-ink flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutVision />
        <PurificationProcess />
        <ProductShowcase />
        <WhyChooseUs />
        <DealershipCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <Bottle3D />
      <WaterBottleCursor />
    </div>
  );
}
