import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';
import { ArrowDown, ArrowRight } from 'lucide-react';

export const Partner = () => {
  return (
    <section id="partner" className="py-24 md:py-32 bg-near-black relative overflow-hidden">
      <div className="w-full mx-auto px-6 md:px-12">
        <SectionHeader
          heading="Strategic Technology Partnership"
          alignment="center"
        />

        <div className="mt-16 md:mt-24">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 relative">

            {/* MNG Group Side */}
            <Reveal direction="right" delay={0.1}>
              <div className="flex flex-col items-center">
                <span className="text-xl md:text-3xl font-heading font-bold tracking-widest text-white/50 mb-4">
                  MNG GROUP
                </span>
                <span className="text-xs uppercase tracking-[0.3em] text-white/30">Parent Company</span>
              </div>
            </Reveal>

            {/* Connector */}
            <Reveal direction="none" delay={0.3}>
              <div className="flex flex-col md:flex-row items-center justify-center text-gold/50 opacity-50 relative z-10">
                <ArrowDown className="md:hidden animate-bounce" size={32} />
                <ArrowRight className="hidden md:block animate-pulse" size={48} strokeWidth={1} />
                <span className="absolute md:-top-8 text-[10px] uppercase tracking-widest text-gold whitespace-nowrap bg-near-black px-2 py-1 border border-gold/20">
                  Strategic Partnership
                </span>
              </div>
            </Reveal>

            {/* Fourkeys Tech Side */}
            <Reveal direction="left" delay={0.2}>
              <div className="flex flex-col items-center">
                <span className="text-2xl md:text-4xl font-heading font-bold tracking-tight text-white mb-4">
                  FOURKEYS.TECH
                </span>
                <span className="text-xs uppercase tracking-[0.3em] text-gold">Technology Partner</span>
              </div>
            </Reveal>

          </div>

          <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
            <Reveal direction="up" delay={0.4}>
              <div>
                <p className="text-xl md:text-2xl font-light text-white/80 leading-relaxed mb-8">
                  Fourkeys Tech is MNG Group's strategic technology partner, supporting the ecosystem through professional digital and technology solutions.
                </p>
                <p className="text-sm uppercase tracking-widest text-gold font-medium">
                  Technology, creativity, and business working together.
                </p>
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.5}>
              <div className="bg-black/50 border border-white/5 p-8 md:p-10 rounded-sm">
                <h4 className="font-heading text-lg text-white mb-6">Partner Capabilities</h4>
                <ul className="space-y-4">
                  {[
                    "Website Development",
                    "Mobile Application Development",
                    "UI/UX & Graphic Design",
                    "IT Solutions",
                    "Digital Product Development"
                  ].map((service, idx) => (
                    <li key={idx} className="flex items-center gap-4 text-white/70 text-sm">
                      <span className="w-1.5 h-1.5 bg-gold rounded-sm shrink-0" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};
