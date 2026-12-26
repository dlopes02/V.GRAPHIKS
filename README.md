# V.GRAPHIKS — Estúdio de Design & Consultoria em IA

[![Site Online](https://img.shields.io/badge/Live-v--graphiks.vercel.app-153CE8?style=flat-square&logo=vercel&logoColor=white)](https://v-graphiks.vercel.app/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](#tecnologias)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](#tecnologias)
[![JavaScript ES6+](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=101216)](#tecnologias)
[![Zero Dependências](https://img.shields.io/badge/Dependências-Zero-D4F03C?style=flat-square&labelColor=101216)](#tecnologias)
[![Idiomas](https://img.shields.io/badge/Idiomas-PT%20%7C%20EN-101216?style=flat-square)](#funcionalidades-principais)

Website de portfólio oficial da **V.GRAPHIKS**, um estúdio independente de **design gráfico, branding, web design e consultoria de Inteligência Artificial** sediado em **Lisboa, Portugal**.

Construído em **HTML5, CSS3 e JavaScript puro (ES6+)** — sem frameworks, bundlers nem dependências em runtime — com foco em identidade visual cinética, desempenho imediato, suporte bilingue completo e acessibilidade.

**Site online:** https://v-graphiks.vercel.app/

---

## Índice

- [Funcionalidades Principais](#funcionalidades-principais)
- [Portfólio & Casos de Estudo](#portfólio--casos-de-estudo)
- [Serviços Apresentados](#serviços-apresentados)
- [Sistema de Design](#sistema-de-design)
- [Tecnologias](#tecnologias)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Execução Local](#execução-local)
- [Publicação (Deploy)](#publicação-deploy)
- [Contacto & Direitos](#contacto--direitos)

---

## Funcionalidades Principais

### Experiência & Interface
- **Motor Bilingue (PT / EN)**: tradução integral de conteúdos, metadados SEO (`<title>`, `meta[name="description"]`, `lang`) e páginas de casos de estudo, com persistência automática em `localStorage`.
- **Preloader & Identidade Cinética**: animação de entrada (~600 ms), escultura geométrica no *hero* com *parallax* reativo ao cursor e *dock* de navegação flutuante com indicador de secção ativo sincronizado com o *scroll*.
- **Portfólio em Vista Dupla (`Galeria` / `Índice`)**: alternância imediata entre grelha visual editorial e lista em índice técnico, acompanhada de **pré-visualização flutuante** ao passar o cursor (incluindo cartões tipográficos).
- **Filtros Dinâmicos**: filtragem por categoria (`Todos`, `Branding`, `Web & Digital`, `IA & Automação`, `Ilustração`) com indicador deslizante e contador automático de projetos visíveis.
- **Arquivo de Estúdio com Lightbox**: galeria interativa para projetos de arquivo (2023–2024) com navegação cíclica filtrada.
- **Serviços, FAQ & Contacto**: abas interativas de serviços, acordeão FAQ fluido, relógio em tempo real no fuso horário de Lisboa (`Europe/Lisbon`) e botão de cópia rápida do endereço de email para a área de transferência.

### Acessibilidade & Desempenho
- **Navegação por Teclado & Focus Trap**: *skip-link* para o conteúdo principal, *focus trap* completo no *drawer* móvel e na *lightbox* (`Tab`, `Shift+Tab`, `Esc`, `←`, `→`), com restauro de foco ao fechar.
- **Semântica ARIA**: gestão explícita de `aria-modal`, `aria-hidden`, `aria-expanded`, `aria-selected` e `aria-pressed`.
- **Preferência de Movimento**: deteção de `prefers-reduced-motion` que desativa *preloader*, *parallax*, pré-visualizações flutuantes e animações de *scroll*.
- **Zero Overhead**: carregamento imediato sem etapas de compilação, imagens otimizadas (`.webp` / `.jpg` / `.png`) e emblema vetorial (`assets/favicon.svg`).

---

## Portfólio & Casos de Estudo

O site inclui **8 páginas dedicadas de casos de estudo** em `projects/`, todas bilingues (PT/EN) e interligadas com navegação anterior/seguinte:

| # | Projeto | Disciplinas | Tipo | Ficheiro |
| :-: | :--- | :--- | :--- | :--- |
| `01` | **Mussulanda** — *Uma marca em movimento* | Logotipia · Direção Visual | Cliente real | [`projects/mussulanda.html`](projects/mussulanda.html) |
| `02` | **FOREST** — *Arquitetura enraizada* | Identidade · Web Design · 3D (WebGL) | Conceptual | [`projects/forest.html`](projects/forest.html) |
| `03` | **LISBOA LIVING** — *Virtual Staging & Luz IA* | Edição IA · Virtual Staging · Imobiliária | Projeto IA | [`projects/lisboa-living.html`](projects/lisboa-living.html) |
| `04` | **KAIROS OPS** — *Consultoria & Automação IA* | Consultoria IA · Formação · Workflows | Projeto IA | [`projects/kairos-ops.html`](projects/kairos-ops.html) |
| `05` | **FORMA** — *Arquitetura & Construção* | Direção Criativa · Web Design | Conceptual | [`projects/forma.html`](projects/forma.html) |
| `06` | **LEXORA** — *Advocacia Empresarial* | Identidade · Direção Digital · Web Design | Conceptual | [`projects/lexora.html`](projects/lexora.html) |
| `07` | **VOLTA** — *Lisboa ao seu ritmo* | Branding · Landing Page · UI Reservas | Conceptual | [`projects/volta.html`](projects/volta.html) |
| `08` | **OVERSEAS** — *Global Freight* | Identidade · Website · 3D Interativo | Conceptual | [`projects/overseas.html`](projects/overseas.html) |

Além dos casos de estudo, a secção **Arquivo de Estúdio (2023–2024)** reúne **6 peças** (*Identidade Bauhaus*, *Linhas Orgânicas*, *Surfari*, *The Furnish*, *Furniture Store* e *Surfari — Logótipos*) exploráveis em *lightbox*.

---

## Serviços Apresentados

Organizados em duas frentes filtráveis na secção `#services`:

- **Design & Marca**: Branding & Identidade, Web Design, Social Media e Design Gráfico.
- **Inteligência Artificial**: Edição de Imagem com IA (incluindo *virtual staging* imobiliário em 24 h), Visuais & Mockups com IA, Formação & Estratégia de IA para equipas e Workflows & Agentes de IA (email, WhatsApp, CRM e documentos).

---

## Sistema de Design

### Paleta de Cores

| Cor | Token CSS | Código Hex | Utilização |
| :--- | :--- | :---: | :--- |
| **Warm Paper** | `--paper` | `#F4F1EA` | Fundo principal editorial |
| **Klein Cobalt** | `--cobalt` | `#153CE8` | Acento primário, destaque tipográfico e secções de impacto |
| **Deep Carbon** | `--carbon` | `#101216` | Texto principal, superfícies escuras e contraste elevado |
| **Acid Lime** | `--lime` | `#D4F03C` | Acento secundário, CTAs e estados de seleção |

### Tipografia (Google Fonts)

- **Display / Títulos**: `Syne` (700, 800)
- **Corpo / Interface**: `Inter` (400, 500, 600)
- **Metadados / Índices / Relógio**: `JetBrains Mono` (400, 500)

---

## Tecnologias

- **HTML5** semântico com metadados Open Graph e estrutura acessível.
- **CSS3** moderno (`:root` custom properties, `clamp()`, Grid, Flexbox, animações com `cubic-bezier` e media queries responsivas).
- **JavaScript (ES6+)** encapsulado em IIFE, `IntersectionObserver`, `requestAnimationFrame`, Clipboard API e `localStorage`.

---

## Estrutura do Projeto

```text
V.GRAPHIKS/
├── index.html                  # Página principal (Hero, Portfólio, Arquivo, Serviços, Sobre, FAQ, Contacto)
├── style.css                   # Sistema de design, layout responsivo, animações e componentes
├── script.js                   # Motor i18n PT/EN, filtros, vista Galeria/Índice, lightbox, drawer e relógio
├── README.md                   # Documentação do repositório
├── .gitignore                  # Exclusões do Git
├── projects/
│   ├── project.css             # Estilos partilhados das páginas de casos de estudo
│   ├── project.js              # Conteúdo bilingue e renderização dinâmica dos 8 casos de estudo
│   ├── mussulanda.html         # Caso de estudo 01 — Mussulanda
│   ├── forest.html             # Caso de estudo 02 — FOREST
│   ├── lisboa-living.html      # Caso de estudo 03 — LISBOA LIVING
│   ├── kairos-ops.html         # Caso de estudo 04 — KAIROS OPS
│   ├── forma.html              # Caso de estudo 05 — FORMA
│   ├── lexora.html             # Caso de estudo 06 — LEXORA
│   ├── volta.html              # Caso de estudo 07 — VOLTA
│   └── overseas.html           # Caso de estudo 08 — OVERSEAS
└── assets/
    ├── favicon.svg             # Emblema vetorial SVG da marca V.GRAPHIKS
    └── images/
        ├── cases/              # Imagens dos casos de estudo em destaque (.webp / .jpg)
        └── archive/            # Imagens da galeria de arquivo e pré-visualizações de serviços (.png)
```

---

## Execução Local

Como o projeto não utiliza ferramentas de build nem dependências externas, podes pré-visualizá-lo imediatamente de qualquer uma das seguintes formas:

### 1. Clonar o repositório

```bash
git clone https://github.com/dlopes02/V.GRAPHIKS.git
cd V.GRAPHIKS
```

### 2. Servir localmente

Podes abrir o ficheiro `index.html` diretamente no browser ou iniciar um servidor estático local na raiz do repositório:

```bash
# Com Python 3
python -m http.server 8000

# Ou com Node.js
npx serve .
```

Em seguida, abre `http://localhost:8000` (ou a porta indicada pelo comando) no browser.

---

## Publicação (Deploy)

O projeto está preparado para alojamento estático direto a partir da raiz do repositório, **sem comando de build** e com diretório de saída `.`:

- **Vercel** (produção atual): liga o repositório e faz *deploy* automático em cada *push* para `main`.
- **GitHub Pages**: ativa Pages no ramo `main` na pasta raiz (`/`).

---

## Contacto & Direitos

- **Website**: https://v-graphiks.vercel.app/
- **Email**: v.graphikscorp@gmail.com
- **Telefone / WhatsApp**: +351 933 402 201
- **Localização**: Lisboa, Portugal

---

© 2026 **V.GRAPHIKS** — Todos os direitos reservados.
