import Navigation from '@/components/ui/Navigation';
import Footer from '@/components/ui/Footer';
import HeroSection from '@/components/sections/HeroSection';
import CollectionsPreview from '@/components/sections/CollectionsPreview';
import BrandStory from '@/components/sections/BrandStory';
import FeaturedProducts from '@/components/sections/FeaturedProducts';
import Services from '@/components/sections/Services';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <CollectionsPreview />
      <BrandStory />
      <FeaturedProducts />
      <Services />
      <Footer />
    </main>
  );
}
