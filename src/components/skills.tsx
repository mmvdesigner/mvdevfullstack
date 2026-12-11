import { Brain, Cloud, Code, Server } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

const icons: { [key: string]: React.ReactNode } = {
    brain: <Brain size={24} className="text-primary" />,
    code: <Code size={24} className="text-primary" />,
    server: <Server size={24} className="text-primary" />,
    cloud: <Cloud size={24} className="text-primary" />,
};

export default function Skills() {
  const { title, description, groups } = portfolioData.skills;

  return (
    <section id="habilidades" className="py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">{description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {groups.map((group) => (
            <div key={group.id} className="bg-card border border-border/60 rounded-2xl p-7">
              <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                {icons[group.icon]} {group.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">{group.outcome}</p>
              <div className="flex flex-wrap gap-2.5">
                {group.tools.map((tool) => (
                  <span key={tool} className="bg-secondary border border-border/60 px-3.5 py-1.5 rounded-full text-sm text-foreground font-medium">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
