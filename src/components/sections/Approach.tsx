import { principles } from '../../data/approach';
import { Reveal } from '../ui/Reveal';
import { Section, type SectionEntryProps } from '../ui/Section';

export function Approach({ index, tone }: SectionEntryProps) {
  return (
    <Section
      id="approach"
      index={index}
      tone={tone}
      eyebrow="Engineering approach"
      title="How I *build* software"
      description="Principles I work by and keep getting better at — the habits behind the code."
    >
      <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {principles.map(({ title, description, icon: Icon }, i) => (
          <li key={title} className="bg-bg">
            <Reveal delay={(i % 4) * 0.05} className="h-full p-6 transition-colors duration-200 hover:bg-surface">
              <span className="mb-4 grid size-11 place-items-center rounded-full bg-band-sand">
                <Icon aria-hidden="true" className="size-5 text-accent-soft" />
              </span>
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
            </Reveal>
          </li>
        ))}
        {/* Seven principles: one filler cell keeps the 2- and 4-column grids even. */}
        <li aria-hidden="true" className="hidden bg-bg sm:block" />
      </ul>
    </Section>
  );
}
