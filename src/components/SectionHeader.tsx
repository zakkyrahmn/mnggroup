import { Reveal } from './Reveal';

interface SectionHeaderProps {
  heading: string;
  subheading?: string;
  alignment?: 'left' | 'center';
}

export const SectionHeader = ({ heading, subheading, alignment = 'left' }: SectionHeaderProps) => {
  return (
    <div className={`mb-16 md:mb-24 flex flex-col ${alignment === 'center' ? 'items-center text-center' : 'items-start text-left'}`}>
      <Reveal direction="up">
        <h2 className="text-fluid-h2 font-bold mb-6">{heading}</h2>
      </Reveal>
      
      {subheading && (
        <Reveal direction="up" delay={0.1}>
          <p className="text-xl md:text-2xl text-white/70 max-w-2xl font-light">
            {subheading}
          </p>
        </Reveal>
      )}
      
      <Reveal direction="up" delay={0.2}>
        <div className={`h-[1px] w-24 bg-gold mt-12 ${alignment === 'center' ? 'mx-auto' : ''}`} />
      </Reveal>
    </div>
  );
};
