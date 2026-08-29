import { Reveal } from '../components/Reveal';

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-near-black relative">
      <div className="w-full mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          
          {/* Left Column */}
          <div className="lg:col-span-5">
            <Reveal direction="right">
              <h2 className="text-fluid-h2 font-bold leading-tight mb-8">
                One Group. <br />
                <span className="text-white/50">Multiple Possibilities.</span>
              </h2>
              <div className="w-24 h-[1px] bg-gold mb-8" />
            </Reveal>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <Reveal direction="up" delay={0.2}>
              <p className="text-2xl md:text-3xl font-heading font-medium text-white mb-8 leading-snug">
                MNG Group is a multidisciplinary parent company that brings together creative, digital, gaming, and commercial businesses under one ecosystem.
              </p>
            </Reveal>
            
            <Reveal direction="up" delay={0.3}>
              <p className="text-lg text-white/60 leading-relaxed mb-16 max-w-2xl">
                By connecting different industries, capabilities, and communities, MNG Group creates opportunities through collaboration, innovation, and integrated services.
              </p>
            </Reveal>

            {/* Vision / Mission Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <Reveal direction="up" delay={0.4}>
                <div>
                  <h3 className="text-gold font-heading text-sm uppercase tracking-widest mb-4">Vision</h3>
                  <ul className="space-y-3">
                    {[
                      "Become the leading integrated digital and commercial ecosystem.",
                      "Drive sustainable growth across media, gaming, and technology.",
                      "Foster a connected network that empowers creators and businesses.",
                      "Pioneer innovative solutions for the modern digital landscape.",
                      "Build a lasting legacy of excellence and collaboration."
                    ].map((item, idx) => (
                      <li key={idx} className="text-white/80 leading-relaxed flex items-start gap-3 text-sm">
                        <span className="w-1.5 h-1.5 bg-white/30 rounded-full mt-2 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal direction="up" delay={0.5}>
                <div>
                  <h3 className="text-gold font-heading text-sm uppercase tracking-widest mb-4">Mission</h3>
                  <ul className="space-y-3">
                    {[
                      "Deliver innovative and reliable solutions.",
                      "Build strong communities and business relationships.",
                      "Empower creative and digital industries.",
                      "Create sustainable value through collaboration.",
                      "Continuously develop technology and business capabilities."
                    ].map((item, idx) => (
                      <li key={idx} className="text-white/80 leading-relaxed flex items-start gap-3 text-sm">
                        <span className="w-1.5 h-1.5 bg-white/30 rounded-full mt-2 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};
