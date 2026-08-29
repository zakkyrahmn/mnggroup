import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';
import { Mail, Phone, MapPin } from 'lucide-react';

const contactItems = [
  {
    icon: Mail,
    label: 'Business Inquiries',
    value: 'mnggroup.id@gmail.com',
  },
  {
    icon: Phone,
    label: 'Direct Contact',
    value: '+62 851-8334-1110',
  },
  {
    icon: MapPin,
    label: 'Office',
    value: 'SURABAYA | YOGYAKARTA',
  },
];

export const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-black border-t border-white/5 relative overflow-hidden">
      <div className="w-full max-w-6xl mx-auto px-6 md:px-12 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left column: heading + CTA, centered as a block */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <Reveal direction="up">
              <h2 className="text-fluid-h2 font-bold leading-normal mb-6">
                MNG <br />
                <span className="text-white/50">Group</span>
              </h2>
            </Reveal>

            <Reveal direction="up" delay={0.2}>
              <p className="text-lg md:text-xl text-white/70 max-w-md font-light leading-relaxed mb-10">
                Whether you're looking for a business partnership, collaboration, technology solution, gaming ecosystem, or commercial opportunity, we'd love to hear from you.
              </p>
            </Reveal>

            <Reveal direction="up" delay={0.4}>
              <Button size="lg" className="w-full sm:w-auto">
                Get in Touch
              </Button>
            </Reveal>
          </div>

          {/* Right column: contact info, evenly spaced and vertically centered */}
          <div className="flex flex-col justify-center gap-6 w-full lg:pl-12 lg:border-l border-white/10">
            {contactItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.label} direction="left" delay={0.3 + index * 0.1}>
                  <div className="group flex items-center gap-6 cursor-pointer p-4 -m-4 rounded-lg hover:bg-white/[0.03] transition-colors duration-300">
                    <div className="w-12 h-12 bg-near-black border border-white/10 flex items-center justify-center shrink-0 rounded-md group-hover:border-gold transition-colors duration-300">
                      <Icon className="text-white/50 group-hover:text-gold transition-colors duration-300" size={20} />
                    </div>
                    <div className="flex flex-col justify-center">
                      <h4 className="text-white font-medium mb-1 leading-tight">{item.label}</h4>
                      <p className="text-white/50 text-sm group-hover:text-white transition-colors duration-300 leading-tight">
                        {item.value}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

      </div>

      {/* Decorative large text */}
      <div className="absolute -bottom-10 -right-10 text-[10rem] md:text-[15rem] font-heading font-bold text-white/5 whitespace-nowrap pointer-events-none select-none z-0">
        MNG
      </div>
    </section>
  );
};