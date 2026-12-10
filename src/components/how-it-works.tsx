import { CheckCircle2, XCircle } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export default function HowItWorks() {
  const { title, description, steps, aiLimits } = portfolioData.howItWorks;

  return (
    <section id="como-funciona" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">{description}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {steps.map((step) => (
            <div key={step.id} className="bg-card rounded-2xl border border-border/60 p-6">
              <span className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-primary text-white font-bold flex items-center justify-center mb-4">
                {step.id}
              </span>
              <h3 className="font-bold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-card rounded-2xl border border-emerald-500/25 p-7">
            <h3 className="text-lg font-bold text-foreground mb-4">{aiLimits.doesTitle}</h3>
            <ul className="space-y-3">
              {aiLimits.does.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90">
                  <CheckCircle2 size={17} className="text-emerald-400 mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-card rounded-2xl border border-rose-500/25 p-7">
            <h3 className="text-lg font-bold text-foreground mb-4">{aiLimits.neverTitle}</h3>
            <ul className="space-y-3">
              {aiLimits.never.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90">
                  <XCircle size={17} className="text-rose-400 mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
