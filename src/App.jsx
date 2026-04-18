import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import SmileGallery from './components/SmileGallery';
import Testimonials from './components/Testimonials';
import MeetDentist from './components/MeetDentist';
import Insurance from './components/Insurance';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import MobileBottomCTA from './components/MobileBottomCTA';

function App() {
  return (
    <div className="font-sans antialiased text-slate-800 bg-white min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <TrustBar />
        <Services />
        <WhyChooseUs />
        <SmileGallery />
        <Testimonials />
        <MeetDentist />
        <Insurance />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <MobileBottomCTA />
    </div>
  );
}

export default App;
