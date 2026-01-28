import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { HotelListing } from '@/components/HotelListing';
import { Footer } from '@/components/Footer';
import { FloatingPromo } from '@/components/FloatingPromo';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <HotelListing />
      </main>
      <Footer />
      <FloatingPromo />
    </div>
  );
};

export default Index;
