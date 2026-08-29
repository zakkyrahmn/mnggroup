import { SectionHeader } from '../components/SectionHeader';
import { DivisionCard } from '../components/DivisionCard';
import { divisions } from '../data/divisions';
import { Reveal } from '../components/Reveal';

export const DivisionsSection = () => {
  return (
    <section id="divisions" className="py-24 md:py-32 bg-black relative border-t border-white/5">
      <div className="w-full mx-auto px-6 md:px-12">
        <SectionHeader 
          heading="Our Divisions"
          subheading="Three divisions. One integrated ecosystem."
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-8">
          {divisions.map((division, idx) => (
            <Reveal key={division.number} delay={idx * 0.15} direction="up">
              <DivisionCard {...division} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
