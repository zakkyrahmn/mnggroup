import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { DivisionsSection } from './sections/DivisionsSection';
import { Partner } from './sections/Partner';

function App() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-gold selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <About />
        <DivisionsSection />
        <Partner />
      </main>
      <Footer />
    </div>
  );
}

export default App;
