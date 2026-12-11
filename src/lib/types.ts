
export interface PortfolioData {
    meta: {
        title: string;
        description: string;
        url: string;
    };
    header: {
        brandName: string;
        navItems: {
            id: string;
            label: string;
        }[];
        cta: {
            text: string;
            link: string;
        };
    };
    hero: {
        eyebrow: string;
        headline: {
            line1: string;
            line2: string;
            line3: string;
        };
        subheadline: string;
        ctaButtons: {
            primary: {
                text: string;
                link: string;
            };
            secondary: {
                text: string;
                scrollTo: string;
            };
        };
        trustPoints: string[];
        chatDemo: {
            title: string;
            note: string;
            messages: {
                from: "cliente" | "ia" | "equipe";
                time: string;
                text: string;
            }[];
        };
    };
    services: {
        title: string;
        description: string;
        items: {
            id: number;
            icon: string;
            title: string;
            audience: string;
            description: string;
            deliverables: string[];
            ctaText: string;
            ctaLink: string;
            featured?: boolean;
            badge?: string;
        }[];
    };
    demos: {
        title: string;
        description: string;
        items: {
            id: number;
            segment: string;
            title: string;
            scenario: string;
            steps: string[];
            ctaLink: string;
        }[];
        note: string;
    };
    howItWorks: {
        title: string;
        description: string;
        steps: {
            id: number;
            title: string;
            description: string;
        }[];
        aiLimits: {
            doesTitle: string;
            does: string[];
            neverTitle: string;
            never: string[];
        };
    };
    about: {
        title: string;
        paragraphs: string[];
        subtitle: string;
        note: string;
        cards: {
            id: number;
            icon: string;
            title: string;
            description: string;
        }[];
    };
    skills: {
        title: string;
        description: string;
        groups: {
            id: number;
            icon: string;
            title: string;
            outcome: string;
            tools: string[];
        }[];
    };
    projects: {
        title: string;
        description: string;
        projects: {
            id: number;
            title: string;
            problem: string;
            solution: string;
            technologies: string[];
            demoLink: string;
            codeLink: string;
            imageUrl: string;
            hint: string;
        }[];
        viewAllButtonText: string;
        viewAllButtonLink: string;
    };
    faq: {
        title: string;
        description: string;
        items: {
            id: number;
            question: string;
            answer: string;
        }[];
    };
    contact: {
        title: string;
        description: string;
        whatsapp: {
            title: string;
            description: string;
            buttonText: string;
            link: string;
        };
        info: {
            title: string;
            email: {
                label: string;
                address: string;
            };
            phone: {
                label: string;
                number: string;
            };
            location: {
                label: string;
                value: string;
            };
        };
        form: {
            fields: {
                name: string;
                label: string;
                type: string;
                placeholder: string;
            }[];
            submitButtonText: string;
            success: {
                title: string;
                message: string;
            };
            privacyNote: string;
        };
        tip: {
            title: string;
            description: string;
        };
    };
    footer: {
        brandName: string;
        shortDescription: string;
        quickLinks: {
            title: string;
            links: {
                href: string;
                label: string;
            }[];
        };
        socialLinks: {
            title: string;
            links: {
                name: string;
                url: string;
                label: string;
            }[];
        };
        copyright: string;
    };
}
