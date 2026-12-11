import Image from 'next/image';
import Link from 'next/link';
import { Code, Eye } from 'lucide-react';
import { Button } from './ui/button';
import { portfolioData } from '@/data/portfolio';

export default function Projects() {
  const { title, description, projects, viewAllButtonText, viewAllButtonLink } = portfolioData.projects;

  return (
    <section id="projetos" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">{description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <article
              key={project.id}
              className="bg-card rounded-xl overflow-hidden border border-border/50 transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] group flex flex-col"
            >
              <div className="relative h-48 overflow-hidden bg-secondary">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  width={800}
                  height={450}
                  data-ai-hint={project.hint}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold mb-3 text-foreground">{project.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                  <span className="font-semibold text-foreground">Problema: </span>{project.problem}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  <span className="font-semibold text-foreground">Solução: </span>{project.solution}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="bg-secondary text-sm text-muted-foreground px-3 py-1 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex gap-4">
                  <Link href={project.codeLink} target="_blank" rel="noopener noreferrer" className="flex-1">
                    <Button variant="secondary" className="w-full">
                      <Code />
                      Ver código
                    </Button>
                  </Link>
                  {project.demoLink && project.demoLink !== '#' && (
                    <Link href={project.demoLink} target="_blank" rel="noopener noreferrer" className="flex-1">
                      <Button className="w-full bg-gradient-to-r from-blue-500 to-primary">
                        <Eye />
                        Ver página
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className='text-center mt-16'>
          <Link href={viewAllButtonLink} target="_blank" rel="noopener noreferrer">
            <Button variant="outline">{viewAllButtonText}</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
