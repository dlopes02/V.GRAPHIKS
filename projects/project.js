(function () {
    "use strict";

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lang = localStorage.getItem("site-language") || "pt";
    if (lang !== "pt" && lang !== "en") lang = "pt";

    function resolveCaseImg(file) {
        return `../assets/images/${file}`;
    }

    const order = [
        "mussulanda",
        "forest",
        "lisboa-living",
        "kairos-ops",
        "forma",
        "lexora",
        "volta",
        "overseas"
    ];

    const uiText = {
        pt: {
            back: "← Voltar aos Trabalhos",
            clientLabel: "CLIENTE / TIPO",
            yearLabel: "ANO",
            scopeLabel: "DISCIPLINAS",
            deliverableLabel: "ENTREGÁVEL",
            challengeLabel: "01 / DESAFIO",
            challengeTitle: "O ponto de partida",
            solutionLabel: "02 / ABORDAGEM",
            solutionTitle: "Direção & Execução",
            highlightsTitle: "Destaques do Projeto",
            prevLabel: "← Projeto Anterior",
            nextLabel: "Próximo Projeto →",
            ctaPrompt: "Tens um projeto semelhante em mente?",
            ctaBtn: "Falar sobre uma ideia",
            compareBefore: "Antes",
            compareAfter: "Depois",
            compareAria: "Comparar antes e depois",
            compareNote: "Demonstração: a sala vazia foi recriada digitalmente a partir da imagem final."
        },
        en: {
            back: "← Back to Work",
            clientLabel: "CLIENT / TYPE",
            yearLabel: "YEAR",
            scopeLabel: "DISCIPLINES",
            deliverableLabel: "DELIVERABLE",
            challengeLabel: "01 / CHALLENGE",
            challengeTitle: "The starting point",
            solutionLabel: "02 / APPROACH",
            solutionTitle: "Direction & Execution",
            highlightsTitle: "Project Highlights",
            prevLabel: "← Previous Project",
            nextLabel: "Next Project →",
            ctaPrompt: "Have a similar project in mind?",
            ctaBtn: "Talk about an idea",
            compareBefore: "Before",
            compareAfter: "After",
            compareAria: "Compare before and after",
            compareNote: "Demo: the empty room was digitally recreated from the final image."
        }
    };

    const cases = {
        mussulanda: {
            num: "01 / 08",
            img: "cases/mussulanda.webp",
            isLogo: true,
            pt: {
                tags: ["Cliente real", "Logótipo", "Identidade"],
                titleMain: "Mussuluanda Tours",
                titleItalic: "Uma marca em movimento.",
                lead: "Um leme, o mar e um nome que junta dois lugares. Design de logótipo para a Mussuluanda Tours, uma marca de passeios em Luanda.",
                client: "Mussuluanda Tours (Luanda)",
                year: "2026",
                scope: "Logotipia · Direção Visual",
                deliverable: "Design de logótipo e assinatura.",
                challenge: "Dar a uma marca de passeios um símbolo que fale do mar à primeira vista e transmita confiança. O nome também pedia atenção: é comprido e junta dois lugares, Mussulo e Luanda, que deviam ler-se com clareza.",
                solution: "O leme de um navio é o centro do símbolo: representa quem conduz a viagem. Dois arcos em tons de azul envolvem-no e trazem o mar. O nome sai de dentro do leme e muda de preto para vermelho-escuro em “Luanda”, separando as duas palavras sem as partir.",
                highlights: [
                    { title: "O Leme", desc: "Símbolo náutico direto, ligado à ideia de conduzir cada passeio em segurança." },
                    { title: "Duas Palavras, Duas Cores", desc: "Preto para “Mussu”, vermelho-escuro para “Luanda”: o nome lê-se de uma vez e percebe-se a origem." },
                    { title: "Assinatura", desc: "“Do mar ao destino, com confiança”, em itálico serifado, contrasta com as letras arredondadas do nome." }
                ]
            },
            en: {
                tags: ["Real client", "Logo", "Identity"],
                titleMain: "Mussuluanda Tours",
                titleItalic: "A brand in motion.",
                lead: "A ship's wheel, the sea, and a name that joins two places. Logo design for Mussuluanda Tours, a tour brand in Luanda.",
                client: "Mussuluanda Tours (Luanda)",
                year: "2026",
                scope: "Logotype · Visual Direction",
                deliverable: "Logo design and tagline lockup.",
                challenge: "Give a tour brand a symbol that speaks of the sea at first glance and conveys trust. The name needed care too: it is long and joins two places, Mussulo and Luanda, which both had to read clearly.",
                solution: "A ship's wheel sits at the heart of the symbol, standing for whoever steers the journey. Two arcs in shades of blue wrap around it and bring in the sea. The name emerges from inside the wheel and shifts from black to dark red at “Luanda”, telling the two words apart without splitting them.",
                highlights: [
                    { title: "The Wheel", desc: "A direct nautical symbol, tied to the idea of steering every trip safely." },
                    { title: "Two Words, Two Colors", desc: "Black for “Mussu”, dark red for “Luanda”: the name reads as one and its origin stays clear." },
                    { title: "Tagline", desc: "“Do mar ao destino, com confiança” (from sea to destination, with confidence) is set in a serif italic that contrasts with the name's rounded letters." }
                ]
            }
        },
        forest: {
            num: "02 / 08",
            img: "cases/forest.webp",
            pt: {
                tags: ["Conceptual", "WebGL", "Arquitetura 3D"],
                titleMain: "FOREST",
                titleItalic: "Arquitetura enraizada.",
                lead: "Uma floresta interativa, uma casa de madeira modelada em 3D e uma experiência editorial digital sobre construção consciente e integração na paisagem.",
                client: "Projeto Conceptual",
                year: "2026",
                scope: "Identidade · Web Design · 3D",
                deliverable: "Identidade, website e experiência 3D.",
                challenge: "Traduzir a serenidade tátil da arquitetura em madeira para um ambiente digital interativo, evitando sites arquitetónicos frios ou meramente estáticos.",
                solution: "Combinámos uma direção editorial minimalista com uma cena 3D explorável e ritmo de scroll cinematográfico, permitindo ao visitante sentir a relação entre luz natural, floresta e estrutura.",
                highlights: [
                    { title: "Experiência WebGL 3D", desc: "Modelo arquitetónico em madeira integrado numa clareira interativa." },
                    { title: "Narrativa Editorial", desc: "Tipografia calma e espaçamento generoso que dão protagonismo à matéria." },
                    { title: "Identidade Coesa", desc: "Sistema visual completo desenvolvido especificamente para o conceito FOREST." }
                ]
            },
            en: {
                tags: ["Conceptual", "WebGL", "3D Architecture"],
                titleMain: "FOREST",
                titleItalic: "Rooted architecture.",
                lead: "An interactive forest, a 3D-modeled timber house, and a digital editorial experience exploring conscious building and landscape harmony.",
                client: "Conceptual Project",
                year: "2026",
                scope: "Identity · Web Design · 3D",
                deliverable: "Identity, website, and 3D experience.",
                challenge: "Translating the tactile serenity of timber architecture into an interactive digital medium without feeling cold or purely static.",
                solution: "We paired minimalist editorial direction with an explorable 3D scene and cinematic scroll pacing, letting visitors feel the interplay of light, woodland, and structure.",
                highlights: [
                    { title: "3D WebGL Scene", desc: "Timber architectural model set within an interactive forest clearing." },
                    { title: "Editorial Pacing", desc: "Restrained typography and generous breathing room celebrating natural materials." },
                    { title: "Cohesive Identity", desc: "Complete visual system tailored around the FOREST architectural ethos." }
                ]
            }
        },
        "lisboa-living": {
            num: "03 / 08",
            img: "cases/lisboa-living.jpg",
            imgBefore: "cases/lisboa-living-antes.webp",
            pt: {
                tags: ["Projeto IA", "Virtual Staging", "Imobiliária"],
                titleMain: "LISBOA LIVING",
                titleItalic: "Virtual Staging & Luz IA.",
                lead: "Edição de imagem com Inteligência Artificial para o setor imobiliário: transformar divisões vazias e luz plana em anúncios de alto impacto em 24 horas.",
                client: "Setor Imobiliário (Lisboa)",
                year: "2026",
                scope: "Edição IA · Virtual Staging · UI",
                deliverable: "Pipeline de virtual staging e visualizador Antes/Depois.",
                challenge: "Imóveis vazios ou fotografados em dias cinzentos geram menos cliques e dificultam a perceção de escala pelos compradores, enquanto o staging físico é caro e lento.",
                solution: "Criámos um pipeline de edição com IA que preserva 100% da geometria real da divisão (paredes, janelas, pavimento) enquanto introduz mobiliário editorial contemporâneo, luz solar natural e céus limpos.",
                highlights: [
                    { title: "100% Geometria Real", desc: "Estrutura, janelas e proporções preservadas fielmente sem distorções." },
                    { title: "Entrega em 24h", desc: "Fluxo rápido pronto para portais imobiliários, campanhas e redes sociais." },
                    { title: "Luz & Atmosfera", desc: "Correção solar natural, remoção de desarrumação e valorização imediata." }
                ]
            },
            en: {
                tags: ["AI Project", "Virtual Staging", "Real Estate"],
                titleMain: "LISBOA LIVING",
                titleItalic: "Virtual Staging & AI Lighting.",
                lead: "AI image editing built for real estate agencies: turning empty rooms and flat lighting into high-converting listings within 24 hours.",
                client: "Real Estate Sector (Lisbon)",
                year: "2026",
                scope: "AI Editing · Virtual Staging · UI",
                deliverable: "Virtual staging pipeline and Before/After viewer.",
                challenge: "Empty properties or overcast photos attract fewer clicks and make room proportions hard to judge, while physical home staging is costly and slow.",
                solution: "We built an AI editing pipeline preserving 100% of the true room geometry (walls, windows, flooring) while adding contemporary furnishings, natural sunlight, and clear skies.",
                highlights: [
                    { title: "100% True Geometry", desc: "Architecture, windows, and real room dimensions faithfully preserved." },
                    { title: "24h Turnaround", desc: "Fast pipeline ready for property portals, campaigns, and social feeds." },
                    { title: "Light & Atmosphere", desc: "Natural solar relighting, clutter removal, and immediate listing appeal." }
                ]
            }
        },
        "kairos-ops": {
            num: "04 / 08",
            img: "cases/kairos-ops.webp",
            pt: {
                tags: ["Projeto IA", "Consultoria", "Workflows"],
                titleMain: "KAIROS OPS",
                titleItalic: "Consultoria & Automação IA.",
                lead: "Consultoria de IA, formação prática de equipas e workflows automatizados desenhados para eliminar trabalho repetitivo em email, WhatsApp, CRM e documentos.",
                client: "Empresas & Equipas B2B",
                year: "2026",
                scope: "Consultoria IA · Formação · Automação",
                deliverable: "Estratégia de IA, capacitação e três workflows ilustrativos.",
                challenge: "Muitas empresas sabem que a IA pode poupar horas por semana, mas não sabem por onde começar, que ferramentas adotar com segurança nem como integrar automações no fluxo real da equipa.",
                solution: "Estruturámos uma metodologia em três frentes: auditoria de processos repetitivos, workshops práticos com biblioteca de prompts por departamento e implementação de agentes ligados ao CRM, email e propostas.",
                highlights: [
                    { title: "Workshops Práticos", desc: "Formação focada em casos reais de cada equipa, sem teoria abstrata." },
                    { title: "Workflows Ligados", desc: "Integração direta com email, WhatsApp, CRM e geração de propostas." },
                    { title: "Governança & Clareza", desc: "Boas práticas de privacidade, controlo humano e retorno mensurável." }
                ]
            },
            en: {
                tags: ["AI Project", "Consulting", "Workflows"],
                titleMain: "KAIROS OPS",
                titleItalic: "AI Consulting & Automation.",
                lead: "AI consulting, practical team training, and automated workflows built to eliminate repetitive work across email, WhatsApp, CRM, and internal documents.",
                client: "B2B Companies & Teams",
                year: "2026",
                scope: "AI Consulting · Training · Automation",
                deliverable: "AI strategy, team enablement, and three illustrative workflows.",
                challenge: "Many companies know AI can save hours every week, yet struggle with where to begin, which tools to adopt safely, and how to connect automation to daily operations.",
                solution: "We designed a three-part framework: auditing repetitive bottlenecks, running hands-on department workshops with tailored prompt libraries, and deploying workflows connected to CRM, email, and proposals.",
                highlights: [
                    { title: "Hands-On Workshops", desc: "Training centered on each department’s actual daily tasks." },
                    { title: "Connected Workflows", desc: "Automated flows integrated with email, WhatsApp, CRM, and proposals." },
                    { title: "Clear Governance", desc: "Data privacy guidelines, human-in-the-loop review, and measurable ROI." }
                ]
            }
        },
        forma: {
            num: "05 / 08",
            img: "cases/forma.webp",
            pt: {
                tags: ["Conceptual", "Arquitetura", "Conceito Interativo"],
                titleMain: "FORMA",
                titleItalic: "Arquitetura & Construção.",
                lead: "Direção digital e imagética arquitetónica para construção de luxo, combinando rigor industrial, materialidade e presença editorial.",
                client: "Projeto Conceptual",
                year: "2026",
                scope: "Direção Criativa · Web Design",
                deliverable: "Website e imagética arquitetónica conceptual.",
                challenge: "Posicionar uma marca de construção contemporânea com a mesma sofisticação visual de um atelier de arquitetura internacional.",
                solution: "Criámos uma linguagem visual centrada na proporção, na textura dos materiais (betão, pedra, madeira) e numa navegação limpa que coloca cada obra em evidência.",
                highlights: [
                    { title: "Direção Industrial", desc: "Equilíbrio entre precisão técnica e elegância residencial contemporânea." },
                    { title: "Imagética Conceptual", desc: "Composição fotográfica curada para valorizar escala, sombra e matéria." },
                    { title: "Interface Limpa", desc: "Hierarquia clara que guia potenciais clientes até ao contacto direto." }
                ]
            },
            en: {
                tags: ["Conceptual", "Architecture", "Interactive Concept"],
                titleMain: "FORMA",
                titleItalic: "Architecture & Construction.",
                lead: "Digital direction and conceptual architectural imagery for luxury construction, uniting industrial precision with editorial presence.",
                client: "Conceptual Project",
                year: "2026",
                scope: "Creative Direction · Web Design",
                deliverable: "Website and conceptual architectural imagery.",
                challenge: "Positioning a contemporary construction brand with the same visual refinement as an international architecture studio.",
                solution: "We built a visual language centered on proportion, raw materiality (concrete, stone, timber), and crisp navigation putting every residence front and center.",
                highlights: [
                    { title: "Industrial Direction", desc: "Balancing technical rigor with contemporary residential elegance." },
                    { title: "Curated Imagery", desc: "Architectural visuals crafted to highlight scale, shadow, and texture." },
                    { title: "Clear Interface", desc: "Structured hierarchy guiding prospective clients straight to inquiry." }
                ]
            }
        },
        lexora: {
            num: "06 / 08",
            isTypo: true,
            typoWord: "LEXORA",
            pt: {
                typoKicker: "ADVOCACIA EMPRESARIAL",
                typoSub: "Ao lado de quem faz acontecer.",
                tags: ["Conceptual", "Direção Digital", "Web Design"],
                titleMain: "LEXORA",
                titleItalic: "Advocacia Empresarial.",
                lead: "Conceito de identidade e website para sociedade de advogados: áreas de prática, abordagem e contacto estruturados para confiança e leitura imediata.",
                client: "Projeto Conceptual",
                year: "2026",
                scope: "Identidade · Web Design",
                deliverable: "Identidade e website conceptual.",
                challenge: "Modernizar a comunicação digital de uma sociedade de advogados sem perder sobriedade, credibilidade institucional e clareza na apresentação de serviços jurídicos.",
                solution: "Desenhámos uma arquitetura tipográfica de alto contraste, com secções diretas para Direito Societário, Contencioso, Imobiliário e Laboral e acesso rápido à equipa.",
                highlights: [
                    { title: "Leitura Imediata", desc: "Estrutura pensada para decisores empresariais encontrarem respostas depressa." },
                    { title: "Autoridade Moderna", desc: "Tipografia editorial que transmite rigor sem parecer datada." },
                    { title: "Contacto Descomplicado", desc: "Percurso claro desde a área de prática até ao pedido de reunião." }
                ]
            },
            en: {
                typoKicker: "CORPORATE LAW",
                typoSub: "Beside those who make it happen.",
                tags: ["Conceptual", "Digital Direction", "Web Design"],
                titleMain: "LEXORA",
                titleItalic: "Corporate Law.",
                lead: "Identity and website concept for a corporate law firm: practice areas, methodology, and contact structured for trust and effortless reading.",
                client: "Conceptual Project",
                year: "2026",
                scope: "Identity · Web Design",
                deliverable: "Identity and concept website.",
                challenge: "Modernizing a law firm’s digital presence while preserving institutional authority, discretion, and clarity across complex legal services.",
                solution: "We built a high-contrast typographic architecture with clear pathways for Corporate, Litigation, Real Estate, and Labor law.",
                highlights: [
                    { title: "Effortless Reading", desc: "Information architecture tailored for busy executives and founders." },
                    { title: "Modern Authority", desc: "Editorial typography communicating rigor without feeling outdated." },
                    { title: "Direct Inquiry", desc: "Seamless path from practice area overview to booking a consultation." }
                ]
            }
        },
        volta: {
            num: "07 / 08",
            img: "cases/volta.webp",
            pt: {
                tags: ["Conceptual", "Branding", "Reservas"],
                titleMain: "VOLTA",
                titleItalic: "Lisboa ao seu ritmo.",
                lead: "Marca de tours privados em Lisboa que transforma colinas, miradouros e ruas históricas numa experiência leve, solar e fácil de reservar.",
                client: "Projeto Conceptual",
                year: "2026",
                scope: "Branding · Landing Page · UI Reservas",
                deliverable: "Identidade, landing page e ecrã de reservas.",
                challenge: "Destacar uma marca de passeios privados num mercado saturado de ofertas visuais desorganizadas e processos de reserva confusos.",
                solution: "Criámos uma identidade luminosa inspirada na luz de Lisboa, aliada a uma landing page visual e um fluxo de reserva claro em poucos passos.",
                highlights: [
                    { title: "Identidade Solar", desc: "Visual vibrante e memorável que capta o espírito das ruas lisboetas." },
                    { title: "Fluxo de Reserva", desc: "Seleção de percurso, horário e grupo desenhada para zero fricção." },
                    { title: "Foco Mobile", desc: "Pensado para viajantes que reservam diretamente no telemóvel." }
                ]
            },
            en: {
                tags: ["Conceptual", "Branding", "Booking"],
                titleMain: "VOLTA",
                titleItalic: "Lisbon at your pace.",
                lead: "A private tour brand turning Lisbon’s hills, viewpoints, and historic streets into a bright, effortless booking experience.",
                client: "Conceptual Project",
                year: "2026",
                scope: "Branding · Landing Page · Booking UI",
                deliverable: "Identity, landing page, and booking screen.",
                challenge: "Standing out in a crowded tourism market full of cluttered visuals and clunky reservation flows.",
                solution: "We crafted a sunlit brand identity paired with a crisp editorial landing page and a streamlined booking flow.",
                highlights: [
                    { title: "Sunlit Identity", desc: "Memorable visual language capturing the warmth of Lisbon’s streets." },
                    { title: "Frictionless Booking", desc: "Route, time, and group selection designed for fast conversion." },
                    { title: "Mobile-First", desc: "Built for travelers exploring and booking straight from their phone." }
                ]
            }
        },
        overseas: {
            num: "08 / 08",
            img: "cases/overseas.jpg",
            pt: {
                tags: ["Conceptual", "Website", "3D Interativo"],
                titleMain: "OVERSEAS",
                titleItalic: "Global Freight.",
                lead: "Website de logística internacional com modelos 3D interativos de transporte marítimo, rodoviário e aéreo, mapa global de rotas e planeamento de cargas.",
                client: "Projeto Conceptual",
                year: "2026",
                scope: "Identidade · Web Design · 3D",
                deliverable: "Identidade, website responsivo, frota 3D e mapa interativo.",
                challenge: "Transformar o universo técnico do transporte de mercadorias internacional numa experiência digital envolvente, clara e contemporânea.",
                solution: "Desenhámos uma interface de alto impacto com visualização interativa da frota (mar, terra e ar), mapa de ligações globais e fluxo intuitivo de planeamento de envios.",
                highlights: [
                    { title: "Frota 3D Interativa", desc: "Exploração visual dos meios marítimo, rodoviário e aéreo." },
                    { title: "Mapa de Rotas", desc: "Visualização clara das principais ligações comerciais internacionais." },
                    { title: "Planeamento Claro", desc: "Estrutura preparada para pedidos de cotação rápidos e objetivos." }
                ]
            },
            en: {
                tags: ["Conceptual", "Website", "Interactive 3D"],
                titleMain: "OVERSEAS",
                titleItalic: "Global Freight.",
                lead: "An international logistics website featuring interactive 3D ocean, road, and air transport models, a global route map, and shipment planning.",
                client: "Conceptual Project",
                year: "2026",
                scope: "Identity · Web Design · 3D",
                deliverable: "Identity, responsive website, 3D fleet, and interactive map.",
                challenge: "Turning the technical world of global freight logistics into an engaging, clear, and contemporary digital experience.",
                solution: "We designed a high-impact interface combining interactive 3D fleet exploration, a global route network map, and an intuitive quote workflow.",
                highlights: [
                    { title: "Interactive 3D Fleet", desc: "Visual exploration across ocean, road, and air freight modes." },
                    { title: "Global Route Map", desc: "Clear visualization of key international trade corridors." },
                    { title: "Streamlined Planning", desc: "Structured flow built for fast, accurate shipment inquiries." }
                ]
            }
        }
    };

    const slug = document.body.getAttribute("data-project") || "mussulanda";
    const data = cases[slug] || cases.mussulanda;
    const idx = Math.max(order.indexOf(slug), 0);
    const prevSlug = order[(idx - 1 + order.length) % order.length];
    const nextSlug = order[(idx + 1) % order.length];

    let comparePos = 50;

    function bindCompare(box) {
        const range = box.querySelector(".compare-range");
        const setPos = (value) => {
            comparePos = Math.round(Math.min(100, Math.max(0, value)));
            range.value = comparePos;
            box.style.setProperty("--pos", `${comparePos}%`);
        };
        const fromPointer = (e) => {
            const r = box.getBoundingClientRect();
            setPos(((e.clientX - r.left) / r.width) * 100);
        };
        box.addEventListener("pointerdown", (e) => {
            if (e.button !== 0) return;
            box.setPointerCapture(e.pointerId);
            fromPointer(e);
        });
        box.addEventListener("pointermove", (e) => {
            if (box.hasPointerCapture(e.pointerId)) fromPointer(e);
        });
        range.addEventListener("input", () => setPos(Number(range.value)));
    }

    function render() {
        const copy = data[lang];
        const ui = uiText[lang];
        document.documentElement.lang = lang;
        document.title = `${copy.titleMain} — V.GRAPHIKS`;

        const set = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.textContent = val;
        };

        set("ui-back", ui.back);
        set("case-num", data.num);
        set("case-title-main", copy.titleMain);
        set("case-title-italic", copy.titleItalic);
        set("case-lead", copy.lead);

        const tagsEl = document.getElementById("case-tags");
        if (tagsEl) {
            tagsEl.innerHTML = copy.tags.map((t) => `<span class="case-tag">${t}</span>`).join("");
        }

        set("lbl-client", ui.clientLabel);
        set("val-client", copy.client);
        set("lbl-year", ui.yearLabel);
        set("val-year", copy.year);
        set("lbl-scope", ui.scopeLabel);
        set("val-scope", copy.scope);
        set("lbl-deliverable", ui.deliverableLabel);
        set("val-deliverable", copy.deliverable);

        const showcase = document.getElementById("case-showcase");
        if (showcase) {
            showcase.classList.toggle("is-logo", Boolean(data.isLogo));
            if (data.isTypo) {
                showcase.innerHTML = `
                    <div class="case-showcase-typo">
                        <span class="st-kicker">${copy.typoKicker}</span>
                        <span class="st-word">${data.typoWord}</span>
                        <span class="st-sub">${copy.typoSub}</span>
                    </div>
                `;
            } else if (data.imgBefore) {
                showcase.innerHTML = `
                    <div class="compare" style="--pos:${comparePos}%">
                        <img src="${resolveCaseImg(data.img)}" alt="${copy.titleMain} — ${ui.compareAfter}" draggable="false">
                        <img class="compare-before" src="${resolveCaseImg(data.imgBefore)}" alt="${copy.titleMain} — ${ui.compareBefore}" draggable="false">
                        <span class="compare-label compare-label-before" aria-hidden="true">${ui.compareBefore}</span>
                        <span class="compare-label compare-label-after" aria-hidden="true">${ui.compareAfter}</span>
                        <input type="range" class="compare-range" min="0" max="100" value="${comparePos}" aria-label="${ui.compareAria}">
                        <span class="compare-handle" aria-hidden="true"><i>↔</i></span>
                    </div>
                    <p class="compare-note">${ui.compareNote}</p>
                `;
                bindCompare(showcase.querySelector(".compare"));
            } else {
                showcase.innerHTML = `<img src="${resolveCaseImg(data.img)}" alt="${copy.titleMain}">`;
            }
        }

        set("lbl-challenge", ui.challengeLabel);
        set("title-challenge", ui.challengeTitle);
        set("text-challenge", copy.challenge);

        set("lbl-solution", ui.solutionLabel);
        set("title-solution", ui.solutionTitle);
        set("text-solution", copy.solution);

        set("title-highlights", ui.highlightsTitle);
        const hGrid = document.getElementById("highlights-grid");
        if (hGrid) {
            hGrid.innerHTML = copy.highlights
                .map(
                    (h, i) => `
                    <div class="highlight-item">
                        <span class="highlight-num">0${i + 1}</span>
                        <strong>${h.title}</strong>
                        <p>${h.desc}</p>
                    </div>`
                )
                .join("");
        }

        const prevCard = document.getElementById("prev-project");
        const nextCard = document.getElementById("next-project");
        if (prevCard) {
            prevCard.href = `${prevSlug}.html`;
            set("prev-dir", ui.prevLabel);
            set("prev-title", cases[prevSlug][lang].titleMain);
        }
        if (nextCard) {
            nextCard.href = `${nextSlug}.html`;
            set("next-dir", ui.nextLabel);
            set("next-title", cases[nextSlug][lang].titleMain);
        }

        set("cta-prompt", ui.ctaPrompt);
        set("cta-btn-label", ui.ctaBtn);

        document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
            const act = btn.getAttribute("data-lang-switch") === lang;
            btn.classList.toggle("is-active", act);
            btn.setAttribute("aria-pressed", String(act));
        });
    }

    document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const next = btn.getAttribute("data-lang-switch");
            if (next === "pt" || next === "en") {
                lang = next;
                localStorage.setItem("site-language", lang);
                render();
            }
        });
    });

    const reveals = document.querySelectorAll("[data-reveal]");
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
        const obs = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add("is-visible");
                    obs.unobserve(e.target);
                }
            });
        }, { threshold: 0.1 });
        reveals.forEach((el) => obs.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add("is-visible"));
    }

    render();
})();
