import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ImageCTA from '@/components/ImageCTA';
import Academics from '@/components/Academics';
import AUBGToday from '@/components/AUBGToday';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <ImageCTA />
        <Academics />
        <AUBGToday />
      </main>
      <Footer />
    </div>
  );
}
