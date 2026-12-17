(function () {
    "use strict";

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let activeLanguage = localStorage.getItem("site-language") || "pt";
    if (activeLanguage !== "pt" && activeLanguage !== "en") {
        activeLanguage = "pt";
    }

    const translations = {
        pt: {
            nav: ["Trabalhos", "Serviços", "Manifesto", "Contacto"],
            status: "Lisboa, PT · Disponível para projetos",
            heroTitle: 'Sistemas<br><span class="text-gradient">Visuais</span><br>Em Movimento<span class="accent-dot">.</span>',
            heroLead: "Construímos identidades, interfaces e experiências digitais onde a precisão geométrica encontra o ritmo cinético.",
            heroPrimaryCta: "Explorar Portfólio",
            heroSecondaryCta: "Iniciar Projeto",
            ticker: "BRANDING ✦ WEB DESIGN ✦ MOTION ✦ IDENTIDADE ✦ DIREÇÃO CRIATIVA ✦ ",
            projectsEyebrow: "01 / PORTFÓLIO",
            projectsHeading: "Trabalhos<br>Selecionados",
            filters: { all: "Todos", branding: "Branding", digital: "Digital", illustration: "Ilustração" },
            cursorView: "VER",
            projects: [
                {
                    tags: ["Branding", "Design Gráfico"],
                    title: "Identidade Bauhaus",
                    desc: "Uma identidade visual inspirada no movimento Bauhaus, com formas geométricas primárias e tipografia bold.",
                    year: "2024",
                    img: "files/project1.png"
                },
                {
                    tags: ["Ilustração", "Arte"],
                    title: "Linhas Orgânicas",
                    desc: "Ilustração abstrata com linhas fluidas e paleta terrosa.",
                    year: "2023",
                    img: "files/project2.png"
                },
                {
                    tags: ["Branding", "Print"],
                    title: "Surfari",
                    desc: "Branding completo para escola de surf — flyers, preçários e identidade visual.",
                    year: "2024",
                    img: "files/surf1.png"
                },
                {
                    tags: ["UI/UX", "App Design"],
                    title: "The Furnish",
                    desc: "Design de interface para e-commerce de mobiliário com experiência de compra intuitiva.",
                    year: "2024",
                    img: "files/app.png"
                },
                {
                    tags: ["Web Design", "E-commerce"],
                    title: "Furniture Store",
                    desc: "Web design para loja online de mobiliário com catálogo interativo.",
                    year: "2023",
                    img: "files/f1.png"
                },
                {
                    tags: ["Logo Design", "Branding"],
                    title: "Surfari — Logotipos",
                    desc: "Conceitos de logotipos para a marca Surfari, explorando formas marinhas.",
                    year: "2024",
                    img: "files/surf2.png"
                }
            ],
            servicesEyebrow: "02 / COMPETÊNCIAS",
            servicesHeading: "O Que<br>Construímos",
            servicesSubcopy: "Passe ou clique em cada disciplina para explorar o foco visual do estúdio.",
            services: [
                {
                    title: "Branding & Identidade",
                    desc: "Sistemas visuais completos — do símbolo à linguagem tipográfica — desenhados para marcas impossíveis de ignorar.",
                    chips: ["Logotipia", "Brand Guidelines", "Direção de Arte"]
                },
                {
                    title: "Web Design",
                    desc: "Websites e interfaces interativas onde performance, micro-animações e clareza trabalham em conjunto.",
                    chips: ["UI / UX", "Web Interativa", "Design Systems"]
                },
                {
                    title: "Social Media",
                    desc: "Narrativas visuais consistentes para canais digitais que transformam atenção em reconhecimento de marca.",
                    chips: ["Campanhas", "Motion Social", "Direção Visual"]
                },
                {
                    title: "Design Gráfico",
                    desc: "Peças impressas, packaging, cartazes e ilustração com rigor editorial e acabamento memorável.",
                    chips: ["Editorial", "Packaging", "Ilustração"]
                }
            ],
            aboutEyebrow: "03 / MANIFESTO",
            aboutHeading: "Onde a Forma<br>Ganha Ritmo",
            manifesto: "A V.GRAPHIKS é um atelier digital independente. Não desenhamos apenas superfícies — criamos sistemas visuais vivos que combinam geometria precisa, contraste audaz e movimento intencional.",
            stats: ["Projetos Entregues", "Clientes Satisfeitos", "Anos de Experiência"],
            process: [
                { title: "Descoberta", desc: "Mapeamos posicionamento, audiência e território visual antes do primeiro traço." },
                { title: "Direção", desc: "Definimos grelha, tipografia, cor e comportamento cinético como um sistema único." },
                { title: "Execução", desc: "Entregamos identidades e produtos digitais refinados ao último pixel." }
            ],
            contactEyebrow: "04 / CONTACTO",
            clockLabel: "LISBOA // HORA LOCAL",
            contactTitle: 'Vamos Criar<br>Algo <span class="text-gradient">Único.</span>',
            contactDesc: "Pronto para dar uma nova presença visual à sua marca? Fale connosco diretamente por email ou Instagram.",
            copyLabel: "Copiar",
            copiedLabel: "Copiado!",
            emailBtn: "ENVIAR EMAIL",
            instagramBtn: "INSTAGRAM",
            credits: "© 2026 V.GRAPHIKS — Todos os direitos reservados",
            backToTop: "Topo ↑",
            modalPrev: "← Anterior",
            modalNext: "Seguinte →",
            modalCloseAria: "Fechar projeto",
            langButton: "PT / EN",
            langAria: "Mudar para inglês"
        },
        en: {
            nav: ["Work", "Services", "Manifesto", "Contact"],
            status: "Lisbon, PT · Available for projects",
            heroTitle: 'Visual<br><span class="text-gradient">Systems</span><br>In Motion<span class="accent-dot">.</span>',
            heroLead: "We craft identities, interfaces and digital experiences where geometric precision meets kinetic rhythm.",
            heroPrimaryCta: "Explore Portfolio",
            heroSecondaryCta: "Start a Project",
            ticker: "BRANDING ✦ WEB DESIGN ✦ MOTION ✦ IDENTITY ✦ CREATIVE DIRECTION ✦ ",
            projectsEyebrow: "01 / PORTFOLIO",
            projectsHeading: "Selected<br>Works",
            filters: { all: "All", branding: "Branding", digital: "Digital", illustration: "Illustration" },
            cursorView: "VIEW",
            projects: [
                {
                    tags: ["Branding", "Graphic Design"],
                    title: "Bauhaus Identity",
                    desc: "A visual identity inspired by the Bauhaus movement, with primary geometric shapes and bold typography.",
                    year: "2024",
                    img: "files/project1.png"
                },
                {
                    tags: ["Illustration", "Art"],
                    title: "Organic Lines",
                    desc: "Abstract illustration featuring fluid linework and an earthy palette.",
                    year: "2023",
                    img: "files/project2.png"
                },
                {
                    tags: ["Branding", "Print"],
                    title: "Surfari",
                    desc: "Complete branding for a surf school — flyers, price lists and visual identity.",
                    year: "2024",
                    img: "files/surf1.png"
                },
                {
                    tags: ["UI/UX", "App Design"],
                    title: "The Furnish",
                    desc: "E-commerce furniture interface design built for an intuitive shopping experience.",
                    year: "2024",
                    img: "files/app.png"
                },
                {
                    tags: ["Web Design", "E-commerce"],
                    title: "Furniture Store",
                    desc: "Web design for an online furniture store with an interactive catalog.",
                    year: "2023",
                    img: "files/f1.png"
                },
                {
                    tags: ["Logo Design", "Branding"],
                    title: "Surfari — Logotypes",
                    desc: "Logo concepts for the Surfari brand exploring coastal and marine forms.",
                    year: "2024",
                    img: "files/surf2.png"
                }
            ],
            servicesEyebrow: "02 / CAPABILITIES",
            servicesHeading: "What We<br>Build",
            servicesSubcopy: "Hover or click each discipline to explore the studio's visual focus.",
            services: [
                {
                    title: "Branding & Identity",
                    desc: "Complete visual systems — from symbol to typographic voice — crafted for brands impossible to ignore.",
                    chips: ["Logotype", "Brand Guidelines", "Art Direction"]
                },
                {
                    title: "Web Design",
                    desc: "Interactive websites and interfaces where speed, micro-motion and clarity work as one.",
                    chips: ["UI / UX", "Interactive Web", "Design Systems"]
                },
                {
                    title: "Social Media",
                    desc: "Consistent visual narratives for digital channels that turn attention into brand recognition.",
                    chips: ["Campaigns", "Social Motion", "Visual Direction"]
                },
                {
                    title: "Graphic Design",
                    desc: "Print pieces, packaging, posters and illustration with editorial rigor and memorable finish.",
                    chips: ["Editorial", "Packaging", "Illustration"]
                }
            ],
            aboutEyebrow: "03 / MANIFESTO",
            aboutHeading: "Where Form<br>Finds Rhythm",
            manifesto: "V.GRAPHIKS is an independent digital atelier. We do not just decorate surfaces — we build living visual systems combining precise geometry, bold contrast and intentional motion.",
            stats: ["Projects Delivered", "Happy Clients", "Years of Experience"],
            process: [
                { title: "Discovery", desc: "We map positioning, audience and visual territory before drawing the first line." },
                { title: "Direction", desc: "We define grid, typography, color and kinetic behavior as a single system." },
                { title: "Execution", desc: "We ship identities and digital products refined down to the last pixel." }
            ],
            contactEyebrow: "04 / CONTACT",
            clockLabel: "LISBON // LOCAL TIME",
            contactTitle: "Let's Build<br>Something <span class=\"text-gradient\">Unique.</span>",
            contactDesc: "Ready to give your brand a sharper visual presence? Reach out directly via email or Instagram.",
            copyLabel: "Copy",
            copiedLabel: "Copied!",
            emailBtn: "SEND EMAIL",
            instagramBtn: "INSTAGRAM",
            credits: "© 2026 V.GRAPHIKS — All rights reserved",
            backToTop: "Top ↑",
            modalPrev: "← Previous",
            modalNext: "Next →",
            modalCloseAria: "Close project",
            langButton: "EN / PT",
            langAria: "Switch to Portuguese"
        }
    };

    const heroSection = document.getElementById("home");
    const heroTitle = document.querySelector("[data-hero-title]");

    /* =========================================================
       Hero Kinetic Word Reveal
       ========================================================= */
    function buildHeroWords(htmlString) {
        if (!heroTitle) return;
        const lines = htmlString.split("<br>");
        let out = "";
        let wordIndex = 0;

        lines.forEach((line, lIdx) => {
            const temp = document.createElement("div");
            temp.innerHTML = line;
            out += '<span class="line-mask">';
            Array.from(temp.childNodes).forEach((node) => {
                const delay = (wordIndex * 90).toFixed(0);
                if (node.nodeType === Node.TEXT_NODE) {
                    const text = node.textContent;
                    if (text.trim()) {
                        out += `<span class="word-anim" style="transition-delay:${delay}ms">${text}</span>`;
                        wordIndex += 1;
                    }
                } else if (node.nodeType === Node.ELEMENT_NODE) {
                    const cls = node.className ? ` ${node.className}` : "";
                    out += `<span class="word-anim${cls}" style="transition-delay:${delay}ms">${node.textContent}</span>`;
                    wordIndex += 1;
                }
            });
            out += "</span>";
            if (lIdx < lines.length - 1) out += "<br>";
        });

        heroTitle.innerHTML = out;
    }

    function scrambleHeroWords() {
        if (!heroTitle || prefersReducedMotion) return;
        const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789✦◆";
        const words = Array.from(heroTitle.querySelectorAll(".word-anim"));
        words.forEach((el, idx) => {
            const finalText = el.textContent || "";
            if (!finalText.trim()) return;
            let frame = 0;
            const totalFrames = 14 + idx * 3;
            const timer = window.setInterval(() => {
                frame += 1;
                const revealCount = Math.floor((frame / totalFrames) * finalText.length);
                let scrambled = "";
                for (let i = 0; i < finalText.length; i++) {
                    const ch = finalText[i];
                    if (ch === " " || ch === "." || i < revealCount) {
                        scrambled += ch;
                    } else {
                        scrambled += glyphs[Math.floor(Math.random() * glyphs.length)];
                    }
                }
                el.textContent = scrambled;
                if (frame >= totalFrames) {
                    el.textContent = finalText;
                    window.clearInterval(timer);
                }
            }, 34);
        });
    }

    function playHeroEntrance() {
        if (!heroSection) return;
        heroSection.classList.remove("is-ready");
        void heroSection.offsetWidth;
        heroSection.classList.add("is-ready");
        scrambleHeroWords();
    }

    /* =========================================================
       Prism Ring Preloader
       ========================================================= */
    function initPreloader() {
        const preloader = document.getElementById("preloader");
        const percentEl = document.getElementById("preloader-percent");
        const ringFill = document.getElementById("preloader-ring-fill");
        const circumference = 100;

        if (!preloader || !percentEl) {
            playHeroEntrance();
            return;
        }
        if (prefersReducedMotion) {
            preloader.style.display = "none";
            playHeroEntrance();
            return;
        }

        let pageReady = document.readyState === "complete";
        let opened = false;
        const countDuration = 1350;
        const startTime = performance.now();

        if (!pageReady) {
            window.addEventListener("load", () => {
                pageReady = true;
            }, { once: true });
            window.setTimeout(() => {
                pageReady = true;
            }, 2600);
        }

        const openPrism = () => {
            if (opened) return;
            opened = true;
            percentEl.textContent = "100%";
            if (ringFill) ringFill.style.strokeDashoffset = "0";
            preloader.classList.add("is-flash");

            window.setTimeout(() => {
                preloader.classList.add("is-open");
                playHeroEntrance();
                window.setTimeout(() => {
                    preloader.style.display = "none";
                }, 1550);
            }, 240);
        };

        const stepCounter = (now) => {
            if (opened) return;
            const elapsed = now - startTime;
            const rawProgress = Math.min(elapsed / countDuration, 1);
            const eased = 1 - Math.pow(1 - rawProgress, 3);
            const maxCap = pageReady ? 100 : 94;
            const value = Math.min(Math.round(eased * 100), maxCap);

            percentEl.textContent = `${String(value).padStart(2, "0")}%`;
            if (ringFill) {
                ringFill.style.strokeDashoffset = String(circumference * (1 - value / 100));
            }

            if (rawProgress >= 1 && pageReady) {
                openPrism();
            } else {
                window.requestAnimationFrame(stepCounter);
            }
        };

        window.requestAnimationFrame(stepCounter);
    }

    /* =========================================================
       Interactive Hero Neon Ribbons, Constellation & Shockwaves (60fps)
       ========================================================= */
    function initHeroCanvas() {
        const canvas = document.getElementById("hero-canvas");
        if (!canvas || prefersReducedMotion) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let mouseX = -9999;
        let mouseY = -9999;
        let smoothMX = 0;
        let smoothMY = 0;
        let isHeroVisible = true;
        let rafId = null;

        const ribbons = [
            { color: "0, 229, 255", amp: 42, freq: 0.0055, speed: 0.0016, yRatio: 0.34 },
            { color: "184, 255, 59", amp: 34, freq: 0.007, speed: -0.0013, yRatio: 0.50 },
            { color: "185, 103, 255", amp: 48, freq: 0.0046, speed: 0.0011, yRatio: 0.66 }
        ];

        const nodeColors = ["0, 229, 255", "184, 255, 59", "185, 103, 255", "255, 77, 41"];
        const nodes = [];
        const ripples = [];

        function seedNodes() {
            nodes.length = 0;
            const count = width < 768 ? 12 : 18;
            for (let i = 0; i < count; i++) {
                nodes.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.55,
                    vy: (Math.random() - 0.5) * 0.55,
                    r: 2 + (i % 3) * 0.6,
                    color: nodeColors[i % nodeColors.length]
                });
            }
        }

        function resize() {
            width = heroSection ? heroSection.offsetWidth : window.innerWidth;
            height = heroSection ? heroSection.offsetHeight : window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            smoothMX = width * 0.5;
            smoothMY = height * 0.5;
            seedNodes();
        }

        resize();
        window.addEventListener("resize", resize);

        if (isFinePointer) {
            window.addEventListener("mousemove", (e) => {
                if (!heroSection) return;
                const rect = heroSection.getBoundingClientRect();
                mouseX = e.clientX - rect.left;
                mouseY = e.clientY - rect.top;
            }, { passive: true });
        }

        if (heroSection) {
            heroSection.addEventListener("click", (e) => {
                const rect = heroSection.getBoundingClientRect();
                ripples.push({
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top,
                    r: 10,
                    maxR: Math.min(width, height) * 0.4,
                    alpha: 0.85,
                    color: nodeColors[ripples.length % nodeColors.length]
                });
            });
        }

        if ("IntersectionObserver" in window && heroSection) {
            const obs = new IntersectionObserver((entries) => {
                isHeroVisible = entries[0].isIntersecting;
                if (isHeroVisible && !rafId) {
                    rafId = window.requestAnimationFrame(draw);
                }
            }, { threshold: 0.05 });
            obs.observe(heroSection);
        }

        const pairDistSq = 155 * 155;
        const mouseDistSq = 190 * 190;

        function draw(time) {
            if (!isHeroVisible) {
                rafId = null;
                return;
            }
            ctx.clearRect(0, 0, width, height);

            if (mouseX > -1000) {
                smoothMX += (mouseX - smoothMX) * 0.08;
                smoothMY += (mouseY - smoothMY) * 0.08;
            }

            // Layer 1: Flowing Neon Energy Ribbons (fast dual-pass glow, zero shadowBlur)
            const step = width < 768 ? 36 : 32;
            for (let rIdx = 0; rIdx < ribbons.length; rIdx++) {
                const rb = ribbons[rIdx];
                const baseY = height * rb.yRatio;
                ctx.beginPath();
                for (let x = 0; x <= width; x += step) {
                    const wave1 = Math.sin(x * rb.freq + time * rb.speed + rIdx * 1.4) * rb.amp;
                    const wave2 = Math.cos(x * (rb.freq * 0.55) - time * (rb.speed * 0.8)) * (rb.amp * 0.45);
                    let mousePull = 0;
                    if (mouseX > -1000) {
                        const dx = x - smoothMX;
                        const dist = dx < 0 ? -dx : dx;
                        if (dist < 240) {
                            const factor = 1 - dist / 240;
                            mousePull = (smoothMY - baseY) * 0.22 * factor * factor;
                        }
                    }
                    const y = baseY + wave1 + wave2 + mousePull;
                    if (x === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                // Soft outer neon halo pass
                ctx.strokeStyle = `rgba(${rb.color}, 0.13)`;
                ctx.lineWidth = 7;
                ctx.stroke();
                // Crisp neon core pass
                ctx.strokeStyle = `rgba(${rb.color}, 0.52)`;
                ctx.lineWidth = 2;
                ctx.stroke();
            }

            // Layer 2: Lightweight Laser Constellation
            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                n.x += n.vx;
                n.y += n.vy;
                if (n.x < 0 || n.x > width) n.vx *= -1;
                if (n.y < 0 || n.y > height) n.vy *= -1;

                for (let j = i + 1; j < nodes.length; j++) {
                    const m = nodes[j];
                    const dx = n.x - m.x;
                    const dy = n.y - m.y;
                    const dSq = dx * dx + dy * dy;
                    if (dSq < pairDistSq) {
                        const a = (1 - dSq / pairDistSq) * 0.28;
                        ctx.beginPath();
                        ctx.moveTo(n.x, n.y);
                        ctx.lineTo(m.x, m.y);
                        ctx.strokeStyle = `rgba(${n.color}, ${a})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }

                if (mouseX > -1000) {
                    const mdx = mouseX - n.x;
                    const mdy = mouseY - n.y;
                    const mdSq = mdx * mdx + mdy * mdy;
                    if (mdSq < mouseDistSq) {
                        const ma = (1 - mdSq / mouseDistSq) * 0.65;
                        ctx.beginPath();
                        ctx.moveTo(n.x, n.y);
                        ctx.lineTo(mouseX, mouseY);
                        ctx.strokeStyle = `rgba(0, 229, 255, ${ma})`;
                        ctx.lineWidth = 1.4;
                        ctx.stroke();
                    }
                }

                ctx.beginPath();
                ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${n.color}, 0.85)`;
                ctx.fill();
            }

            // Layer 3: Click Shockwave Ripples (dual-ring, zero shadowBlur)
            for (let k = ripples.length - 1; k >= 0; k--) {
                const rp = ripples[k];
                rp.r += 5.5;
                rp.alpha *= 0.95;
                ctx.beginPath();
                ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(${rp.color}, ${rp.alpha * 0.25})`;
                ctx.lineWidth = 6;
                ctx.stroke();
                ctx.strokeStyle = `rgba(${rp.color}, ${rp.alpha})`;
                ctx.lineWidth = 2;
                ctx.stroke();
                if (rp.alpha < 0.03 || rp.r > rp.maxR) {
                    ripples.splice(k, 1);
                }
            }

            rafId = window.requestAnimationFrame(draw);
        }

        rafId = window.requestAnimationFrame(draw);
    }

    /* =========================================================
       Scroll Progress Bar & Navbar State + Sliding Hover Pill
       ========================================================= */
    const progressBar = document.getElementById("scroll-progress-bar");
    const navbar = document.getElementById("navbar");

    function updateScrollUI() {
        const scrollTop = window.scrollY;
        const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        if (progressBar) {
            progressBar.style.width = `${Math.min((scrollTop / maxScroll) * 100, 100)}%`;
        }
        if (navbar) {
            navbar.classList.toggle("is-scrolled", scrollTop > 24);
        }
    }
    updateScrollUI();
    window.addEventListener("scroll", updateScrollUI, { passive: true });

    const navLinksWrap = document.getElementById("nav-links");
    const navHoverPill = navLinksWrap ? navLinksWrap.querySelector(".nav-hover-pill") : null;
    if (navLinksWrap && navHoverPill && isFinePointer) {
        navLinksWrap.querySelectorAll("a").forEach((link) => {
            link.addEventListener("mouseenter", () => {
                navHoverPill.style.width = `${link.offsetWidth}px`;
                navHoverPill.style.transform = `translateX(${link.offsetLeft}px)`;
                navHoverPill.style.opacity = "1";
            });
        });
        navLinksWrap.addEventListener("mouseleave", () => {
            navHoverPill.style.opacity = "0";
        });
    }

    /* =========================================================
       Custom Adaptive Cursor & Magnetic Buttons
       ========================================================= */
    const cursorDot = document.getElementById("cursor");
    const cursorFollower = document.getElementById("cursor-follower");
    const cursorLabel = cursorFollower ? cursorFollower.querySelector(".cursor-label") : null;

    if (isFinePointer && !prefersReducedMotion && cursorDot && cursorFollower) {
        let mx = window.innerWidth / 2;
        let my = window.innerHeight / 2;
        let dx = mx;
        let dy = my;
        let fx = mx;
        let fy = my;
        let ready = false;

        document.addEventListener("mousemove", (e) => {
            mx = e.clientX;
            my = e.clientY;
            if (!ready) {
                ready = true;
                dx = mx;
                dy = my;
                fx = mx;
                fy = my;
                document.body.classList.add("cursor-ready");
            }
        }, { passive: true });

        document.addEventListener("mouseleave", () => {
            document.body.classList.remove("cursor-ready");
            ready = false;
        });

        const loopCursor = () => {
            dx += (mx - dx) * 0.35;
            dy += (my - dy) * 0.35;
            fx += (mx - fx) * 0.16;
            fy += (my - fy) * 0.16;

            cursorDot.style.left = `${dx}px`;
            cursorDot.style.top = `${dy}px`;
            cursorFollower.style.left = `${fx}px`;
            cursorFollower.style.top = `${fy}px`;
            window.requestAnimationFrame(loopCursor);
        };
        window.requestAnimationFrame(loopCursor);

        document.querySelectorAll("a, button, .service-card, .filter-btn").forEach((el) => {
            el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
            el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
        });

        document.querySelectorAll("[data-cursor-text]").forEach((el) => {
            el.addEventListener("mouseenter", () => {
                if (cursorLabel) cursorLabel.textContent = el.getAttribute("data-cursor-text") || "";
                document.body.classList.add("cursor-text");
            });
            el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-text"));
        });
    }

    if (isFinePointer && !prefersReducedMotion) {
        document.querySelectorAll(".magnetic").forEach((btn) => {
            btn.addEventListener("mousemove", (e) => {
                const r = btn.getBoundingClientRect();
                const ox = (e.clientX - r.left - r.width / 2) * 0.24;
                const oy = (e.clientY - r.top - r.height / 2) * 0.24;
                btn.style.transform = `translate3d(${ox}px, ${oy}px, 0)`;
            });
            btn.addEventListener("mouseleave", () => {
                btn.style.transform = "";
            });
        });
    }

    /* =========================================================
       3D Tilt, Glare & Spotlight Border Tracking
       ========================================================= */
    const heroCoords = document.getElementById("hero-coords");
    const tiltCard = document.getElementById("hero-tilt-card");

    function bindSpotlightAndTilt(el, maxTilt, updateCoords) {
        if (!el || !isFinePointer || prefersReducedMotion) return;
        el.addEventListener("mousemove", (e) => {
            const rect = el.getBoundingClientRect();
            const px = e.clientX - rect.left;
            const py = e.clientY - rect.top;
            el.style.setProperty("--mx", `${px}px`);
            el.style.setProperty("--my", `${py}px`);

            const nx = (px / rect.width - 0.5) * 2;
            const ny = (py / rect.height - 0.5) * 2;
            el.style.transform = `rotateX(${(-ny * maxTilt).toFixed(2)}deg) rotateY(${(nx * maxTilt).toFixed(2)}deg)`;

            if (updateCoords && heroCoords) {
                heroCoords.textContent = `X: ${String(Math.round(px)).padStart(3, "0")} · Y: ${String(Math.round(py)).padStart(3, "0")}`;
            }
        });
        el.addEventListener("mouseleave", () => {
            el.style.transform = "";
        });
    }

    bindSpotlightAndTilt(tiltCard, 12, true);
    document.querySelectorAll(".bento-card").forEach((card) => bindSpotlightAndTilt(card, 4, false));

    /* =========================================================
       Portfolio Category Filter
       ========================================================= */
    const filterBtns = document.querySelectorAll(".filter-btn");
    const bentoCards = document.querySelectorAll(".bento-card");

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.getAttribute("data-filter") || "all";
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            bentoCards.forEach((card) => {
                const cat = card.getAttribute("data-category");
                const match = filter === "all" || cat === filter;
                card.classList.toggle("is-hidden", !match);
                if (match) card.classList.add("is-visible");
            });
        });
    });

    /* =========================================================
       Services Sticky Stage Switcher
       ========================================================= */
    const serviceCards = document.querySelectorAll(".service-card");
    const servicesStage = document.querySelector(".services-stage");
    const stageImg = document.getElementById("service-stage-img");
    const stageNum = document.getElementById("service-stage-num");
    const stageTitle = document.getElementById("service-stage-title");
    const serviceNeons = [
        { hex: "#00e5ff", rgb: "0, 229, 255" },
        { hex: "#b8ff3b", rgb: "184, 255, 59" },
        { hex: "#b967ff", rgb: "185, 103, 255" },
        { hex: "#ff4d29", rgb: "255, 77, 41" }
    ];
    let activeServiceIdx = 0;

    function activateService(idx) {
        const card = serviceCards[idx];
        if (!card) return;
        activeServiceIdx = idx;

        serviceCards.forEach((c) => c.classList.remove("active"));
        card.classList.add("active");

        const neon = serviceNeons[idx] || serviceNeons[0];
        if (servicesStage) {
            servicesStage.style.setProperty("--stage-neon", neon.hex);
            servicesStage.style.setProperty("--stage-neon-rgb", neon.rgb);
        }

        const imgPath = card.getAttribute("data-service-img");
        const svcData = translations[activeLanguage].services[idx];

        if (stageNum) stageNum.textContent = `${String(idx + 1).padStart(2, "0")} / 04`;
        if (stageTitle && svcData) stageTitle.textContent = svcData.title;

        if (stageImg && imgPath && stageImg.getAttribute("src") !== imgPath) {
            stageImg.classList.add("is-switching");
            window.setTimeout(() => {
                stageImg.src = imgPath;
                stageImg.classList.remove("is-switching");
            }, 160);
        }
    }

    serviceCards.forEach((card, idx) => {
        card.addEventListener("mouseenter", () => activateService(idx));
        card.addEventListener("click", () => activateService(idx));
        card.addEventListener("focus", () => activateService(idx));
    });

    /* =========================================================
       Scroll-Scrubbed Manifesto Word Reveal
       ========================================================= */
    const manifestoEl = document.getElementById("manifesto-text");
    let manifestoWords = [];

    function buildManifestoWords(text) {
        if (!manifestoEl) return;
        const words = text.trim().split(/\s+/);
        manifestoEl.innerHTML = words
            .map((w) => `<span class="manifesto-word">${w}</span>`)
            .join(" ");
        manifestoWords = Array.from(manifestoEl.querySelectorAll(".manifesto-word"));
        updateManifestoScrub();
    }

    function updateManifestoScrub() {
        if (!manifestoEl || manifestoWords.length === 0) return;
        if (prefersReducedMotion) {
            manifestoWords.forEach((w) => w.classList.add("is-lit"));
            return;
        }
        const rect = manifestoEl.getBoundingClientRect();
        const vh = window.innerHeight;
        const start = vh * 0.85;
        const end = vh * 0.28;
        const progress = Math.min(Math.max((start - rect.top) / (start - end), 0), 1);
        const litCount = Math.floor(progress * manifestoWords.length);

        manifestoWords.forEach((word, idx) => {
            word.classList.toggle("is-lit", idx <= litCount);
        });
    }
    window.addEventListener("scroll", updateManifestoScrub, { passive: true });

    /* =========================================================
       Scroll Reveals & Stat Counters
       ========================================================= */
    const revealItems = document.querySelectorAll("[data-reveal]");
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
        const revealObs = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

        revealItems.forEach((el, idx) => {
            if (el.classList.contains("bento-card") || el.classList.contains("service-card")) {
                el.style.transitionDelay = `${(idx % 3) * 65}ms`;
            }
            revealObs.observe(el);
        });
    } else {
        revealItems.forEach((el) => el.classList.add("is-visible"));
    }

    const statNumbers = document.querySelectorAll("[data-count]");
    if (statNumbers.length > 0) {
        const runCounter = (el) => {
            const target = parseInt(el.getAttribute("data-count") || "0", 10);
            if (prefersReducedMotion) {
                el.textContent = String(target);
                return;
            }
            const duration = 1500;
            const start = performance.now();
            const step = (now) => {
                const p = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - p, 3);
                el.textContent = String(Math.round(target * eased));
                if (p < 1) window.requestAnimationFrame(step);
            };
            window.requestAnimationFrame(step);
        };

        if ("IntersectionObserver" in window && !prefersReducedMotion) {
            const countObs = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        runCounter(entry.target);
                        countObs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.45 });
            statNumbers.forEach((el) => countObs.observe(el));
        } else {
            statNumbers.forEach(runCounter);
        }
    }

    /* =========================================================
       Project Lightbox Modal (Prev / Next + Keyboard)
       ========================================================= */
    const modal = document.getElementById("project-modal");
    const modalImg = document.getElementById("modal-img");
    const modalTags = document.getElementById("modal-tags");
    const modalYear = document.getElementById("modal-year");
    const modalTitle = document.getElementById("modal-title");
    const modalDesc = document.getElementById("modal-desc");
    const modalClose = document.getElementById("modal-close");
    const modalPrev = document.getElementById("modal-prev");
    const modalNext = document.getElementById("modal-next");
    const modalBackdrop = modal ? modal.querySelector(".project-modal-backdrop") : null;
    let currentProjectIndex = 0;

    function renderModal(index) {
        const list = translations[activeLanguage].projects;
        currentProjectIndex = (index + list.length) % list.length;
        const p = list[currentProjectIndex];
        if (!p || !modalImg || !modalTags || !modalYear || !modalTitle || !modalDesc) return;

        modalImg.src = p.img;
        modalImg.alt = p.title;
        modalTags.innerHTML = p.tags.map((t) => `<span>${t}</span>`).join("");
        modalYear.textContent = p.year;
        modalTitle.textContent = p.title;
        modalDesc.textContent = p.desc;
    }

    function openModal(index) {
        if (!modal) return;
        renderModal(index);
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");
        if (modalClose) modalClose.focus();
    }

    function closeModal() {
        if (!modal || !modal.classList.contains("open")) return;
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("no-scroll");
    }

    bentoCards.forEach((card) => {
        const idx = parseInt(card.getAttribute("data-project-index") || "0", 10);
        card.addEventListener("click", () => openModal(idx));
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openModal(idx);
            }
        });
    });

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
    if (modalPrev) modalPrev.addEventListener("click", () => renderModal(currentProjectIndex - 1));
    if (modalNext) modalNext.addEventListener("click", () => renderModal(currentProjectIndex + 1));

    /* =========================================================
       Mobile Menu, Smooth Anchors & Back To Top
       ========================================================= */
    const hamburger = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobile-menu");

    function setMobileMenu(open) {
        if (!hamburger || !mobileMenu) return;
        hamburger.classList.toggle("active", open);
        mobileMenu.classList.toggle("active", open);
        hamburger.setAttribute("aria-expanded", String(open));
        mobileMenu.setAttribute("aria-hidden", String(!open));
        document.body.classList.toggle("no-scroll", open);
    }

    if (hamburger && mobileMenu) {
        hamburger.addEventListener("click", () => setMobileMenu(!mobileMenu.classList.contains("active")));
        mobileMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => setMobileMenu(false));
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeModal();
            setMobileMenu(false);
        } else if (modal && modal.classList.contains("open")) {
            if (e.key === "ArrowLeft") renderModal(currentProjectIndex - 1);
            if (e.key === "ArrowRight") renderModal(currentProjectIndex + 1);
        }
    });

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (e) => {
            const targetId = anchor.getAttribute("href");
            if (!targetId || targetId === "#") return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
            }
        });
    });

    const backToTop = document.getElementById("back-to-top");
    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
        });
    }

    /* =========================================================
       Live Lisbon Clock & Copy Email
       ========================================================= */
    const clockEl = document.getElementById("clock");
    const clockH = document.getElementById("clock-h");
    const clockM = document.getElementById("clock-m");
    const clockS = document.getElementById("clock-s");

    if (clockEl && clockH && clockM && clockS) {
        let lastSec = "";
        const updateClock = () => {
            let formatted = "";
            try {
                formatted = new Date().toLocaleTimeString("pt-PT", {
                    timeZone: "Europe/Lisbon",
                    hour12: false
                });
            } catch (_err) {
                const d = new Date();
                formatted = [d.getHours(), d.getMinutes(), d.getSeconds()]
                    .map((v) => String(v).padStart(2, "0"))
                    .join(":");
            }
            const parts = formatted.split(":");
            if (parts.length === 3) {
                clockH.textContent = parts[0].padStart(2, "0");
                clockM.textContent = parts[1].padStart(2, "0");
                const sec = parts[2].padStart(2, "0");
                clockS.textContent = sec;
                if (sec !== lastSec && !prefersReducedMotion) {
                    lastSec = sec;
                    clockS.classList.add("is-tick");
                    window.setTimeout(() => clockS.classList.remove("is-tick"), 180);
                }
            }
        };
        updateClock();
        window.setInterval(updateClock, 1000);
    }

    const copyEmailBtn = document.getElementById("copy-email-btn");
    const copyEmailBadge = copyEmailBtn ? copyEmailBtn.querySelector(".copy-email-badge") : null;
    let copyTimer = null;

    if (copyEmailBtn && copyEmailBadge) {
        copyEmailBtn.addEventListener("click", async () => {
            const email = copyEmailBtn.getAttribute("data-email") || "v.graphikscorp@gmail.com";
            try {
                await navigator.clipboard.writeText(email);
            } catch (_err) {
                const ta = document.createElement("textarea");
                ta.value = email;
                ta.style.position = "fixed";
                ta.style.opacity = "0";
                document.body.appendChild(ta);
                ta.select();
                document.execCommand("copy");
                document.body.removeChild(ta);
            }
            copyEmailBadge.textContent = translations[activeLanguage].copiedLabel;
            if (copyTimer) window.clearTimeout(copyTimer);
            copyTimer = window.setTimeout(() => {
                copyEmailBadge.textContent = translations[activeLanguage].copyLabel;
            }, 1800);
        });
    }

    /* =========================================================
       PT / EN Bilingual System
       ========================================================= */
    const langToggle = document.getElementById("language-toggle");
    const mobileLangToggle = document.getElementById("mobile-language-toggle");

    function applyLanguage(lang, animateHero) {
        const copy = translations[lang];
        if (!copy) return;

        activeLanguage = lang;
        document.documentElement.lang = lang;
        localStorage.setItem("site-language", lang);

        document.querySelectorAll("#nav-links a").forEach((a, i) => {
            if (copy.nav[i]) a.textContent = copy.nav[i];
        });

        document.querySelectorAll("#mobile-menu .mobile-menu-links a").forEach((a, i) => {
            const numSpan = a.querySelector("span");
            if (copy.nav[i] && numSpan) {
                a.innerHTML = `${numSpan.outerHTML}${copy.nav[i]}`;
            }
        });

        const statusText = document.querySelector(".status-text");
        if (statusText) statusText.textContent = copy.status;

        buildHeroWords(copy.heroTitle);
        if (animateHero) playHeroEntrance();

        const heroLead = document.querySelector(".hero-lead");
        if (heroLead) heroLead.textContent = copy.heroLead;

        const heroPrimary = document.querySelector(".btn-primary span");
        if (heroPrimary) heroPrimary.textContent = copy.heroPrimaryCta;

        const heroSecondary = document.querySelector(".btn-ghost span");
        if (heroSecondary) heroSecondary.textContent = copy.heroSecondaryCta;

        document.querySelectorAll(".ticker-group span").forEach((s) => {
            s.textContent = copy.ticker;
        });

        const projectsEyebrow = document.querySelector("#projects .eyebrow");
        if (projectsEyebrow) projectsEyebrow.textContent = copy.projectsEyebrow;

        const projectsHeading = document.querySelector("#projects h2");
        if (projectsHeading) projectsHeading.innerHTML = copy.projectsHeading;

        filterBtns.forEach((btn) => {
            const key = btn.getAttribute("data-filter");
            if (key && copy.filters[key]) btn.textContent = copy.filters[key];
        });

        bentoCards.forEach((card, i) => {
            const p = copy.projects[i];
            if (!p) return;
            card.setAttribute("data-cursor-text", copy.cursorView);
            card.setAttribute("aria-label", `${copy.cursorView} ${p.title}`);
            const tagsEl = card.querySelector(".bento-tags");
            if (tagsEl) tagsEl.innerHTML = p.tags.map((t) => `<span>${t}</span>`).join("");
            const h3 = card.querySelector("h3");
            if (h3) h3.textContent = p.title;
            const desc = card.querySelector("p");
            if (desc) desc.textContent = p.desc;
            const year = card.querySelector(".bento-year");
            if (year) year.textContent = p.year;
        });

        const servicesEyebrow = document.querySelector("#services .eyebrow");
        if (servicesEyebrow) servicesEyebrow.textContent = copy.servicesEyebrow;

        const servicesHeading = document.querySelector("#services h2");
        if (servicesHeading) servicesHeading.innerHTML = copy.servicesHeading;

        const servicesSub = document.querySelector("#services .section-subcopy");
        if (servicesSub) servicesSub.textContent = copy.servicesSubcopy;

        serviceCards.forEach((card, i) => {
            const svc = copy.services[i];
            if (!svc) return;
            const h3 = card.querySelector("h3");
            if (h3) h3.textContent = svc.title;
            const desc = card.querySelector(".service-desc");
            if (desc) desc.textContent = svc.desc;
            const chips = card.querySelector(".service-chips");
            if (chips) chips.innerHTML = svc.chips.map((c) => `<span>${c}</span>`).join("");
        });
        if (stageTitle && copy.services[activeServiceIdx]) {
            stageTitle.textContent = copy.services[activeServiceIdx].title;
        }

        const aboutEyebrow = document.querySelector("#about .eyebrow");
        if (aboutEyebrow) aboutEyebrow.textContent = copy.aboutEyebrow;

        const aboutHeading = document.querySelector("#about h2");
        if (aboutHeading) aboutHeading.innerHTML = copy.aboutHeading;

        buildManifestoWords(copy.manifesto);

        document.querySelectorAll(".stat-label").forEach((el, i) => {
            if (copy.stats[i]) el.textContent = copy.stats[i];
        });

        document.querySelectorAll(".process-step").forEach((step, i) => {
            const proc = copy.process[i];
            if (!proc) return;
            const h4 = step.querySelector("h4");
            if (h4) h4.textContent = proc.title;
            const p = step.querySelector("p");
            if (p) p.textContent = proc.desc;
        });

        const contactEyebrow = document.querySelector("#contact .eyebrow");
        if (contactEyebrow) contactEyebrow.textContent = copy.contactEyebrow;

        const clockLabel = document.querySelector(".clock-label");
        if (clockLabel) clockLabel.textContent = copy.clockLabel;

        const contactTitle = document.querySelector(".contact-title");
        if (contactTitle) contactTitle.innerHTML = copy.contactTitle;

        const contactDesc = document.querySelector(".contact-desc");
        if (contactDesc) contactDesc.textContent = copy.contactDesc;

        if (copyEmailBadge) copyEmailBadge.textContent = copy.copyLabel;

        const emailSpan = document.querySelector("#email-btn span");
        if (emailSpan) emailSpan.textContent = copy.emailBtn;

        const igSpan = document.querySelector("#instagram-btn span");
        if (igSpan) igSpan.textContent = copy.instagramBtn;

        const credits = document.querySelector(".credits");
        if (credits) credits.textContent = copy.credits;

        const topSpan = document.querySelector("#back-to-top span");
        if (topSpan) topSpan.textContent = copy.backToTop;

        if (modalPrev) modalPrev.textContent = copy.modalPrev;
        if (modalNext) modalNext.textContent = copy.modalNext;
        if (modalClose) modalClose.setAttribute("aria-label", copy.modalCloseAria);

        [langToggle, mobileLangToggle].forEach((btn) => {
            if (btn) {
                btn.textContent = copy.langButton;
                btn.setAttribute("aria-label", copy.langAria);
            }
        });
    }

    [langToggle, mobileLangToggle].forEach((btn) => {
        if (!btn) return;
        btn.addEventListener("click", () => {
            applyLanguage(activeLanguage === "pt" ? "en" : "pt", true);
            setMobileMenu(false);
        });
    });

    applyLanguage(activeLanguage, false);
    initHeroCanvas();
    initPreloader();
})();
