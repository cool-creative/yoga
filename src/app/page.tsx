import Header from '../components/Header';
import Hero from '@/components/Hero';
import HealthyPartner from '@/components/HealthyPartner';
import Classes from '@/components/Classes';
import Programs from '@/components/Programs';
import CTA from '@/components/CTA';
import Community from '@/components/Community';
import Footer from '@/components/Footer';
import FAQ from '@/components/FAQ';

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flex: 1 }}>
        <Hero />
        <HealthyPartner />
        <Classes />
        <Programs />
        <CTA />
        <Community />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
