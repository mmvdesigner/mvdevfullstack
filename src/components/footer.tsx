import { Facebook, Github, Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';
import { portfolioData } from '@/data/portfolio';

const socialIcons: { [key: string]: React.ReactNode } = {
    instagram: <Instagram size={20} />,
    facebook: <Facebook size={20} />,
    github: <Github size={20} />,
    linkedin: <Linkedin size={20} />,
};

export default function Footer() {
  const { brandName, shortDescription, quickLinks, socialLinks, copyright } = portfolioData.footer;

  return (
    <footer className="bg-card border-t border-border py-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid md:grid-cols-3 gap-8 text-muted-foreground">
            <div>
                <Link href="/" className="text-xl font-bold text-foreground flex items-center space-x-2 mb-4">
                    <span className='text-primary'>{'<'}</span>
                    <span>{brandName}</span>
                    <span className='text-primary'>{'/>'}</span>
                </Link>
                <p className="text-sm leading-relaxed">{shortDescription}</p>
            </div>
            <div>
                <h4 className="font-semibold text-foreground mb-4">{quickLinks.title}</h4>
                <ul className="space-y-2 text-sm">
                    {quickLinks.links.map(link => (
                      <li key={link.href}><Link href={link.href} className="hover:text-primary transition-colors">{link.label}</Link></li>
                    ))}
                </ul>
            </div>
            <div>
                <h4 className="font-semibold text-foreground mb-4">{socialLinks.title}</h4>
                <div className="flex flex-wrap gap-3">
                    {socialLinks.links.map(link => (
                        <Link
                          key={link.name}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={link.label}
                          title={link.label}
                          className="w-10 h-10 rounded-lg bg-secondary border border-border/60 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                        >
                            {socialIcons[link.name]}
                        </Link>
                    ))}
                </div>
                <p className="text-sm mt-4">Atendimento remoto para todo o Brasil.</p>
            </div>
        </div>
        <div className="text-center text-sm text-muted-foreground border-t border-border mt-8 pt-6">
            © {new Date().getFullYear()} {copyright}
        </div>
      </div>
    </footer>
  );
}
