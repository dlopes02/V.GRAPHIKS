# V.GRAPHIKS — Estúdio de Design & Consultoria em IA

Site de portfólio estático da **V.GRAPHIKS**, um estúdio independente de design gráfico e consultoria em inteligência artificial sediado em Lisboa, Portugal.

Site online: https://v-graphiks.vercel.app/

## Tecnologias

- **HTML5, CSS3, JavaScript (ES6+)** — sem ferramentas de build, bundlers ou dependências em runtime.
- **Tipografia**: Google Fonts (`Syne`, `Inter`, `JetBrains Mono`).
- **Paleta de cores**: Warm Paper (`#F4F1EA`), Klein Cobalt (`#153CE8`), Deep Carbon (`#101216`), Acid Lime (`#D4F03C`).

## Estrutura

```text
.
├── index.html              # Página principal
├── style.css               # Estilos globais
├── script.js               # Motor bilingue PT/EN, vista Galeria/Índice, arquivo com lightbox e navegação móvel
├── projects/
│   ├── *.html              # 8 páginas dedicadas de casos de estudo (bilingues)
│   ├── project.css         # Estilos das páginas de projeto
│   └── project.js          # Interatividade das páginas de projeto
└── assets/
    ├── favicon.svg         # Emblema vetorial da marca
    └── images/
        ├── cases/          # Imagens dos casos de estudo em destaque
        └── archive/        # Imagens da galeria de arquivo e pré-visualizações de serviços
```

## Pré-visualização Local & Publicação

Abre o ficheiro `index.html` diretamente no browser ou serve a raiz do repositório com qualquer servidor de ficheiros estáticos.

O site é publicado diretamente a partir da raiz do repositório na **Vercel** e no **GitHub Pages**, sem necessidade de build.

---

© 2026 V.GRAPHIKS — Todos os direitos reservados.
