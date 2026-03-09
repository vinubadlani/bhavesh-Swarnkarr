import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Results from './components/Results';
import Clinic from './components/Clinic';
import Reviews from './components/Reviews';
import Footer, { WhatsAppButton } from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Results />
        <Clinic />
        <Reviews />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;
