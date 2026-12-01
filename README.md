# 🥖 Pão Lab — Laboratório de Panificação Artesanal

> Aplicação web responsiva para registro, acompanhamento e análise de experimentos de panificação artesanal integrada a dados meteorológicos em tempo real.

---

## 👤 Autor

- **Nome Completo:** Erick Serpe
- **Curso:** Tecnologia em Sistemas para Internet / Ciência da Computação
- **Instituição:** Universidade Tecnológica Federal do Paraná (UTFPR)

---

## 📝 Descrição do Projeto

O **Pão Lab** é uma aplicação voltada para padeiros artesanais e entusiastas de _sourdough_ (fermentação natural) registrarem e compararem seus experimentos de massa. Em vez de receitas estáticas, o sistema registra ensaios técnicos variando a hidratação (%), os tipos de farinha, a porcentagem de levain e os tempos de fermentação.

A aplicação integra a **Open-Meteo API** para consultar automaticamente a temperatura e a umidade da cidade no momento do teste, correlacionando o clima com a qualidade final do miolo, crosta e fermentação. Os dados dos experimentos são persistidos via **JSON Server** (REST API fake), enquanto as preferências da interface (como favoritos e tema) são gerenciadas no `localStorage`.

---

## 🎨 Prototipação & Design System

- **🧪 Protótipo navegável no Stitch (8 telas, mobile + desktop):** [Acessar Protótipo](https://stitch.withgoogle.com/projects/1469762731380819316)
- **🎨 Refinamento no Figma:** _não utilizado (protótipo feito integralmente no Stitch)_
- **📐 Design System:** [Documentação do Design System](docs/design-system.md)
- **📐 Arquitetura de Software:** [Documentação de Arquitetura](docs/architecture.md)

---

## 🛠️ Framework CSS & Dependências

- **Framework CSS:** [Bootstrap 5.3.8](https://getbootstrap.com/)
- **Bibliotecas & Dependências JavaScript:**
  - [Bootstrap 5 Bundle JS](https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js) (Navbar, Cards, Modais, Tooltips)
  - [jQuery 3.7.1](https://jquery.com/) (Manipulação do DOM e animações)
  - [jQuery Mask Plugin 1.14.16](https://cdnjs.cloudflare.com/ajax/libs/jquery.mask/1.14.16/jquery.mask.min.js) (Máscaras de inputs no formulário)
  - [Open-Meteo API](https://open-meteo.com/) (Fetch API meteorológica pública)
  - [JSON Server 0.17.4](https://github.com/typicode/json-server) (Backend RESTful fake local)
  - [Sass](https://sass-lang.com/) (pré-processador CSS, dev)
  - ESLint + Prettier (qualidade de código, dev)

📄 Versões exatas, critérios de avaliação e justificativa técnica completa em **[`docs/spec.md`](docs/spec.md)**.

### Por que Bootstrap 5?

Entre os frameworks avaliados (Bootstrap, Materialize, BeerCSS, Bulma), o Bootstrap 5.3.8 venceu em 3 dos critérios analisados: (1) **responsividade** — grid de 12 colunas com breakpoints que já cobrem exatamente as duas versões do protótipo (mobile/desktop); (2) **componentes prontos** — Cards, Navbar, Modal e Offcanvas cobrem literalmente as 3 substituições planejadas no protótipo (Navbar, Cards de experimento, Modal de exclusão); (3) **saúde do projeto** — é o único framework Active LTS entre os avaliados, com release estável em agosto de 2025 e ecossistema/documentação muito acima dos concorrentes. Desde a v5.0 não depende mais de jQuery para os componentes interativos (Popper.js via bundle), o que simplifica o carregamento de scripts.

### Por que Open-Meteo?

Não exige API key (sem cadastro/autenticação, o que elimina um ponto de fricção pro escopo do projeto), tem endpoint simples via `fetch` puro, documentação clara, e os dados de temperatura/umidade atual se conectam diretamente ao valor central do app: relacionar clima real à fermentação (US02 do PRD).

---

## 🌐 Link para o Site em Produção

- **URL do Deploy (GitHub Pages):** [https://erickserpe.github.io/pao-lab/](https://erickserpe.github.io/pao-lab/)

---

## ✅ Checklist de Funcionalidades

### Escopo mínimo

- [x] Pelo menos 3 páginas HTML distintas (`painel`, `laboratorio`, `novo-experimento`, `detalhes-experimento`)
- [x] Todas as páginas responsivas (mobile e desktop)
- [x] Componentes do Bootstrap (Card, Navbar/Offcanvas, Modal, Toast, Badge, Form, Table)
- [x] Formulário com campos obrigatórios e validação (HTML5 + Regex + Bootstrap)
- [x] Persistência com Web Storage (`localStorage` e `sessionStorage`)
- [x] Listagem em cards com editar/excluir
- [x] Integração com JSON Server (duas entidades: `experimentos` e `farinhas`)
- [x] Consumo de API pública (Open-Meteo)

### RA1 — Frameworks CSS e layouts responsivos

- [x] **ID 01** — Protótipo mobile e desktop no Stitch.
- [x] **ID 02** — Layout com o grid/flex do Bootstrap 5 (`row`, `col-*`, `d-flex`).
- [x] **ID 03** — Layout em CSS puro com Grid (`.pl-metricas`, `scss/main.scss`).
- [x] **ID 04** — Componentes Bootstrap (cards, buttons, badges) e componentes JS (Modal, Toast, Offcanvas).
- [x] **ID 05** — Unidades relativas (`rem`, `em`, `%`, `vh`, `vw`) e função `rem()` no Sass.
- [x] **ID 06** — Design System aplicado ([docs/design-system.md](docs/design-system.md)).
- [x] **ID 07** — Sass (SCSS) com variáveis, mixins (`a-partir-de`, `cartao`) e função (`rem()`) em `scss/`.
- [x] **ID 08** — Tipografia fluida com `clamp()` (`.pl-titulo-pagina`, hero, `body`).
- [x] **ID 09** — Imagem responsiva com `object-fit: cover` e container com `aspect-ratio`.
- [x] **ID 10** — Imagens em WebP com `<picture>` + `srcset`/`sizes` (`assets/img`).

### RA2 — Formulários e validações

- [x] **ID 11** — Validação nativa (`required`, `min`, `max`, `minlength`, `maxlength`) com mensagens de erro/sucesso.
- [x] **ID 12** — Regex para nome, data (dd/mm/aaaa) e temperatura manual (`js/pages/novo-experimento.js`).
- [x] **ID 13** — Radio (categoria), select (farinha, notas, cidade, ordenação) e checkbox (favorito).
- [x] **ID 14** — `localStorage` (cidade escolhida e banco local no GitHub Pages) e `sessionStorage` (filtros do Laboratório).

### RA3 — Ferramentas

- [x] **ID 15** — Node.js + NPM (`package.json`).
- [x] **ID 16** — Git/GitHub na branch `main` com `.gitignore`.
- [x] **ID 17** — README padronizado com checklist.
- [x] **ID 18** — Estrutura modular (`/js/pages`, `/js/*.js`, `/scss`, `/css`, `/assets`, `/docs`).
- [x] **ID 19** — ESLint e Prettier (`npm run lint`, `npm run format`).

### RA4 — Bibliotecas JavaScript

- [x] **ID 20** — jQuery para DOM, eventos e animações (`fadeIn`, `slideDown`, criação de cards).
- [x] **ID 21** — jQuery Mask Plugin na data do experimento.

### RA5 — Requisições assíncronas

- [x] **ID 22** — `POST`, `PUT`, `PATCH` e `DELETE` no JSON Server (`js/api.js`).
- [x] **ID 23** — `GET` para listar experimentos, ficha e farinhas.
- [x] **ID 24** — Open-Meteo com `async/await`, `try/catch`, timeout e estado de erro (botão "Simular falha").

---

## ⚙️ Instruções de Execução

### Pré-requisitos

- Node.js (v18 ou superior)
- Git
- Navegador Web (Chrome, Firefox, Edge, Safari)

### Passo a Passo

1. **Clonar o repositório:**

   ```bash
   git clone https://github.com/erickserpe/pao-lab.git
   cd pao-lab
   ```

2. **Instalar as dependências:**

   ```bash
   npm install
   ```

3. **Subir a API fake (JSON Server):**

   ```bash
   npm run server
   ```

   O servidor ficará disponível em `http://localhost:3000`.

4. **(Opcional) Recompilar o Sass:**

   ```bash
   npm run sass
   ```

5. **Abrir a aplicação:**
   Abra o `index.html` com a extensão **Live Server** (VS Code) ou qualquer servidor estático local (os scripts são módulos ES e não funcionam abrindo o arquivo direto com `file://`). Com o JSON Server rodando, os dados são gravados no `db.json`.

> **GitHub Pages:** como não existe servidor no Pages, o `js/api.js` usa o próprio `db.json` como carga inicial e grava as alterações no `localStorage` do navegador. A mesma interface assíncrona (`async/await`) é usada nos dois modos. Um aviso amarelo aparece na tela quando o modo local está ativo.

### Deploy no GitHub Pages

Settings → Pages → Source: _Deploy from a branch_ → Branch `main` / pasta `/ (root)`. Todas as dependências (Bootstrap, jQuery, jQuery Mask) são carregadas via CDN.

---

## 🖼️ Telas da Aplicação

| Tela                 | Desktop                                                              | Mobile                                                             |
| -------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Painel               | ![Painel desktop](docs/screenshots/painel-desktop.png)               | ![Painel mobile](docs/screenshots/painel-mobile.png)               |
| Laboratório          | ![Laboratório desktop](docs/screenshots/laboratorio-desktop.png)     | ![Laboratório mobile](docs/screenshots/laboratorio-mobile.png)     |
| Novo Experimento     | ![Formulário desktop](docs/screenshots/novo-experimento-desktop.png) | ![Formulário mobile](docs/screenshots/novo-experimento-mobile.png) |
| Ficha do Experimento | ![Ficha desktop](docs/screenshots/detalhes-experimento-desktop.png)  | ![Ficha mobile](docs/screenshots/detalhes-experimento-mobile.png)  |
