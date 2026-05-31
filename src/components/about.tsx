import Image from 'next/image';
import { portfolioData } from '@/data/portfolio';
import { Award, Briefcase, Code, Rocket } from 'lucide-react';

const icons: { [key: string]: React.ReactNode } = {
    award: <Award size={24} />,
    briefcase: <Briefcase size={24} />,
    code: <Code size={24} />,
    rocket: <Rocket size={24} />,
};

const AboutCard = ({ icon, title, description }: { icon: string, title: string, description: string }) => (
    <div className="bg-card p-5 rounded-xl border border-border/80 flex items-start gap-4 hover:border-primary/40 hover:shadow-[0_0_20px_rgba(168,85,247,0.08)] transition-all duration-300">
        <div className="text-primary mt-1 bg-primary/10 p-2.5 rounded-lg">{icons[icon]}</div>
        <div>
            <h4 className="font-bold text-foreground mb-1">{title}</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>
    </div>
);

export default function About() {
  const { title, paragraphs, subtitle, note, cards } = portfolioData.about;
  return (
    <section id="sobre" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Column 1: Profile Photo & Text */}
            <div className="lg:col-span-7 space-y-8">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
                    {/* Avatar Wrapper with glow effect */}
                    <div className="relative group flex-shrink-0">
                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-primary to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative w-44 h-44 rounded-2xl overflow-hidden border border-border bg-card">
                            <Image 
                                src="/messias.png" 
                                alt="Messias Vasconcelos"
                                width={176}
                                height={176}
                                priority
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                    </div>
                    
                    {/* Bio Text */}
                    <div className="space-y-4 text-center sm:text-left">
                        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">{title}</h2>
                        {paragraphs.map((p, i) => (
                          <p key={i} className="text-muted-foreground text-base leading-relaxed max-w-xl">
                            {p}
                          </p>
                        ))}
                    </div>
                </div>
                
                {/* Work Philosophy / Note Highlight */}
                <div className="bg-secondary/40 border border-border/60 p-6 rounded-2xl relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-blue-500 to-primary"></div>
                    <h3 className="text-lg font-bold text-foreground mb-2 flex items-center gap-2">
                        ✨ {subtitle}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                        {note}
                    </p>
                </div>
            </div>
            
            {/* Column 2: Highlight Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
                {cards.map((card) => (
                    <AboutCard 
                        key={card.id}
                        icon={card.icon}
                        title={card.title}
                        description={card.description}
                    />
                ))}
            </div>
            
        </div>
      </div>
    </section>
  );
}
