import { PortfolioData } from "@/lib/types";

const WHATSAPP = "5588999382994";
const wa = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

export const portfolioData: PortfolioData = {
    meta: {
        title: "mvdev | Atendente de IA no WhatsApp e sistemas sob medida",
        description: "Messias Vasconcelos (mvdev) cria atendentes de IA no WhatsApp que respondem na hora, agendam e chamam sua equipe quando precisa, além de sistemas sob medida para empresas em todo o Brasil.",
        url: "https://mvdevfullstack.dev.br",
    },
    header: {
        brandName: "mvdevfullstack",
        navItems: [
            { id: 'servicos', label: 'Serviços' },
            { id: 'demos', label: 'Demonstrações' },
            { id: 'como-funciona', label: 'Como funciona' },
            { id: 'projetos', label: 'Projetos' },
            { id: 'faq', label: 'Perguntas' },
            { id: 'contato', label: 'Contato' }
        ],
        cta: {
            text: "Pedir demonstração",
            link: wa("Olá, Messias! Vi seu site e quero ver uma demonstração do atendente de IA no WhatsApp para o meu negócio."),
        },
    },
    hero: {
        eyebrow: "Atendimento com IA para empresas que vendem pelo WhatsApp",
        headline: {
            line1: "Seu cliente chama às 22h.",
            line2: "Quem responde?",
            line3: "A IA responde. Sua equipe fecha.",
        },
        subheadline: "Eu configuro um atendente de IA no seu WhatsApp que responde na hora, agenda, confirma horários e passa um resumo para sua equipe quando o assunto pede gente de verdade. Sem trocar seu número e sem robô frio falando com seu cliente.",
        ctaButtons: {
            primary: {
                text: "Ver uma demonstração de 3 minutos",
                link: wa("Olá, Messias! Quero ver a demonstração de 3 minutos do atendente de IA no WhatsApp."),
            },
            secondary: {
                text: "Como funciona",
                scrollTo: "como-funciona"
            }
        },
        trustPoints: [
            "Resposta em segundos, 24h",
            "Agenda e confirma sozinho",
            "Chama sua equipe na urgência",
        ],
        chatDemo: {
            title: "Exemplo: urgência odontológica às 22h47",
            note: "Conversa ilustrativa, com dados fictícios, do fluxo que configuro no piloto.",
            messages: [
                { from: "cliente", time: "22:47", text: "Boa noite, estou com uma dor forte no dente desde a tarde. Vocês atendem emergência?" },
                { from: "ia", time: "22:47", text: "Boa noite! Sinto muito pela dor. Vou te ajudar agora. A dor é em qual lado? Você teve febre ou inchaço?" },
                { from: "cliente", time: "22:48", text: "Lado direito, sem febre. Está latejando." },
                { from: "ia", time: "22:48", text: "Entendi. Já avisei o plantão com o seu resumo. Enquanto isso, evite calor no local. O plantão te chama em instantes por aqui." },
                { from: "equipe", time: "22:51", text: "Olá, aqui é o plantão da clínica. Recebi seu caso. Podemos te atender às 23h30. Consegue vir?" },
            ],
        },
    },
    services: {
        title: "Como eu ajudo sua empresa",
        description: "Três frentes, um objetivo: tirar o trabalho repetitivo das costas da sua equipe e não deixar cliente esperando.",
        items: [
            {
                id: 1,
                icon: "message",
                title: "Atendente de IA no WhatsApp",
                audience: "Para clínicas, pet shops, hospitais veterinários e empresas de serviço que recebem cliente pelo WhatsApp.",
                description: "Um atendente configurado com as regras do seu negócio: responde preço e horário, agenda, confirma, lembra do compromisso e faz triagem antes de chamar sua equipe.",
                deliverables: [
                    "Resposta imediata fora do horário",
                    "Agendamento e confirmação automática",
                    "Triagem com resumo para a equipe",
                    "Passagem para humano em urgência ou dúvida sensível",
                ],
                ctaText: "Quero ver funcionando",
                ctaLink: wa("Olá, Messias! Quero ver o atendente de IA no WhatsApp funcionando para o meu negócio."),
                featured: true,
                badge: "Piloto com escopo fechado",
            },
            {
                id: 2,
                icon: "layout",
                title: "Sistemas sob medida",
                audience: "Para empresas que controlam a operação em planilha, caderno ou sistema que não serve mais.",
                description: "Sistemas web feitos para o seu processo real: gestão, controle financeiro, estoque, equipes e relatórios, com acesso pelo celular e pelo computador.",
                deliverables: [
                    "Levantamento do processo atual",
                    "Sistema web rápido e simples de usar",
                    "Treinamento da equipe no uso",
                    "Evolução contínua conforme a operação cresce",
                ],
                ctaText: "Conversar sobre meu sistema",
                ctaLink: wa("Olá, Messias! Quero conversar sobre um sistema sob medida para a minha empresa."),
            },
            {
                id: 3,
                icon: "workflow",
                title: "Automação de processos",
                audience: "Para quem perde horas por semana com tarefa manual repetitiva entre sistemas e planilhas.",
                description: "Automações que ligam suas ferramentas e executam o repetitivo sozinhas: avisos, relatórios, cadastros, cobranças e integrações com IA quando faz sentido.",
                deliverables: [
                    "Mapeamento do gargalo manual",
                    "Automação com registro do que foi feito",
                    "Alertas quando algo sai do esperado",
                    "Documentação simples para sua equipe",
                ],
                ctaText: "Mapear meu gargalo",
                ctaLink: wa("Olá, Messias! Quero mapear um processo manual da minha empresa para automatizar."),
            },
        ],
    },
    demos: {
        title: "Veja o atendimento funcionando",
        description: "Demonstrações curtas, com cenários fictícios, dos fluxos mais pedidos. Peça a do seu segmento e eu te mostro a conversa completa.",
        items: [
            {
                id: 1,
                segment: "Clínicas odontológicas",
                title: "Urgência de madrugada com triagem",
                scenario: "Paciente com dor chama às 2h da manhã. A IA acolhe, pergunta o essencial, classifica a urgência e avisa o plantão com resumo.",
                steps: ["Acolhimento imediato", "Perguntas de triagem", "Classificação da urgência", "Resumo para o plantão"],
                ctaLink: wa("Olá, Messias! Quero ver a demonstração de urgência odontológica de madrugada."),
            },
            {
                id: 2,
                segment: "Pet shops e clínicas veterinárias",
                title: "Banho, tosa e consulta sem fila no telefone",
                scenario: "Tutor agenda banho, recebe confirmação e lembrete. Se o caso é emergência, a IA reconhece e chama a equipe na hora.",
                steps: ["Agendamento guiado", "Confirmação automática", "Lembrete do horário", "Emergência direto para a equipe"],
                ctaLink: wa("Olá, Messias! Quero ver a demonstração para pet shop e clínica veterinária."),
            },
            {
                id: 3,
                segment: "Clínicas de estética",
                title: "Preço e avaliação sem improviso",
                scenario: "Cliente pergunta preço de procedimento. A IA responde o que pode, agenda a avaliação e não promete valor fechado sem avaliação.",
                steps: ["Resposta de preço com contexto", "Agendamento de avaliação", "Sem promessa indevida", "Resumo para a consultora"],
                ctaLink: wa("Olá, Messias! Quero ver a demonstração para clínica de estética."),
            },
        ],
        note: "As demonstrações usam negócios e conversas fictícias. Nenhum dado de cliente real é exposto.",
    },
    howItWorks: {
        title: "Como funciona o piloto",
        description: "Processo curto, com escopo fechado e você aprovando cada etapa. Nada entra no ar sem teste com a sua equipe.",
        steps: [
            {
                id: 1,
                title: "Conversa de 15 minutos",
                description: "Você me conta como o atendimento funciona hoje: horários, serviços, preços que podem ser ditos e o que nunca pode ser prometido.",
            },
            {
                id: 2,
                title: "Configuração com suas regras",
                description: "Eu configuro o atendente com o tom da sua empresa, sua agenda e suas regras de passagem para humano.",
            },
            {
                id: 3,
                title: "Teste com a equipe",
                description: "Sua equipe conversa com o atendente, aponta ajustes e valida as respostas antes de qualquer cliente ver.",
            },
            {
                id: 4,
                title: "No ar, com acompanhamento",
                description: "O atendente começa a responder e eu acompanho as primeiras conversas, ajustando o que for preciso.",
            },
        ],
        aiLimits: {
            doesTitle: "O que a IA faz bem",
            does: [
                "Responder na hora, a qualquer hora",
                "Agendar, confirmar e lembrar horários",
                "Responder preço e horário dentro das suas regras",
                "Fazer triagem e resumir a conversa para a equipe",
                "Chamar uma pessoa quando o caso pede",
            ],
            neverTitle: "O que ela nunca deve fazer",
            never: [
                "Diagnosticar ou receitar",
                "Passar preço fechado sem avaliação quando o caso exige avaliação",
                "Segurar uma urgência sem chamar gente de verdade",
                "Fingir ser humano quando o cliente pergunta",
                "Prometer o que sua empresa não cumpre",
            ],
        },
    },
    about: {
        title: "Quem constrói",
        paragraphs: [
            "Sou Messias Vasconcelos, desenvolvedor full-stack (mvdev), de Acaraú-CE, atendendo empresas de todo o Brasil de forma remota.",
            "Construo sistemas para negócios reais: gestão de pescados e embarcações, administração de obras, páginas de captação e automações com IA. Meu trabalho é transformar processo manual e atendimento sobrecarregado em sistema que funciona sozinho, com a equipe humana no comando das decisões.",
        ],
        subtitle: "Como eu trabalho",
        note: "Sem promessa milagrosa: escopo fechado, teste antes de ir ao ar, número só quando dá para comprovar e ajuste contínuo com base nas conversas reais do seu atendimento.",
        cards: [
            { id: 1, icon: "rocket", title: "IA com limite claro", description: "Automação configurada com regras do seu negócio e passagem para humano no momento certo." },
            { id: 2, icon: "briefcase", title: "Sistemas em uso real", description: "Experiência entregando sistemas comerciais para operações que não podem parar." },
            { id: 3, icon: "code", title: "Código limpo e simples", description: "Arquitetura organizada, fácil de manter e de evoluir sem refazer tudo." },
            { id: 4, icon: "award", title: "Resultado que dá para medir", description: "Tempo de resposta, agendamentos e conversas resolvidas acompanhados com você." }
        ]
    },
    skills: {
        title: "Tecnologia a serviço do resultado",
        description: "Você não precisa entender de tecnologia para contratar. Precisa saber o que cada peça resolve na sua empresa.",
        groups: [
            {
                id: 1,
                icon: "brain",
                title: "IA e automação",
                outcome: "Atendimento que responde, agenda e organiza sem depender de alguém grudado no celular.",
                tools: ["Agentes de IA", "WhatsApp Business", "OpenAI API", "n8n", "Automações sob medida"],
            },
            {
                id: 2,
                icon: "code",
                title: "Sistemas web",
                outcome: "Telas rápidas no celular e no computador, feitas para a rotina da sua equipe.",
                tools: ["Next.js", "React", "TypeScript", "TailwindCSS"],
            },
            {
                id: 3,
                icon: "server",
                title: "Servidor e dados",
                outcome: "Informação organizada, segura e disponível quando a operação precisa.",
                tools: ["Node.js", "Python", "PostgreSQL", "MySQL", "Supabase", "Firebase"],
            },
            {
                id: 4,
                icon: "cloud",
                title: "Publicação e suporte",
                outcome: "Sistema no ar com deploy controlado e acompanhamento depois da entrega.",
                tools: ["Vercel", "Docker", "GitHub", "CI/CD"],
            },
        ],
    },
    projects: {
        title: "Projetos reais",
        description: "Sistemas construídos para operações de verdade, descritos pelo problema que resolvem, sem número que não dê para sustentar.",
        projects: [
            {
                id: 1,
                title: 'SysPescados — gestão de pescados, despesas e fornecedores',
                problem: 'Sistema antigo em PHP/MySQL, com controle de estoque, despesas, fornecedores e contas a prazo limitado à operação antiga e dependente de backup manual.',
                solution: 'Refazimento completo em Next.js + Firebase (Firestore): pescados, despesas, fornecedores e contas a prazo no mesmo lugar, com acesso controlado por permissão de administrador e migração do histórico antigo do MySQL para o Firestore sem duplicar registros.',
                technologies: ['Next.js', 'React', 'Firebase', 'Firestore', 'Tailwind'],
                demoLink: '',
                codeLink: 'https://github.com/mmvdesigner?tab=repositories',
                imageUrl: '/projects/pescados.png',
                hint: 'admin platform for fishing business',
            },
            {
                id: 2,
                title: 'Gestão de obras civis',
                problem: 'Fechamento mensal de obras lento, com insumos, equipes e custos espalhados em planilhas diferentes.',
                solution: 'Sistema operacional para centralizar custos, equipes e insumos da obra, com fechamento organizado por período.',
                technologies: ['React', 'Node.js', 'Firebase'],
                demoLink: '',
                codeLink: 'https://github.com/mmvdesigner?tab=repositories',
                imageUrl: '/projects/obras.png',
                hint: 'construction management platform',
            },
            {
                id: 3,
                title: 'ForexJournal — diário de trading',
                problem: 'Operar sem registrar é repetir o mesmo erro sem perceber: o resultado aparece, mas a causa fica escondida.',
                solution: 'Diário feito para traders: registre suas operações, entenda seus resultados e construa consistência trade por trade, com os registros protegidos e vinculados à sua conta.',
                technologies: ['Next.js', 'React', 'Supabase', 'Recharts'],
                demoLink: '',
                codeLink: 'https://github.com/mmvdesigner?tab=repositories',
                imageUrl: '/projects/forex-journal.png',
                hint: 'trading journal login screen',
            },
            {
                id: 4,
                title: 'mvfinance — controle financeiro pessoal',
                problem: 'Controlar o dinheiro em planilha solta gera erro de cálculo e ninguém vê para onde o dinheiro vai no mês.',
                solution: 'App de finanças pessoais com registo manual e importação de CSV, dashboard com saldo, gastos e evolução mensal, assistente de IA que confirma antes de alterar qualquer dado e dados isolados por pessoa, com opção de partilhar o app com a família sem partilhar os lançamentos.',
                technologies: ['React', 'Vite', 'Supabase', 'Recharts'],
                demoLink: '',
                codeLink: 'https://github.com/mmvdesigner?tab=repositories',
                imageUrl: '/projects/mvfinance.png',
                hint: 'personal finance app login screen',
            },
        ],
        viewAllButtonText: "Ver repositórios no GitHub",
        viewAllButtonLink: "https://github.com/mmvdesigner?tab=repositories"
    },
    faq: {
        title: "Perguntas frequentes",
        description: "As dúvidas que todo dono de negócio faz antes de automatizar o atendimento.",
        items: [
            {
                id: 1,
                question: "Preciso trocar o número de WhatsApp da empresa?",
                answer: "Não. O atendente é configurado para trabalhar com o atendimento da sua empresa sem você perder seu número nem seu histórico de clientes. Na conversa inicial eu confirmo o caminho certo para o seu caso.",
            },
            {
                id: 2,
                question: "E se a IA responder algo errado?",
                answer: "Por isso existe o teste com a sua equipe antes de ir ao ar e o acompanhamento das primeiras conversas. Além disso, o atendente é configurado com limites: no que ele não tem certeza, ele chama uma pessoa em vez de inventar resposta.",
            },
            {
                id: 3,
                question: "A IA vai substituir minha equipe?",
                answer: "Não. Ela assume o repetitivo: responder horário, preço, agendar e confirmar. Sua equipe fica com o que gera venda e confiança: fechar, cuidar do cliente e resolver o caso difícil.",
            },
            {
                id: 4,
                question: "Quanto tempo leva para implantar?",
                answer: "O piloto é pensado para sair do papel em dias, não meses: conversa inicial, configuração, teste com a equipe e entrada no ar acompanhada. O prazo exato depende das regras e da agenda do seu negócio, e fica fechado na proposta.",
            },
            {
                id: 5,
                question: "Funciona para o meu tipo de negócio?",
                answer: "Se sua empresa recebe clientes pelo WhatsApp e perde venda por demora, fila ou falta de resposta fora do horário, provavelmente sim. Clínicas, pet shops, hospitais veterinários e empresas de serviço são os casos mais diretos. Na demonstração você vê o fluxo do seu segmento antes de decidir.",
            },
            {
                id: 6,
                question: "Quanto custa?",
                answer: "O piloto tem escopo fechado e preço apresentado na proposta, depois da conversa de 15 minutos e da demonstração. Você só decide depois de ver funcionando no seu cenário, sem compromisso.",
            },
        ],
    },
    contact: {
        title: "Vamos tirar seu cliente da espera?",
        description: "Me chama no WhatsApp, me conta como seu atendimento funciona hoje e eu te mostro a demonstração do seu segmento. Sem compromisso.",
        whatsapp: {
            title: "Caminho mais rápido: WhatsApp",
            description: "A mensagem já vai preenchida. É só enviar e eu respondo com a demonstração e os próximos passos.",
            buttonText: "Pedir demonstração no WhatsApp",
            link: wa("Olá, Messias! Vi seu site e quero ver a demonstração do atendente de IA no WhatsApp para o meu negócio."),
        },
        info: {
            title: "Outros canais",
            email: { label: "Email", address: "mvdevfullstack@gmail.com" },
            phone: { label: "WhatsApp", number: "+55 (88) 99938-2994" },
            location: { label: "Atendimento", value: "Remoto, todo o Brasil · Acaraú-CE" },
        },
        form: {
            fields: [
                { name: "nome", label: "Nome", type: "text", placeholder: "Seu nome" },
                { name: "email", label: "Email", type: "email", placeholder: "seuemail@exemplo.com" },
                { name: "subject", label: "Tipo de negócio", type: "text", placeholder: "Ex.: clínica odontológica, pet shop..." },
                { name: "mensagem", label: "Qual é a maior dor no seu atendimento hoje?", type: "textarea", placeholder: "Ex.: cliente chama fora do horário e ninguém responde..." },
            ],
            submitButtonText: "Enviar mensagem",
            success: {
                title: "Mensagem enviada!",
                message: "Obrigado pelo contato. Retorno em breve. Se for urgente, chama no WhatsApp."
            },
            privacyNote: "Seus dados são usados só para responder este contato. Nada é compartilhado com terceiros.",
        },
        tip: {
            title: "Para a conversa render",
            description: "Me conta três coisas: seu tipo de negócio, quantas mensagens recebe por dia no WhatsApp e onde o atendimento mais trava. Com isso eu já te mostro o fluxo certo."
        }
    },
    footer: {
        brandName: "mvdevfullstack",
        shortDescription: "Atendentes de IA no WhatsApp e sistemas sob medida para empresas que não querem deixar cliente esperando.",
        quickLinks: {
            title: "Navegação",
            links: [
                { href: "#servicos", label: "Serviços" },
                { href: "#demos", label: "Demonstrações" },
                { href: "#como-funciona", label: "Como funciona" },
                { href: "#projetos", label: "Projetos" },
                { href: "#contato", label: "Contato" },
            ]
        },
        socialLinks: {
            title: "Conecte-se",
            links: [
                { name: "instagram", url: "https://www.instagram.com/mvdevfullstack", label: "Instagram" },
                { name: "facebook", url: "https://www.facebook.com/profile.php?id=1549301851", label: "Facebook" },
                { name: "github", url: "https://github.com/mmvdesigner", label: "GitHub" },
                { name: "linkedin", url: "https://linkedin.com/in/messiasvasconcelos", label: "LinkedIn" }
            ]
        },
        copyright: "mvdevfullstack. Todos os direitos reservados."
    }
};
