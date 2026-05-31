import { PortfolioData } from "@/lib/types";

export const portfolioData: PortfolioData = {
    meta: {
        title: "Messias Vasconcelos | Desenvolvedor Full Stack & Especialista em Automações de IA",
        description: "Desenvolvedor Full Stack e Especialista em Automações e Agentes de IA focado em eliminar trabalho manual e otimizar processos.",
    },
    header: {
        brandName: "mvdevfullstack",
        navItems: [
            { id: 'sobre', label: 'Sobre' },
            { id: 'habilidades', label: 'Habilidades' },
            { id: 'projetos', label: 'Projetos' },
            { id: 'contato', label: 'Contato' }
        ]
    },
    hero: {
        headline: {
            line1: "Desenvolvo",
            line2: "sistemas,",
            line3: "automações",
            line4: "e agentes de IA."
        },
        subheadline: "Especialista em construir soluções inteligentes, sistemas escaláveis e agentes autônomos que eliminam o trabalho manual e trazem eficiência operacional mensurável para empresas.",
        ctaButtons: {
            primary: {
                text: "Fale comigo sobre seu projeto",
                link: "https://wa.me/5588999382994?text=Olá,%20vi%20seu%20portfólio%20e%20gostaria%20de%20conversar%20sobre%20automações%20e%20sistemas."
            },
            secondary: {
                text: "Ver Projetos",
                scrollTo: "projetos"
            }
        },
        codeBlock: {
            fileName: "portfolio.tsx",
            variable: "developer",
            name: "Messias Vasconcelos",
            skills: ["IA & Agentes", "TypeScript", "React", "Node.js"],
            passion: "Eliminar trabalho manual"
        }
    },
    about: {
        title: "Sobre Mim",
        paragraphs: [
            "Sou desenvolvedor full-stack focado em impulsionar a produtividade de empresas através de sistemas web de alta performance, automações de processos de ponta a ponta e sistemas autônomos baseados em IA.",
            "Minha abordagem combina o domínio técnico de ponta em React, Node.js e Python com o desenvolvimento de fluxos inteligentes e agentes de IA (AI Agents). Foco em desenhar e implementar soluções sob medida que geram eficiência real, redução de custos e retorno financeiro perceptível para o seu negócio."
        ],
        subtitle: "Minha Filosofia de Trabalho",
        note: "Desenvolvo softwares robustos, resilientes e escaláveis, sempre com foco em código limpo, arquitetura sólida e alta performance.",
        cards: [
            { id: 1, icon: "rocket", title: "IA & Automação", description: "Desenvolvimento de agentes inteligentes e automações integradas com LLMs." },
            { id: 2, icon: "briefcase", title: "Projetos Reais", description: "Experiência prática entregando sistemas comerciais robustos em produção." },
            { id: 3, icon: "code", title: "Código Limpo", description: "Arquitetura semântica, modular e de altíssimo desempenho para o seu negócio." },
            { id: 4, icon: "award", title: "Retorno Mensurável", description: "Soluções projetadas sob medida para economizar tempo e otimizar recursos." }
        ]
    },
    skills: {
        title: "Habilidades & Tecnologias",
        description: "Dominando as tecnologias mais modernas de desenvolvimento web e inteligência artificial para construir o futuro dos negócios",
        categories: {
            frontend: {
                title: "Frontend",
                skills: [
                    { id: 1, name: 'React', level: '90%' },
                    { id: 2, name: 'TypeScript', level: '88%' },
                    { id: 3, name: 'Next.js', level: '95%' },
                    { id: 4, name: 'TailwindCSS', level: '90%' },
                    { id: 5, name: 'HTML5', level: '95%' },
                    { id: 6, name: 'CSS3', level: '92%' }
                ]
            },
            backend: {
                title: "Backend",
                skills: [
                    { id: 1, name: 'Node.js', level: '88%' },
                    { id: 2, name: 'Express', level: '85%' },
                    { id: 3, name: 'PostgreSQL', level: '80%' },
                    { id: 4, name: 'MySQL', level: '80%' },
                    { id: 5, name: 'Python', level: '82%' },
                    { id: 6, name: 'PHP', level: '75%' }
                ]
            },
            devops: {
                title: "Ferramentas & DevOps",
                tools: ['Git', 'Docker', 'AWS', 'Vercel', 'CI/CD']
            },
            ai_automation: {
                title: "Inteligência Artificial & Automação",
                tools: ['Genkit', 'LangGraph', 'AI Agents', 'OpenAI API', 'n8n', 'Automação de Processos']
            }
        }
    },
    projects: {
        title: "Projetos em Destaque",
        description: "Uma seleção de sistemas reais, automações avançadas e inteligência artificial aplicados para gerar resultados práticos.",
        projects: [
            {
                id: 1,
                title: 'QuantMind - Sistema de Trading Autônomo com Agentes de IA',
                description: 'Sistema inovador e 100% autônomo baseado em agentes inteligentes (Oracle, Sentinel, Sigma, Hermes) que analisam sentimentos do mercado, tomam decisões baseadas em tendências complexas e executam ordens com 0 intervenção humana.',
                technologies: ['Genkit', 'Python', 'React', 'Supabase', 'Alpaca API'],
                demoLink: '',
                codeLink: 'https://github.com/mmvdesigner/quantmind-trading-agents',
                imageUrl: '/quant_mind.png',
                hint: 'AI trading agents platform',
            },
            {
                id: 2,
                title: 'Gerenciamento de Obras Civis',
                description: 'Sistema operacional completo que simplifica a gestão de construções, reduzindo em 35% o tempo de fechamento mensal e otimizando o controle financeiro de insumos e equipes.',
                technologies: ['React', 'Node.js', 'Firebase',],
                demoLink: '',
                codeLink: 'https://github.com/mmvdesigner?tab=repositories',
                imageUrl: 'https://i.ibb.co/ynhs66mz/screencapture-lider.png',
                hint: 'admin platform',
            },
            {
                id: 3,
                title: 'Loteamento Moradas Acaraú',
                description: 'Landing page de alta performance otimizada para SEO e conversão, responsável por gerar mais de 150 leads qualificados e impulsionar vendas reais de lotes na região.',
                technologies: ['Next.js', 'Firebase', 'E-mailjs', 'Tailwind'],
                demoLink: 'https://moradasacarau.clebertonsilvacorretor.com.br/',
                codeLink: 'https://github.com/mmvdesigner?tab=repositories',
                imageUrl: 'https://i.ibb.co/SDmyDm96/screencapture-moradasacarau-home.png',
                hint: 'landpage',
            },
            {
                id: 4,
                title: 'SysZmPescados',
                description: 'Plataforma administrativa robusta para a gestão inteligente de pescados e embarcações comerciais, reduzindo perdas operacionais e otimizando o controle de estoque em 20%.',
                technologies: ['PHP', 'MySQL', 'CodeIgniter'],
                demoLink: '',
                codeLink: 'https://github.com/mmvdesigner?tab=repositories',
                imageUrl: 'https://i.ibb.co/TM0JjRg2/screencapture-syszmpescados.png',
                hint: 'admin platform',
            },
        ],
        viewAllButtonText: "Ver todos os projetos",
        viewAllButtonLink: "https://github.com/mmvdesigner?tab=repositories"
    },
    experience: {
        title: "Experiência Profissional",
        description: "Mais de 5 anos construindo soluções inovadoras e liderando projetos de alta complexidade.",
        experiences: [
            {
                id: 1,
                company: 'FreelanceHub',
                position: 'Desenvolvedor Freelancer',
                period: 'Jan 2019 - Mai 2020',
                location: 'Trabalho Remoto',
                employmentType: 'Freelancer',
                description: 'Desenvolvimento de soluções personalizadas para pequenas e médias empresas. Foco em e-commerce e automação de processos.',
                achievements: {
                    title: 'Principais Conquistas:',
                    items: [
                        'Completou 40+ projetos freelance',
                        'Avaliação média 4.9/5 em plataformas',
                        'Desenvolveu 8 lojas online',
                        'Automação que economizou 200h/mês'
                    ]
                },
                technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL']
            },
            {
                id: 2,
                company: 'StartupX',
                position: 'Full Stack Developer',
                period: 'Mar 2021 - Dez 2022',
                location: 'Rio de Janeiro, RJ',
                employmentType: 'Híbrido',
                description: 'Desenvolvimento de plataforma SaaS completa desde o MVP até a escala de 10k+ usuários. Foco em performance e experiência do usuário.',
                achievements: {
                    title: 'Principais Conquistas:',
                    items: [
                        'Desenvolveu MVP em 3 meses',
                        'Escalou aplicação para 10k+ usuários',
                        'Reduziu tempo de carregamento em 60%',
                        'Implementou sistema de pagamentos'
                    ]
                },
                technologies: ['Next.js', 'PostgreSQL', 'Stripe', 'Vercel', 'Redis']
            },
            {
                id: 3,
                company: 'Tech Innovation Labs',
                position: 'Senior Full Stack Developer',
                period: 'Jan 2023 - Presente',
                location: 'São Paulo, SP',
                employmentType: 'Remoto',
                description: 'Liderando o desenvolvimento de aplicações web modernas com React 18 e Node.js. Responsável pela arquitetura de microserviços e implementação de CI/CD.',
                achievements: {
                    title: 'Principais Conquistas:',
                    items: [
                        'Aumentou performance das aplicações em 40%',
                        'Liderou equipe de 5 desenvolvedores',
                        'Implementou testes automatizados (95% cobertura)',
                        'Migrou arquitetura para microserviços'
                    ]
                },
                technologies: ['React', 'TypeScript', 'Node.js', 'AWS', 'Docker', 'GraphQL']
            },
        ]
    },
    contact: {
        title: "Vamos Trabalhar Juntos",
        description: "Pronto para automatizar processos e desenvolver sistemas inteligentes na sua empresa? Vamos conversar.",
        info: {
            title: "Entre em Contato",
            email: { label: "Email", address: "mvdevfullstack@gmail.com" },
            phone: { label: "Telefone", number: "+55 (88) 99938-2994" },
            location: { label: "Localização", value: "Acaraú-CE, Brasil" },
        },
        form: {
            fields: [
                { name: "nome", label: "Nome", type: "text", placeholder: "Seu nome completo" },
                { name: "email", label: "Email", type: "email", placeholder: "seuemail@exemplo.com" },
                { name: "subject", label: "Assunto", type: "text", placeholder: "Assunto da mensagem" },
                { name: "mensagem", label: "Sua mensagem", type: "textarea", placeholder: "Conte-me como posso ajudar..." },
            ],
            submitButtonText: "Enviar Mensagem",
            success: {
                title: "Mensagem Enviada!",
                message: "Obrigado por entrar em contato. Retornarei em breve!"
            }
        },
        tip: {
            title: "Dica Rápida",
            description: "Diga-me quais processos manuais ou repetitivos estão consumindo tempo na sua empresa para que eu possa propor a automação ou IA ideal."
        }
    },
    footer: {
        brandName: "mvdevfullstack",
        shortDescription: "Desenvolvedor Full Stack & Especialista em Automações de IA focado em impulsionar eficiência.",
        quickLinks: {
            title: "Links Rápidos",
            links: [
                { href: "#sobre", label: "Sobre" },
                { href: "#habilidades", label: "Habilidades" },
                { href: "#projetos", label: "Projetos" },
                { href: "#contato", label: "Contato" },
            ]
        },
        socialLinks: {
            title: "Conecte-se",
            links: [
                { name: "github", url: "https://github.com/mmvdesigner" },
                { name: "linkedin", url: "https://linkedin.com/in/messiasvasconcelos" }
            ]
        },
        copyright: "mvdevfullstack. Todos os direitos reservados."
    }
};