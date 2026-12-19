import { Reveal } from './Reveal';

interface Props {
  eyebrow: string;
  title: string;
  text?: string;
  align?: 'left' | 'center';
  id?: string;
}

export function SectionHeading({ eyebrow, title, text, align = 'center', id }: Props) {
  const center = align === 'center';
  return (
    <Reveal className={`mb-12 sm:mb-16 ${center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}>
      <p className="eyebrow">{eyebrow}</p>
      <div className={`gold-rule my-5 ${center ? 'mx-auto' : ''}`} />
      <h2 id={id} className="text-3xl font-bold uppercase leading-tight tracking-wide sm:text-4xl">
        {title}
      </h2>
      {text && <p className="mt-5 text-base leading-relaxed text-cream/65">{text}</p>}
    </Reveal>
  );
}
