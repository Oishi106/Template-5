import { Reveal } from './Reveal';

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Reveal>
        <span className="inline-block rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
          {title.split(' ').map((word, i) => (
            <span key={i} className={i === title.split(' ').length - 1 ? 'gradient-text' : ''}>
              {word}{' '}
            </span>
          ))}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
