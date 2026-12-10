import Link from 'next/link';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { Button } from './ui/button';
import { portfolioData } from '@/data/portfolio';

export default function Demos() {
  const { title, description, items, note } = portfolioData.demos;

  return (
    <section id="demos" className="py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">{description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item) => (
            <article key={item.id} className="bg-card rounded-2xl border border-border/60 p-7 flex flex-col hover:border-primary/40 transition-colors">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-2">{item.segment}</p>
              <h3 className="text-lg font-bold text-foreground mb-3">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">{item.scenario}</p>
              <ol className="space-y-2 mb-7">
                {item.steps.map((step, i) => (
                  <li key={step} className="flex items-center gap-2.5 text-sm text-foreground/90">
                    <span className="w-5 h-5 rounded-full bg-primary/15 text-primary text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
              <Link href={item.ctaLink} target="_blank" rel="noopener noreferrer" className="mt-auto">
                <Button variant="outline" className="w-full">
                  <PlayCircle size={18} />
                  Pedir esta demonstração
                  <ArrowRight size={16} />
                </Button>
              </Link>
            </article>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-10">{note}</p>
      </div>
    </section>
  );
}
