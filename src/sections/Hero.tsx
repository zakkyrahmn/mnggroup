import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-[100svh] flex items-center pt-20 overflow-hidden bg-black">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-near-black/80 via-transparent to-near-black z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=3544&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat opacity-50 scale-105 animate-[slow-pan_30s_ease-in-out_infinite_alternate]" />

        {/* Subtle grid overlay */}
        <div className="absolute inset-0 z-10 opacity-20"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
      </div>

      <div className="w-full mx-auto px-6 md:px-12 relative z-20">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <Reveal delay={0.2} direction="up">
            <p className="text-gold font-heading tracking-[0.2em] text-sm uppercase mb-6 font-medium">
              One Group. Multiple Possibilities.
            </p>
          </Reveal>

          <Reveal delay={0.4} direction="up">
            <h1 className="text-fluid-hero font-bold text-white mb-8">
              MNG Group
            </h1>
          </Reveal>

          <Reveal delay={0.6} direction="up">
            <p className="text-lg md:text-2xl text-white/70 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
              Growing Together, Thriving Together
            </p>
          </Reveal>

          <Reveal delay={0.8} direction="up">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => document.getElementById('divisions')?.scrollIntoView({ behavior: 'smooth' })}>
                Explore Our Divisions
              </Button>
              <Button size="lg" variant="secondary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                Contact Us
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
