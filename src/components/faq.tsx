import { ChevronDown } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export default function Faq() {
  const { title, description, items } = portfolioData.faq;

  return (
    <section id="faq" className="py-20">
      <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">{description}</p>
        </div>

        <div className="space-y-3">
          {items.map((item) => (
            <details key={item.id} className="group bg-card border border-border/60 rounded-xl px-6 py-4 open:border-primary/40">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown size={20} className="text-primary shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="text-sm text-muted-foreground leading-relaxed mt-3">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
