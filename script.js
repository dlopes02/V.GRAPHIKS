(function () {
    "use strict";

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function attachImgFallback(img) {
        if (!img || img.dataset.fbBound) return;
        img.dataset.fbBound = "1";
        img.addEventListener("error", () => {
            const src = img.getAttribute("src") || "";
            if (src.startsWith("public/images/")) {
                img.src = "/images/" + src.slice("public/images/".length);
            } else if (src.startsWith("/images/")) {
                img.src = "public/images/" + src.slice("/images/".length);
            }
        });
    }

    document.querySelectorAll("img").forEach(attachImgFallback);

    function resolveImg(path) {
        return path;
    }

    let activeLanguage = localStorage.getItem("site-language") || "pt";
    if (activeLanguage !== "pt" && activeLanguage !== "en") {
        activeLanguage = "pt";
    }

    const i18n = {
        pt: {
            pageTitle: "V.GRAPHIKS — Design Gráfico, Branding & Consultoria de IA em Lisboa",
            pageDescription: "V.GRAPHIKS é um estúdio independente de design gráfico e consultoria de Inteligência Artificial em Lisboa: branding, logótipos, web design, virtual staging imobiliário com IA, formação de equipas e workflows automatizados.",
            skipToContent: "Saltar para o conteúdo",
            menuLabel: "MENU",
            menuClose: "FECHAR",
            dockHome: "Início",
            drawerNavLabel: "NAVEGAÇÃO",
            navProjects: "Trabalhos",
            navServices: "Serviços",
            navAbout: "Sobre",
            navFaq: "FAQ",
            navCta: "Iniciar projeto",
            heroToplineLeft: "ESTÚDIO DE DESIGN & CONSULTORIA DE IA",
            heroToplineRight: "LISBOA, PORTUGAL",
            heroAvail: "Disponível para novos projetos",
            heroLine1: "Design",
            heroLine2: "que fala",
            stageCaption: "FORMA. COR. INTELIGÊNCIA.",
            heroKicker: "Branding. Websites. Social Media. Serviços & Consultoria de IA.",
            heroMetaLocKey: "BASE",
            heroMetaScopeKey: "ÂMBITO",
            heroMetaScopeVal: "PORTUGAL & INTERNACIONAL",
            heroDesc: "Da identidade visual à edição de imagem com IA e automação de workflows. Criamos marcas, websites, virtual staging imobiliário e soluções práticas de Inteligência Artificial.",
            heroWorkLink: "Explorar trabalhos",
            heroContactLink: "Falar sobre uma ideia",
            introLabel: "A FORMA COMO VEMOS",
            introFoot: "DESIGN + ESTRATÉGIA + CONSULTORIA DE IA",
            introPart1: "Uma boa ideia merece uma identidade à altura. Moldamos o que torna a tua marca ",
            introEmphasis: "diferente",
            introPart2: " — no papel, no ecrã e com Inteligência Artificial.",
            introLink: "Por dentro do estúdio",
            projectsLabel: "PORTFÓLIO",
            projectsHeading1: "Trabalho",
            projectsHeading2: "com voz própria.",
            projectsMetaCount: "08 CASOS · 06 ARQUIVO",
            projectsAside: "Identidades, experiências digitais e sistemas de IA. Cada projeto, uma linguagem distinta.",
            countSingular: "projeto",
            countPlural: "projetos",
            filterAll: "Todos",
            filterBranding: "Branding",
            filterDigital: "Web & Digital",
            filterAi: "IA & Automação",
            filterIllustration: "Ilustração",
            viewGallery: "Galeria",
            viewIndex: "Índice",
            tagConcept: "Conceptual",
            tagAiProject: "Projeto IA",
            cursorView: "VER ↗",
            mussulandaCoverLabel: "IDENTIDADE / LUANDA",
            mussulandaTag1: "Cliente real",
            mussulandaTag2: "Logótipo",
            mussulandaTitle: "Mussulanda — Uma marca em movimento",
            mussulandaDesc: "Um símbolo para quem vive junto ao mar. Design de logótipo para uma marca de passeios em Luanda.",
            mussulandaProofVal: "Design de logótipo.",
            forestCoverLabel: "ARQUITETURA / EXPERIÊNCIA 3D",
            forestTag2: "WebGL · Arquitetura",
            forestTitle: "FOREST — Arquitetura enraizada",
            forestDesc: "Uma floresta interativa, uma casa de madeira modelada em 3D e uma experiência editorial sobre construção consciente.",
            forestProofVal: "Identidade, website e experiência 3D.",
            lisboaFoot: "VIRTUAL STAGING · IMOBILIÁRIA",
            lisboaTag2: "Edição Imobiliária",
            lisboaTitle: "LISBOA LIVING — Virtual Staging & Luz IA",
            lisboaDesc: "Edição de imagem com IA para imobiliárias: transformar divisões vazias e luz plana em anúncios prontos a publicar.",
            lisboaProofVal: "Pipeline de virtual staging e visualizador Antes/Depois.",
            kairosEyebrow: "CONSULTORIA DE IA & AUTOMAÇÃO",
            kairosTag2: "Empresas & Workflows",
            kairosTitle: "KAIROS OPS — Consultoria & Automação IA",
            kairosDesc: "Consultoria de IA, formação prática de equipas e workflows inteligentes para reduzir trabalho repetitivo em email, CRM e documentos.",
            kairosProofVal: "Estratégia de IA, capacitação e três workflows ilustrativos.",
            formaCoverLabel: "ARQUITETURA / PRECISÃO",
            formaTag2: "Conceito Interativo",
            formaTitle: "FORMA — Arquitetura & Construção",
            formaDesc: "Arquitetura e construção de luxo. Direção industrial, fotografia conceptual e precisão material.",
            formaProofVal: "Website e imagética arquitetónica conceptual.",
            lexoraCoverLabel: "DIREÇÃO DIGITAL",
            lexoraKicker: "ADVOCACIA EMPRESARIAL",
            lexoraSub: "Ao lado de quem faz acontecer.",
            lexoraTag2: "Direção Digital",
            lexoraTitle: "LEXORA — Advocacia Empresarial",
            lexoraDesc: "Conceito de website para sociedade de advogados: áreas de prática, abordagem e contacto estruturados para leitura imediata.",
            lexoraProofVal: "Identidade e website conceptual.",
            voltaTag2: "Reservas",
            voltaTitle: "VOLTA — Lisboa ao seu ritmo",
            voltaDesc: "Marca de tours privados que transforma as colinas, miradouros e ruas de Lisboa numa experiência leve e luminosa.",
            voltaProofVal: "Identidade, landing page e ecrã de reservas.",
            overseasCoverLabel: "MAR / TERRA / AR · 3D INTERATIVO",
            overseasTag2: "Website · 3D Interativo",
            overseasTitle: "OVERSEAS — Global Freight",
            overseasDesc: "Website de logística internacional com modelos 3D interativos, mapa de rotas mundiais e planeamento de cargas.",
            overseasProofVal: "Identidade, website responsivo, frota 3D e mapa interativo.",
            archiveLabel: "ARQUIVO DE ESTÚDIO (2023–2024)",
            servicesLabel: "SERVIÇOS",
            servicesHeading1: "Da ideia",
            servicesHeading2: "à expressão.",
            servicesAside: "O que podemos construir juntos — do design gráfico à Inteligência Artificial aplicada ao negócio.",
            svcTabAll: "Todos (08)",
            svcTabDesign: "Design & Marca",
            svcTabAi: "Inteligência Artificial",
            s1Title: "Branding & Identidade",
            s1Desc: "Logótipos, cor, tipografia e um sistema visual que funciona em todos os pontos de contacto da tua marca.",
            s2Title: "Web Design",
            s2Desc: "Estrutura, interface e desenvolvimento. Websites pensados para apresentar o teu negócio e gerar ação.",
            s3Title: "Social Media",
            s3Desc: "Direção visual, templates e peças para comunicar com consistência em todos os canais sociais.",
            s4Title: "Design Gráfico",
            s4Desc: "De cartões de visita a cartazes. Materiais impressos e digitais executados com o mesmo rigor formal.",
            s5Title: "Edição de Imagem com IA",
            s5Desc: "Edição de imagem com IA para imobiliárias e marcas: virtual staging, remoção de objetos, melhoria de luz natural e limpeza de fachadas.",
            s6Title: "Visuais & Mockups com IA",
            s6Desc: "Ambientes de produto, variações de campanha e adaptação visual rápida para redes sociais, fiel à identidade da marca.",
            s7Title: "Formação & Estratégia de IA",
            s7Desc: "Ensinamos empresas a usar IA no dia a dia: workshops por departamento, bibliotecas de prompts, governança de dados e ferramentas certas.",
            s8Title: "Workflows & Agentes de IA",
            s8Desc: "Workflows automatizados ligados a WhatsApp, email, CRM, propostas e documentos para poupar horas todas as semanas.",
            aboutLabel: "SOBRE",
            aboutHeading1: "Estúdio pequeno.",
            aboutHeading2: "Ideias com espaço.",
            aboutMeta1: "ESTÚDIO INDEPENDENTE",
            aboutAside: "Acompanhamento direto sem intermediários — combinando rigor gráfico, velocidade de execução e soluções reais de IA.",
            aboutPillar1: "Direção criativa e identidade com intenção",
            aboutPillar2: "Contacto direto com quem desenha e executa",
            aboutPillar3: "IA aplicada a resultados reais de negócio",
            aboutLead: "Somos a V.GRAPHIKS. Um estúdio independente em Lisboa onde a geometria encontra a intuição, a cor tem sempre voz e a IA multiplica resultados.",
            aboutBody: "Trabalhamos de perto contigo para compreender o negócio — do branding e design gráfico à edição de imagem com IA para imobiliárias, formação de equipas e workflows automatizados — sempre com clareza e atenção ao detalhe.",
            stat1: "Projetos Entregues",
            stat2: "Anos de Experiência",
            stat3: "Entrega Virtual Staging IA",
            faqHeading1: "Perguntas",
            faqHeading2: "frequentes.",
            faqAside: "Respostas diretas sobre design gráfico, branding, edição imobiliária com IA e consultoria de IA para empresas.",
            faq1Q: "Que serviços de design gráfico, logótipos e web design oferece a V.GRAPHIKS?",
            faq1A: "A V.GRAPHIKS desenha identidades visuais completas, logótipos à medida, websites responsivos, landing pages interativas, sistemas visuais para redes sociais e design gráfico impresso ou digital a partir de Lisboa para clientes em Portugal e no mundo.",
            faq2Q: "Como funciona a consultoria de IA, formação de equipas e automação de workflows?",
            faq2A: "Auditamos os bloqueios repetitivos do dia a dia, realizamos workshops práticos por departamento com um guia de prompts à medida e construímos workflows automatizados de IA ligados a email, WhatsApp, CRM, propostas e documentos internos.",
            faq3Q: "Como funciona a edição de imagem com IA e o virtual staging para imobiliárias?",
            faq3A: "A partir de fotografias reais do imóvel, o nosso pipeline de IA mobilia divisões vazias (virtual staging), remove desarrumação de obras, melhora a luz solar natural e substitui céus nublados em 24 horas, preservando 100% da geometria real do espaço.",
            faq4Q: "Como posso pedir um orçamento ou marcar uma consulta de design e IA?",
            faq4A: "Contacta-nos diretamente por email (v.graphikscorp@gmail.com), WhatsApp ou telefone (+351 933 402 201) com os objetivos e prazo do teu projeto para receberes uma proposta clara e sem compromisso.",
            clockBanner: "UMA BOA CONVERSA É O PRIMEIRO PASSO.",
            clockCity: "LISBOA",
            contactHeading1: "Vamos dar forma",
            contactHeading2: "à tua ideia",
            contactDesc: "Diz-nos o que precisas — branding, website, redes sociais, edição de imagem com IA ou workflows e formação de IA para a tua empresa. Partilha o teu negócio e prazo.",
            copyLabel: "Copiar",
            copiedLabel: "Copiado!",
            contactActionLabel: "NOVO PROJETO OU CONSULTORIA DE IA? VAMOS CONVERSAR.",
            contactSpec1Key: "RESPOSTA",
            contactSpec1Val: "< 24h úteis",
            contactSpec2Key: "IDIOMAS",
            contactSpec3Key: "ESTADO",
            contactSpec3Val: "Disponível",
            emailBtnText: "Falar sobre uma ideia",
            whatsappBtnText: "Conversar no WhatsApp",
            credits: "© 2026 V.GRAPHIKS — Todos os direitos reservados",
            backToTop: "Topo ↑",
            modalPrev: "← Anterior",
            modalNext: "Seguinte →",
            modalCloseAria: "Fechar projeto"
        },
        en: {
            pageTitle: "V.GRAPHIKS — Graphic Design, Branding & AI Consulting in Lisbon",
            pageDescription: "V.GRAPHIKS is an independent graphic design studio and AI consulting practice in Lisbon: branding, logos, web design, real estate AI virtual staging, team training, and automated workflows.",
            skipToContent: "Skip to content",
            menuLabel: "MENU",
            menuClose: "CLOSE",
            dockHome: "Home",
            drawerNavLabel: "NAVIGATION",
            navProjects: "Work",
            navServices: "Services",
            navAbout: "About",
            navFaq: "FAQ",
            navCta: "Start a project",
            heroToplineLeft: "DESIGN STUDIO & AI CONSULTING",
            heroToplineRight: "LISBON, PORTUGAL",
            heroAvail: "Available for new projects",
            heroLine1: "Design",
            heroLine2: "that speaks",
            stageCaption: "FORM. COLOR. INTELLIGENCE.",
            heroKicker: "Branding. Websites. Social Media. AI Services & Consulting.",
            heroMetaLocKey: "BASED IN",
            heroMetaScopeKey: "SCOPE",
            heroMetaScopeVal: "PORTUGAL & WORLDWIDE",
            heroDesc: "From visual identity to AI image editing and workflow automation. We craft brands, websites, real estate staging, and practical AI solutions.",
            heroWorkLink: "Explore our work",
            heroContactLink: "Talk about an idea",
            introLabel: "THE WAY WE SEE IT",
            introFoot: "DESIGN + STRATEGY + AI CONSULTING",
            introPart1: "A good idea deserves an identity to match. We shape what makes your brand ",
            introEmphasis: "different",
            introPart2: " — on paper, on screen, and with Artificial Intelligence.",
            introLink: "Inside the studio",
            projectsLabel: "PORTFOLIO",
            projectsHeading1: "Work",
            projectsHeading2: "with its own voice.",
            projectsMetaCount: "08 CASES · 06 ARCHIVE",
            projectsAside: "Identities, digital experiences, and AI systems. Every project, a distinct language.",
            countSingular: "project",
            countPlural: "projects",
            filterAll: "All",
            filterBranding: "Branding",
            filterDigital: "Web & Digital",
            filterAi: "AI & Automation",
            filterIllustration: "Illustration",
            viewGallery: "Gallery",
            viewIndex: "Index",
            tagConcept: "Conceptual",
            tagAiProject: "AI Project",
            cursorView: "VIEW ↗",
            mussulandaCoverLabel: "IDENTITY / LUANDA",
            mussulandaTag1: "Real client",
            mussulandaTag2: "Logo",
            mussulandaTitle: "Mussulanda — A brand in motion",
            mussulandaDesc: "A symbol for those who live by the sea. Logo design for a tour brand in Luanda.",
            mussulandaProofVal: "Logo design.",
            forestCoverLabel: "ARCHITECTURE / 3D EXPERIENCE",
            forestTag2: "WebGL · Architecture",
            forestTitle: "FOREST — Rooted architecture",
            forestDesc: "An interactive forest, a 3D-modeled timber house, and an editorial experience about conscious building.",
            forestProofVal: "Identity, website, and 3D experience.",
            lisboaFoot: "VIRTUAL STAGING · REAL ESTATE",
            lisboaTag2: "Real Estate Editing",
            lisboaTitle: "LISBOA LIVING — Virtual Staging & AI Lighting",
            lisboaDesc: "AI image editing for real estate: turning empty spaces and flat lighting into furnished listings ready to publish.",
            lisboaProofVal: "Virtual staging pipeline and Before/After viewer.",
            kairosEyebrow: "AI CONSULTING & AUTOMATION",
            kairosTag2: "Business & Workflows",
            kairosTitle: "KAIROS OPS — AI Consulting & Automation",
            kairosDesc: "AI consulting, practical team training and intelligent workflows designed to reduce repetitive work across email, CRM and business documents.",
            kairosProofVal: "AI strategy, team enablement and three illustrative workflows.",
            formaCoverLabel: "ARCHITECTURE / PRECISION",
            formaTag2: "Interactive Concept",
            formaTitle: "FORMA — Architecture & Construction",
            formaDesc: "Luxury architecture and construction. Industrial direction, conceptual photography, and material precision.",
            formaProofVal: "Website and conceptual architectural imagery.",
            lexoraCoverLabel: "DIGITAL DIRECTION",
            lexoraKicker: "CORPORATE LAW",
            lexoraSub: "Beside those who make it happen.",
            lexoraTag2: "Digital Direction",
            lexoraTitle: "LEXORA — Corporate Law",
            lexoraDesc: "Website concept for a fictional law firm: practice areas, approach, and contact structured for effortless reading.",
            lexoraProofVal: "Identity and concept website.",
            voltaTag2: "Booking",
            voltaTitle: "VOLTA — Lisbon by tuk tuk",
            voltaDesc: "A private tour brand turning Lisbon’s hills, viewpoints, and streets into a light, sun-drenched experience.",
            voltaProofVal: "Identity, landing page, and booking screen.",
            overseasCoverLabel: "OCEAN / ROAD / AIR · INTERACTIVE 3D",
            overseasTag2: "Website · Interactive 3D",
            overseasTitle: "OVERSEAS — Global Freight",
            overseasDesc: "An international freight website with interactive 3D transport models, a world route map and a shipment planning experience.",
            overseasProofVal: "Identity, responsive website, 3D fleet and interactive map.",
            archiveLabel: "STUDIO ARCHIVE (2023–2024)",
            servicesLabel: "SERVICES",
            servicesHeading1: "From idea",
            servicesHeading2: "to expression.",
            servicesAside: "What we can build together — from design to Artificial Intelligence.",
            svcTabAll: "All (08)",
            svcTabDesign: "Design & Brand",
            svcTabAi: "Artificial Intelligence",
            s1Title: "Branding & Identity",
            s1Desc: "Logos, color, typography, and a visual system that works across every touchpoint of your brand.",
            s2Title: "Web Design",
            s2Desc: "Structure, interface, and development. Websites built to present your business and drive the next step.",
            s3Title: "Social Media",
            s3Desc: "Visual direction, templates, and assets to communicate consistently across social channels.",
            s4Title: "Graphic Design",
            s4Desc: "From business cards to posters. Print and digital materials crafted with equal attention to form and detail.",
            s5Title: "AI Image Editing",
            s5Desc: "AI image editing for real estate and brands: virtual staging, object removal, lighting enhancement, facade cleanup, and listing-ready photos.",
            s6Title: "AI Visuals & Mockups",
            s6Desc: "Product environments, campaign variations, and fast visual adaptation for social media while staying true to brand identity.",
            s7Title: "AI Team Training & Strategy",
            s7Desc: "Teaching companies how to use AI day to day: department workshops, prompt libraries, data governance, and the right tools.",
            s8Title: "Business AI Workflows & Agents",
            s8Desc: "Custom automated workflows connected to WhatsApp, email, CRM, proposals, and docs to save hours every single week.",
            aboutLabel: "ABOUT",
            aboutHeading1: "Small studio.",
            aboutHeading2: "Ideas with room.",
            aboutMeta1: "INDEPENDENT STUDIO",
            aboutAside: "Direct collaboration with no middle layers — pairing graphic rigor, fast turnaround, and practical AI systems.",
            aboutPillar1: "Intentional creative direction and visual identity",
            aboutPillar2: "Direct collaboration with the people building it",
            aboutPillar3: "Practical AI built for measurable business impact",
            aboutLead: "We are V.GRAPHIKS. An independent studio in Lisbon where geometry meets intuition, color always has a voice, and AI multiplies results.",
            aboutBody: "We work closely with you to understand the business — from branding and graphic design to real estate AI image editing, team training, and automated workflows — always with clarity and attention to detail.",
            stat1: "Projects Delivered",
            stat2: "Years of Experience",
            stat3: "AI Virtual Staging Turnaround",
            faqHeading1: "Common",
            faqHeading2: "questions.",
            faqAside: "Direct answers about graphic design, branding, real estate AI editing, and business AI consulting.",
            faq1Q: "What graphic design, logo, and web design services does V.GRAPHIKS offer?",
            faq1A: "V.GRAPHIKS designs complete brand identities, custom logos, responsive websites, interactive landing pages, social media visual systems, and print or digital graphic design from Lisbon for clients in Portugal and worldwide.",
            faq2Q: "How does AI consulting, team training, and workflow automation work for companies?",
            faq2A: "We audit repetitive daily bottlenecks, run practical department workshops with a tailored prompt playbook, and build automated AI workflows connected to email, WhatsApp, CRM, proposals, and internal documents.",
            faq3Q: "How does AI image editing and virtual staging work for real estate agencies?",
            faq3A: "Starting from real property photos, our AI pipeline furnishes empty rooms (virtual staging), removes renovation clutter, enhances natural sunlight, and replaces overcast skies in 24 hours while preserving 100% of the true room geometry.",
            faq4Q: "How can I request a quote or book an AI & design consultation with V.GRAPHIKS?",
            faq4A: "Reach out directly via email (v.graphikscorp@gmail.com), WhatsApp, or phone (+351 933 402 201) with your project goals and timeline for a clear, no-obligation proposal.",
            clockBanner: "A GOOD CONVERSATION IS THE FIRST STEP.",
            clockCity: "LISBON",
            contactHeading1: "Let’s shape",
            contactHeading2: "your idea",
            contactDesc: "Tell us what you need — branding, website, social media, AI image editing, or company AI workflows and training. Share your business and timeline.",
            copyLabel: "Copy",
            copiedLabel: "Copied!",
            contactActionLabel: "NEW PROJECT OR AI CONSULTING? LET’S TALK.",
            contactSpec1Key: "RESPONSE",
            contactSpec1Val: "< 24h business",
            contactSpec2Key: "LANGUAGES",
            contactSpec3Key: "STATUS",
            contactSpec3Val: "Available",
            emailBtnText: "Talk about an idea",
            whatsappBtnText: "Chat on WhatsApp",
            credits: "© 2026 V.GRAPHIKS — All rights reserved",
            backToTop: "Top ↑",
            modalPrev: "← Previous",
            modalNext: "Next →",
            modalCloseAria: "Close project"
        }
    };

    const archiveProjects = {
        pt: [
            { tags: ["Branding", "Design Gráfico"], title: "Identidade Bauhaus", desc: "Identidade visual inspirada no movimento Bauhaus, com formas geométricas primárias e tipografia forte.", year: "2024", img: "public/images/project1.png" },
            { tags: ["Ilustração", "Arte"], title: "Linhas Orgânicas", desc: "Ilustração abstrata com linhas fluidas e paleta terrosa.", year: "2023", img: "public/images/project2.png" },
            { tags: ["Branding", "Print"], title: "Surfari", desc: "Branding completo para escola de surf — flyers, preçários e identidade visual.", year: "2024", img: "public/images/surf1.png" },
            { tags: ["UI/UX", "App Design"], title: "The Furnish", desc: "Design de interface para e-commerce de mobiliário com experiência de compra intuitiva.", year: "2024", img: "public/images/app.png" },
            { tags: ["Web Design", "E-commerce"], title: "Furniture Store", desc: "Web design para loja online de mobiliário com catálogo interativo.", year: "2023", img: "public/images/f1.png" },
            { tags: ["Logo Design", "Branding"], title: "Surfari — Logótipos", desc: "Conceitos de logótipos para a marca Surfari, explorando formas costeiras.", year: "2024", img: "public/images/surf2.png" }
        ],
        en: [
            { tags: ["Branding", "Graphic Design"], title: "Bauhaus Identity", desc: "A visual identity inspired by the Bauhaus movement, with primary geometric shapes and bold typography.", year: "2024", img: "public/images/project1.png" },
            { tags: ["Illustration", "Art"], title: "Organic Lines", desc: "Abstract illustration featuring fluid linework and an earthy palette.", year: "2023", img: "public/images/project2.png" },
            { tags: ["Branding", "Print"], title: "Surfari", desc: "Complete branding for a surf school — flyers, price lists and visual identity.", year: "2024", img: "public/images/surf1.png" },
            { tags: ["UI/UX", "App Design"], title: "The Furnish", desc: "E-commerce furniture interface design built for an intuitive shopping experience.", year: "2024", img: "public/images/app.png" },
            { tags: ["Web Design", "E-commerce"], title: "Furniture Store", desc: "Web design for an online furniture store with an interactive catalog.", year: "2023", img: "public/images/f1.png" },
            { tags: ["Logo Design", "Branding"], title: "Surfari — Logotypes", desc: "Logo concepts for the Surfari brand exploring coastal and marine forms.", year: "2024", img: "public/images/surf2.png" }
        ]
    };

    /* =========================================================
       Studio Entry Preloader (~650ms clean wipe)
       ========================================================= */
    function initPreloader() {
        const preloader = document.getElementById("preloader");
        const barFill = document.getElementById("preloader-bar-fill");

        if (!preloader || prefersReducedMotion) {
            if (preloader) preloader.style.display = "none";
            document.body.classList.add("page-ready");
            return;
        }

        const duration = 600;
        const start = performance.now();

        const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            if (barFill) barFill.style.width = `${Math.round(eased * 100)}%`;

            if (p < 1) {
                window.requestAnimationFrame(tick);
            } else {
                window.setTimeout(() => {
                    preloader.classList.add("is-done");
                    document.body.classList.add("page-ready");
                    window.setTimeout(() => {
                        preloader.style.display = "none";
                    }, 700);
                }, 120);
            }
        };

        window.requestAnimationFrame(tick);
    }

    /* =========================================================
       Hero Sculpture Parallax
       ========================================================= */
    if (isFinePointer && !prefersReducedMotion) {
        const heroEl = document.querySelector(".hero");
        const sculptShapes = document.querySelectorAll(".sculpt-shape");
        if (heroEl && sculptShapes.length > 0) {
            heroEl.addEventListener("mousemove", (e) => {
                const r = heroEl.getBoundingClientRect();
                const nx = (e.clientX - r.left) / Math.max(r.width, 1) - 0.5;
                const ny = (e.clientY - r.top) / Math.max(r.height, 1) - 0.5;
                sculptShapes.forEach((shape) => {
                    const depth = parseFloat(shape.getAttribute("data-depth") || "16");
                    shape.style.transform = `translate3d(${(nx * depth).toFixed(1)}px, ${(ny * depth).toFixed(1)}px, 0)`;
                });
            }, { passive: true });
            heroEl.addEventListener("mouseleave", () => {
                sculptShapes.forEach((shape) => {
                    shape.style.transform = "";
                });
            });
        }
    }

    /* =========================================================
       Accessible Mobile Navigation Drawer
       ========================================================= */
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const mobileDrawerClose = document.getElementById("mobile-drawer-close");
    const mobileDrawerBackdrop = document.getElementById("mobile-drawer-backdrop");
    const drawerLinks = mobileDrawer ? mobileDrawer.querySelectorAll("a") : [];

    function getFocusable(container) {
        if (!container) return [];
        return Array.from(
            container.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
        );
    }

    function openDrawer() {
        if (!mobileDrawer || !mobileMenuBtn) return;
        mobileDrawer.classList.add("is-open");
        mobileDrawer.setAttribute("aria-hidden", "false");
        mobileMenuBtn.setAttribute("aria-expanded", "true");
        document.body.classList.add("no-scroll");
        if (mobileDrawerClose) mobileDrawerClose.focus();
    }

    function closeDrawer(restoreFocus) {
        if (!mobileDrawer || !mobileDrawer.classList.contains("is-open")) return;
        mobileDrawer.classList.remove("is-open");
        mobileDrawer.setAttribute("aria-hidden", "true");
        if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "false");
        if (!modal || !modal.classList.contains("open")) {
            document.body.classList.remove("no-scroll");
        }
        if (restoreFocus && mobileMenuBtn) mobileMenuBtn.focus();
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener("click", () => {
            if (mobileDrawer && mobileDrawer.classList.contains("is-open")) {
                closeDrawer(true);
            } else {
                openDrawer();
            }
        });
    }
    if (mobileDrawerClose) mobileDrawerClose.addEventListener("click", () => closeDrawer(true));
    if (mobileDrawerBackdrop) mobileDrawerBackdrop.addEventListener("click", () => closeDrawer(true));
    drawerLinks.forEach((link) => {
        link.addEventListener("click", () => closeDrawer(false));
    });

    /* =========================================================
       Floating Top Command Dock (Scroll-Spy Pill)
       ========================================================= */
    const dockLinksWrap = document.getElementById("dock-links");
    const dockActivePill = document.getElementById("dock-active-pill");
    const dockLinks = Array.from(document.querySelectorAll(".dock-link"));
    const spySections = ["top", "projects", "services", "about", "faq"]
        .map((id) => document.getElementById(id))
        .filter(Boolean);
    let lockedSection = null;
    let lockTimer = null;

    function moveDockPill(link) {
        if (!dockLinksWrap || !dockActivePill || !link) return;
        dockActivePill.style.width = `${link.offsetWidth}px`;
        dockActivePill.style.transform = `translateX(${link.offsetLeft}px)`;
    }

    function setActiveDockSection(sectionId) {
        dockLinks.forEach((link) => {
            const match = link.getAttribute("data-section") === sectionId;
            link.classList.toggle("is-active", match);
            if (match) moveDockPill(link);
        });
    }

    dockLinks.forEach((link) => {
        link.addEventListener("click", () => {
            const targetSec = link.getAttribute("data-section");
            if (!targetSec) return;
            lockedSection = targetSec;
            setActiveDockSection(targetSec);
            if (lockTimer) window.clearTimeout(lockTimer);
            lockTimer = window.setTimeout(() => {
                lockedSection = null;
            }, 950);
        });
    });

    if ("onscrollend" in window) {
        window.addEventListener("scrollend", () => {
            if (lockedSection) {
                lockedSection = null;
                if (lockTimer) window.clearTimeout(lockTimer);
            }
        });
    }

    function updateDockSpy() {
        if (lockedSection) return;
        const scrollPos = window.scrollY + window.innerHeight * 0.35;
        let currentId = "top";
        spySections.forEach((sec) => {
            if (sec.offsetTop <= scrollPos) {
                currentId = sec.id;
            }
        });
        setActiveDockSection(currentId);
    }

    /* =========================================================
       Hero Live Showreel Mini-Card
       ========================================================= */
    const reelImg = document.getElementById("reel-img");
    const reelTag = document.getElementById("reel-tag");
    const reelTitle = document.getElementById("reel-title");
    const reelIndex = document.getElementById("reel-index");
    const reelBar = document.getElementById("reel-bar");

    const reelSlides = [
        { img: resolveImg("public/images/cases/lisboa-living.jpg"), tag: { pt: "IA · VIRTUAL STAGING", en: "AI · VIRTUAL STAGING" }, title: "LISBOA LIVING", isLogo: false },
        { img: resolveImg("public/images/cases/forest.webp"), tag: { pt: "WEBGL · 3D", en: "WEBGL · 3D" }, title: "FOREST", isLogo: false },
        { img: resolveImg("public/images/cases/kairos-ops.webp"), tag: { pt: "IA · WORKFLOWS", en: "AI · WORKFLOWS" }, title: "KAIROS OPS", isLogo: false },
        { img: resolveImg("public/images/cases/mussulanda.webp"), tag: { pt: "BRANDING · LUANDA", en: "BRANDING · LUANDA" }, title: "MUSSULANDA", isLogo: true }
    ];
    let reelSlideIdx = 0;

    if (reelImg && reelTag && reelTitle && reelIndex && reelBar && !prefersReducedMotion) {
        const slideDuration = 3800;
        let slideStart = performance.now();

        const showSlide = (idx) => {
            const s = reelSlides[idx];
            reelImg.classList.add("is-fade");
            window.setTimeout(() => {
                reelImg.src = s.img;
                if (reelImg.parentElement) {
                    reelImg.parentElement.classList.toggle("is-logo-slide", Boolean(s.isLogo));
                }
                reelTag.textContent = s.tag[activeLanguage] || s.tag.pt;
                reelTitle.textContent = s.title;
                reelIndex.textContent = `${String(idx + 1).padStart(2, "0")} / 0${reelSlides.length}`;
                reelImg.classList.remove("is-fade");
            }, 220);
        };

        const tickReel = (now) => {
            const elapsed = now - slideStart;
            const pct = Math.min((elapsed / slideDuration) * 100, 100);
            reelBar.style.width = `${pct}%`;
            if (elapsed >= slideDuration) {
                reelSlideIdx = (reelSlideIdx + 1) % reelSlides.length;
                slideStart = now;
                showSlide(reelSlideIdx);
            }
            window.requestAnimationFrame(tickReel);
        };
        window.requestAnimationFrame(tickReel);
    }

    /* =========================================================
       Floating Hover Preview (Services & Portfolio Index Mode)
       ========================================================= */
    const floatPreview = document.getElementById("float-preview");
    const floatImg = document.getElementById("float-preview-img");
    const floatTypo = document.getElementById("float-preview-typo");
    const fptKicker = document.getElementById("fpt-kicker");
    const fptTitle = document.getElementById("fpt-title");
    const fptSub = document.getElementById("fpt-sub");
    const workCollection = document.getElementById("work-collection");

    if (isFinePointer && !prefersReducedMotion && floatPreview && floatImg) {
        let tx = 0;
        let ty = 0;
        let cx = 0;
        let cy = 0;
        let showing = false;

        document.addEventListener("mousemove", (e) => {
            tx = e.clientX + 160;
            ty = e.clientY - 24;
            if (tx + 160 > window.innerWidth) tx = e.clientX - 160;
        }, { passive: true });

        const tickFloat = () => {
            cx += (tx - cx) * 0.14;
            cy += (ty - cy) * 0.14;
            if (showing) {
                floatPreview.style.left = `${cx}px`;
                floatPreview.style.top = `${cy}px`;
            }
            window.requestAnimationFrame(tickFloat);
        };
        window.requestAnimationFrame(tickFloat);

        const bindPreview = (el, onlyInIndexMode) => {
            el.addEventListener("mouseenter", () => {
                if (onlyInIndexMode && (!workCollection || !workCollection.classList.contains("view-index"))) return;
                const typoTitle = el.getAttribute("data-preview-typo");
                const src = el.getAttribute("data-preview");
                if (typoTitle && floatTypo) {
                    if (fptKicker) fptKicker.textContent = el.getAttribute("data-preview-kicker") || "";
                    if (fptTitle) fptTitle.textContent = typoTitle;
                    if (fptSub) fptSub.textContent = el.getAttribute("data-preview-sub") || "";
                    floatTypo.hidden = false;
                    floatPreview.classList.add("is-typo");
                } else if (src) {
                    if (floatTypo) floatTypo.hidden = true;
                    floatPreview.classList.remove("is-typo");
                    if (floatImg.getAttribute("src") !== src) floatImg.src = src;
                } else {
                    return;
                }
                cx = tx;
                cy = ty;
                showing = true;
                floatPreview.classList.add("is-active");
            });
            el.addEventListener("mouseleave", () => {
                showing = false;
                floatPreview.classList.remove("is-active");
            });
        };

        document.querySelectorAll(".svc-ribbon").forEach((row) => bindPreview(row, false));
        document.querySelectorAll(".work-card").forEach((card) => bindPreview(card, true));
    }

    /* =========================================================
       Cobalt Statement & Unified Scroll Loop
       ========================================================= */
    const scrubEl = document.getElementById("scrub-statement");

    function renderStatement(lang) {
        if (!scrubEl) return;
        const dict = i18n[lang];
        if (!dict) return;
        scrubEl.textContent = "";
        scrubEl.append(document.createTextNode(dict.introPart1));
        const em = document.createElement("em");
        em.textContent = dict.introEmphasis;
        scrubEl.append(em);
        scrubEl.append(document.createTextNode(dict.introPart2));
    }

    const parallaxImgs = Array.from(document.querySelectorAll(".work-media img"));
    const giantSig = document.querySelector(".giant-signature span");
    let ticking = false;

    function updateScroll() {
        ticking = false;
        const vh = window.innerHeight;

        updateDockSpy();

        if (!prefersReducedMotion) {
            parallaxImgs.forEach((img) => {
                const box = img.parentElement;
                if (!box) return;
                const r = box.getBoundingClientRect();
                if (r.bottom < 0 || r.top > vh) return;
                const norm = (r.top + r.height / 2 - vh / 2) / vh;
                const offset = Math.max(-10, Math.min(2, -6 + norm * 8));
                img.style.setProperty("--py", `${offset.toFixed(2)}%`);
            });

            if (giantSig) {
                const gr = giantSig.parentElement.getBoundingClientRect();
                const gp = Math.min(Math.max((vh - gr.top) / (vh * 0.65), 0), 1);
                giantSig.style.setProperty("--sig-y", `${(28 - gp * 22).toFixed(1)}%`);
            }
        }
    }

    window.addEventListener("scroll", () => {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(updateScroll);
        }
    }, { passive: true });

    /* =========================================================
       Portfolio Filters, Gallery/Index View Switch & Service Tabs
       ========================================================= */
    const filterBar = document.querySelector(".filter-bar");
    const filterIndicator = filterBar ? filterBar.querySelector(".filter-indicator") : null;
    const filterBtns = document.querySelectorAll(".filter-btn");
    const filterCards = document.querySelectorAll(".work-card, .archive-card");
    const archiveBand = document.getElementById("archive-band");
    const workCountReadout = document.getElementById("work-count-readout");

    function updateWorkCount() {
        if (!workCountReadout) return;
        const visibleTotal = Array.from(filterCards).filter((c) => !c.classList.contains("is-hidden")).length;
        const dict = i18n[activeLanguage];
        const unit = visibleTotal === 1 ? dict.countSingular : dict.countPlural;
        workCountReadout.textContent = `${String(visibleTotal).padStart(2, "0")} ${unit}`;
    }

    function moveFilterPill(btn) {
        if (!filterBar || !filterIndicator || !btn) return;
        filterIndicator.style.width = `${btn.offsetWidth}px`;
        filterIndicator.style.height = `${btn.offsetHeight}px`;
        filterIndicator.style.transform = `translate3d(${btn.offsetLeft}px, ${btn.offsetTop}px, 0)`;
    }

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const f = btn.getAttribute("data-filter") || "all";
            filterBtns.forEach((b) => {
                const isAct = b === btn;
                b.classList.toggle("is-active", isAct);
                b.setAttribute("aria-selected", String(isAct));
            });
            moveFilterPill(btn);

            let visibleArchive = 0;
            filterCards.forEach((card) => {
                const match = f === "all" || card.getAttribute("data-category") === f;
                card.classList.toggle("is-hidden", !match);
                if (match) {
                    card.classList.add("is-visible");
                    if (card.classList.contains("archive-card")) visibleArchive += 1;
                }
            });

            if (archiveBand) {
                archiveBand.classList.toggle("is-hidden", visibleArchive === 0);
            }
            updateWorkCount();
        });
    });

    const viewBtns = document.querySelectorAll(".view-btn");
    viewBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const mode = btn.getAttribute("data-view");
            viewBtns.forEach((b) => b.classList.remove("is-active"));
            btn.classList.add("is-active");
            if (workCollection) {
                workCollection.classList.toggle("view-gallery", mode === "gallery");
                workCollection.classList.toggle("view-index", mode === "index");
            }
        });
    });

    const svcTabs = document.querySelectorAll(".svc-tab");
    const svcRibbons = document.querySelectorAll(".svc-ribbon");
    svcTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const g = tab.getAttribute("data-svc-filter") || "all";
            svcTabs.forEach((t) => {
                const isAct = t === tab;
                t.classList.toggle("is-active", isAct);
                t.setAttribute("aria-selected", String(isAct));
            });
            svcRibbons.forEach((row) => {
                const match = g === "all" || row.getAttribute("data-svc-group") === g;
                row.classList.toggle("is-hidden", !match);
                if (match) row.classList.add("is-visible");
            });
        });
    });

    window.addEventListener("resize", () => {
        const activeFilter = document.querySelector(".filter-btn.is-active");
        if (activeFilter) moveFilterPill(activeFilter);
        if (window.innerWidth > 860) closeDrawer(false);
        updateDockSpy();
    });

    /* =========================================================
       Smooth Grid-Height FAQ Accordion
       ========================================================= */
    const faqBoxes = document.querySelectorAll(".faq-box");
    faqBoxes.forEach((box) => {
        const btn = box.querySelector(".faq-trigger");
        if (!btn) return;
        btn.addEventListener("click", () => {
            const willOpen = !box.classList.contains("is-open");
            faqBoxes.forEach((b) => {
                b.classList.remove("is-open");
                const t = b.querySelector(".faq-trigger");
                if (t) t.setAttribute("aria-expanded", "false");
            });
            if (willOpen) {
                box.classList.add("is-open");
                btn.setAttribute("aria-expanded", "true");
            }
        });
    });

    /* =========================================================
       Scroll Reveals & Stat Counters
       ========================================================= */
    const reveals = document.querySelectorAll("[data-reveal]");
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
        const obs = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
        reveals.forEach((el, i) => {
            if (el.classList.contains("work-card") || el.classList.contains("svc-ribbon")) {
                el.style.transitionDelay = `${(i % 3) * 65}ms`;
            }
            obs.observe(el);
        });
    } else {
        reveals.forEach((el) => el.classList.add("is-visible"));
    }

    const counters = document.querySelectorAll("[data-count]");
    if (counters.length > 0) {
        const animate = (el) => {
            const target = parseInt(el.getAttribute("data-count") || "0", 10);
            if (prefersReducedMotion) {
                el.textContent = String(target);
                return;
            }
            const start = performance.now();
            const dur = 1200;
            const step = (now) => {
                const p = Math.min((now - start) / dur, 1);
                el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
                if (p < 1) window.requestAnimationFrame(step);
            };
            window.requestAnimationFrame(step);
        };

        if ("IntersectionObserver" in window && !prefersReducedMotion) {
            const cObs = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animate(entry.target);
                        cObs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.4 });
            counters.forEach((el) => cObs.observe(el));
        } else {
            counters.forEach(animate);
        }
    }

    /* =========================================================
       Archive Lightbox Modal (Filtered Cycling + Focus Trap)
       ========================================================= */
    const modal = document.getElementById("project-modal");
    const modalDialog = modal ? modal.querySelector(".project-modal-dialog") : null;
    const modalImg = document.getElementById("modal-img");
    const modalTags = document.getElementById("modal-tags");
    const modalYear = document.getElementById("modal-year");
    const modalTitle = document.getElementById("modal-title");
    const modalDesc = document.getElementById("modal-desc");
    const modalClose = document.getElementById("modal-close");
    const modalPrev = document.getElementById("modal-prev");
    const modalNext = document.getElementById("modal-next");
    const modalBackdrop = modal ? modal.querySelector(".project-modal-backdrop") : null;
    const archiveCards = document.querySelectorAll(".archive-card");
    let currentIdx = 0;
    let lastModalTrigger = null;

    function getVisibleArchiveIndices() {
        return Array.from(archiveCards)
            .filter((card) => !card.classList.contains("is-hidden"))
            .map((card) => parseInt(card.getAttribute("data-project-index") || "0", 10));
    }

    function renderModal(idx) {
        const list = archiveProjects[activeLanguage];
        if (!list || list.length === 0) return;
        currentIdx = (idx + list.length) % list.length;
        const p = list[currentIdx];
        if (!p || !modalImg || !modalTags || !modalYear || !modalTitle || !modalDesc) return;
        modalImg.src = resolveImg(p.img);
        modalImg.alt = p.title;
        modalTags.innerHTML = p.tags.map((t) => `<span>${t}</span>`).join("");
        modalYear.textContent = p.year;
        modalTitle.textContent = p.title;
        modalDesc.textContent = p.desc;
    }

    function stepModal(delta) {
        const visible = getVisibleArchiveIndices();
        if (visible.length === 0) return;
        const pos = visible.indexOf(currentIdx);
        const nextPos = pos === -1 ? 0 : (pos + delta + visible.length) % visible.length;
        renderModal(visible[nextPos]);
    }

    function openModal(idx, triggerEl) {
        if (!modal) return;
        lastModalTrigger = triggerEl || document.activeElement;
        renderModal(idx);
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");
        if (modalClose) modalClose.focus();
    }

    function closeModal() {
        if (!modal || !modal.classList.contains("open")) return;
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        if (!mobileDrawer || !mobileDrawer.classList.contains("is-open")) {
            document.body.classList.remove("no-scroll");
        }
        if (lastModalTrigger && typeof lastModalTrigger.focus === "function") {
            lastModalTrigger.focus();
            lastModalTrigger = null;
        }
    }

    archiveCards.forEach((card) => {
        const idx = parseInt(card.getAttribute("data-project-index") || "0", 10);
        card.addEventListener("click", () => openModal(idx, card));
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openModal(idx, card);
            }
        });
    });

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
    if (modalPrev) modalPrev.addEventListener("click", () => stepModal(-1));
    if (modalNext) modalNext.addEventListener("click", () => stepModal(1));

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            if (modal && modal.classList.contains("open")) {
                closeModal();
            } else if (mobileDrawer && mobileDrawer.classList.contains("is-open")) {
                closeDrawer(true);
            }
            return;
        }

        if (modal && modal.classList.contains("open")) {
            if (e.key === "ArrowLeft") {
                stepModal(-1);
            } else if (e.key === "ArrowRight") {
                stepModal(1);
            } else if (e.key === "Tab") {
                const focusables = getFocusable(modalDialog);
                if (focusables.length > 0) {
                    const first = focusables[0];
                    const last = focusables[focusables.length - 1];
                    if (e.shiftKey && document.activeElement === first) {
                        e.preventDefault();
                        last.focus();
                    } else if (!e.shiftKey && document.activeElement === last) {
                        e.preventDefault();
                        first.focus();
                    }
                }
            }
        } else if (mobileDrawer && mobileDrawer.classList.contains("is-open") && e.key === "Tab") {
            const focusables = getFocusable(mobileDrawer);
            if (focusables.length > 0) {
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        }
    });

    const backToTop = document.getElementById("back-to-top");
    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
        });
    }

    /* =========================================================
       Live Lisbon Clock (Contact Strip) & Copy Email
       ========================================================= */
    const mainClock = document.getElementById("clock");

    function updateClocks() {
        let str = "";
        try {
            str = new Date().toLocaleTimeString("pt-PT", { timeZone: "Europe/Lisbon", hour12: false });
        } catch (_e) {
            const d = new Date();
            str = [d.getHours(), d.getMinutes(), d.getSeconds()].map((v) => String(v).padStart(2, "0")).join(":");
        }
        if (mainClock) mainClock.textContent = str;
    }
    updateClocks();
    window.setInterval(updateClocks, 1000);

    const copyBtn = document.getElementById("copy-email-btn");
    const copyTag = copyBtn ? copyBtn.querySelector(".copy-tag") : null;
    let copyTimer = null;

    if (copyBtn && copyTag) {
        copyBtn.addEventListener("click", async () => {
            const email = copyBtn.getAttribute("data-email") || "v.graphikscorp@gmail.com";
            try {
                await navigator.clipboard.writeText(email);
            } catch (_e) {
                const ta = document.createElement("textarea");
                ta.value = email;
                ta.style.position = "fixed";
                ta.style.opacity = "0";
                document.body.appendChild(ta);
                ta.select();
                document.execCommand("copy");
                document.body.removeChild(ta);
            }
            copyTag.textContent = i18n[activeLanguage].copiedLabel;
            if (copyTimer) window.clearTimeout(copyTimer);
            copyTimer = window.setTimeout(() => {
                copyTag.textContent = i18n[activeLanguage].copyLabel;
            }, 1800);
        });
    }

    /* =========================================================
       PT / EN Bilingual Engine
       ========================================================= */
    const langBtns = document.querySelectorAll("[data-lang-switch]");

    function applyLanguage(lang) {
        const dict = i18n[lang];
        if (!dict) return;

        activeLanguage = lang;
        document.documentElement.lang = lang;
        localStorage.setItem("site-language", lang);

        if (dict.pageTitle) document.title = dict.pageTitle;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && dict.pageDescription) {
            metaDesc.setAttribute("content", dict.pageDescription);
        }

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (key && dict[key] !== undefined) el.textContent = dict[key];
        });

        document.querySelectorAll("[data-preview-typo]").forEach((el) => {
            if (dict.lexoraKicker) el.setAttribute("data-preview-kicker", dict.lexoraKicker);
            if (dict.lexoraSub) el.setAttribute("data-preview-sub", dict.lexoraSub);
        });

        if (reelTag && reelSlides[reelSlideIdx]) {
            reelTag.textContent = reelSlides[reelSlideIdx].tag[lang] || reelSlides[reelSlideIdx].tag.pt;
        }

        renderStatement(lang);
        updateWorkCount();

        archiveCards.forEach((card, i) => {
            const p = archiveProjects[lang][i];
            if (!p) return;
            const tags = card.querySelector(".work-tags");
            if (tags) tags.innerHTML = p.tags.map((t) => `<span>${t}</span>`).join("");
            const h3 = card.querySelector("h3");
            if (h3) h3.textContent = p.title;
            const desc = card.querySelector("p");
            if (desc) desc.textContent = p.desc;
        });

        if (modal && modal.classList.contains("open")) {
            renderModal(currentIdx);
        }

        if (modalPrev) modalPrev.textContent = dict.modalPrev;
        if (modalNext) modalNext.textContent = dict.modalNext;
        if (modalClose) modalClose.setAttribute("aria-label", dict.modalCloseAria);

        langBtns.forEach((btn) => {
            const isAct = btn.getAttribute("data-lang-switch") === lang;
            btn.classList.toggle("is-active", isAct);
            btn.setAttribute("aria-pressed", String(isAct));
        });

        window.requestAnimationFrame(() => {
            const activeF = document.querySelector(".filter-btn.is-active");
            if (activeF) moveFilterPill(activeF);
            updateDockSpy();
        });
    }

    langBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const target = btn.getAttribute("data-lang-switch");
            if (target === "pt" || target === "en") applyLanguage(target);
        });
    });

    applyLanguage(activeLanguage);
    initPreloader();

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            const activeF = document.querySelector(".filter-btn.is-active");
            if (activeF) moveFilterPill(activeF);
            updateDockSpy();
        });
    }
})();
