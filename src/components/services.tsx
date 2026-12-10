import Link from 'next/link';
import { Check, LayoutDashboard, MessageCircle, Workflow } from 'lucide-react';
import { Button } from './ui/button';
import { portfolioData } from '@/data/portfolio';

const icons: { [key: string]: React.ReactNode } = {
    message: <MessageCircle size={26} />,
    layout: <LayoutDashboard size={26} />,
    workflow: <Workflow size={26} />,
};

export default function Services() {
  const { title, description, items } = portfolioData.services;

  return (
    <section id="servicos" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">{description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {items.map((item) => (
            <article
              key={item.id}
              className={
                item.featured
                  ? 'relative bg-card rounded-2xl border-2 border-primary/60 p-7 flex flex-col shadow-[0_0_40px_rgba(168,85,247,0.12)]'
                  : 'relative bg-card rounded-2xl border border-border/60 p-7 flex flex-col hover:border-primary/40 transition-colors'
              }
            >
              {item.badge && (
                <span className="absolute -top-3 left-6 bg-gradient-to-r from-blue-500 to-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {item.badge}
                </span>
              )}
              <div className="text-primary bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-5">
                {icons[item.icon]}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-primary/90 font-medium mb-3">{item.audience}</p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">{item.description}</p>
              <ul className="space-y-2.5 mb-7">
                {item.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-sm text-foreground/90">
                    <Check size={16} className="text-primary mt-0.5 shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
              <Link href={item.ctaLink} target="_blank" rel="noopener noreferrer" className="mt-auto">
                <Button className={item.featured ? 'w-full bg-gradient-to-r from-blue-500 to-primary text-white' : 'w-full'} variant={item.featured ? 'default' : 'secondary'}>
                  {item.ctaText}
                </Button>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
