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
- **📐 Design System:** [Documentação do Design System](docs/design-system.md)
- **📐 Arquitetura de Software:** [Documentação de Arquitetura](docs/architecture.md)

---

## 🛠️ Framework CSS & Dependências

- **Framework CSS:** [Bootstrap 5.3.8](https://getbootstrap.com/)
- **Pré-processador CSS:** [Sass](https://sass-lang.com/) (`scss/` → compilado em `css/custom.css`)
- **Bibliotecas & Dependências JavaScript:**
  - [Bootstrap 5.3.8 Bundle JS](https://getbootstrap.com/docs/5.3/getting-started/javascript/) (Modal, Offcanvas; inclui o Popper)
  - jQuery 3.7.1 e jQuery Mask Plugin: previstos para a Entrega 3
  - [Open-Meteo API](https://open-meteo.com/) e [JSON Server](https://github.com/typicode/json-server): previstos para a Entrega 3

📄 Versões exatas, critérios de avaliação e justificativa técnica completa em **[`docs/spec.md`](docs/spec.md)**.

### Por que Bootstrap 5?

Entre os frameworks avaliados (Bootstrap, Materialize, BeerCSS, Bulma), o Bootstrap 5.3.8 venceu em 3 dos critérios analisados: (1) **responsividade** — grid de 12 colunas com breakpoints que já cobrem exatamente as duas versões do protótipo (mobile/desktop); (2) **componentes prontos** — Cards, Navbar, Modal e Offcanvas cobrem literalmente as 3 substituições planejadas no protótipo (Navbar, Cards de experimento, Modal de exclusão); (3) **saúde do projeto** — é o único framework Active LTS entre os avaliados, com release estável em agosto de 2025 e ecossistema/documentação muito acima dos concorrentes. Desde a v5.0 não depende mais de jQuery para os componentes interativos (Popper.js via bundle), o que simplifica o carregamento de scripts.

### Por que Open-Meteo?

Não exige API key (sem cadastro/autenticação, o que elimina um ponto de fricção pro escopo do projeto), tem endpoint simples via `fetch` puro, documentação clara, e os dados de temperatura/umidade atual se conectam diretamente ao valor central do app: relacionar clima real à fermentação (US02 do PRD).

---

## 🌐 Link para o Site em Produção

- **URL do Deploy (GitHub Pages):** a partir da Entrega 3

---

## ✅ Checklist de Funcionalidades

**RA1 - Utilizar Frameworks CSS para estilização de elementos HTML e criação de layouts responsivos.**

- [x] ID 01 - Prototipa interfaces adaptáveis para no mínimo os tamanhos de tela mobile e desktop, usando ferramentas de design tradicionais (Figma, Quant UX ou Sketch) ou IA (Stitch).
- [x] ID 02 - Implementa layout responsivo com Framework CSS (Bootstrap, Materialize) usando Flexbox ou Grid do próprio framework.
- [x] ID 03 - Implementa layout responsivo com CSS puro, usando Flexbox ou Grid Layout.
- [x] ID 04 - Utiliza componentes prontos de um Framework CSS (ex.: card, button) e componentes JavaScript do framework (ex.: modal, carousel).
- [x] ID 05 - Cria layout fluido usando unidades relativas (vw, vh, %, em, rem) no lugar de unidades fixas (px).
- [x] ID 06 - Aplica um Design System consistente (cores, tipografia, padrões de componentes) em toda a aplicação.
- [x] ID 07 - Utiliza Sass (SCSS) com ou sem framework, aplicando variáveis, mixins e funções para modularizar o código.
- [x] ID 08 - Aplica tipografia responsiva (media queries mobile first) ou tipografia fluida (função clamp() + unidades relativas).
- [x] ID 09 – Aplica técnicas de responsividade de imagens usando CSS (object-fit, containers com unidades relativas).
- [x] ID 10 – Otimiza imagens usando formatos modernos (WebP) e carregamento adaptativo (srcset, picture, ou parâmetros do Cloudinary).

**RA2 - Realizar tratamento de formulários e aplicar validações customizadas no lado cliente.**

- [ ] ID 11 - Implementa validação HTML nativa (campos obrigatórios, tipos, limites de caracteres) com mensagens de erro/sucesso no lado cliente.
- [ ] ID 12 - Aplica expressões regulares (REGEX) para validações customizadas (e-mail, telefone, datas, etc.)
- [ ] ID 13 - Utiliza elementos de seleção em formulários (checkbox, radio, select) para coleta de dados.
- [ ] ID 14 - Implementa leitura e escrita no Web Storage (localStorage/sessionStorage) para persistir dados localmente.

**RA3 - Aplicar ferramentas para otimização do processo de desenvolvimento web.**

- [x] ID 15 - Configura ambiente com Node.js e NPM para gerenciamento de pacotes e dependências.
- [x] ID 16 - Utiliza boas práticas de versionamento no Git/GitHub (branch main ou branches específicos, uso de .gitignore).
- [ ] ID 17 - Mantém um README.md padronizado, conforme template da disciplina, com checklist preenchido.
- [ ] ID 18 - Organiza arquivos do projeto de forma modular, seguindo padrão de exemplo fornecido.
- [ ] ID 19 - Configura linters e formatadores (ESLint, Prettier) para manter qualidade e padronização do código.

**RA4 - Aplicar bibliotecas de funções e componentes em JavaScript para aprimorar a interatividade de páginas web.**

- [ ] ID 20 - Utiliza jQuery para manipulação do DOM e interatividade (eventos, animações, manipulação de elementos)
- [ ] ID 21 - Integra e configura um plugin jQuery relevante (ex.: jQuery Mask Plugin) ou outra biblioteca de funções.

**RA5 - Efetuar requisições assíncronas para uma API fake e APIs públicas, permitindo a obtenção e manipulação de dados dinamicamente.**

- [ ] ID 22 - Realiza requisições assíncronas para uma API fake (ex.: JSON Server) para persistir dados de um formulário.
- [ ] ID 23 - Realiza requisições assíncronas para uma API fake para exibir dados na página.
- [ ] ID 24 - Realiza requisições assíncronas para APIs públicas reais (OpenWeather, ViaCEP etc.), exibindo os dados e tratando erros.

---

## ✅ Checklist da Atividade 06

- [x] Configurei minha identidade no Git
- [x] Clonei o repositório do meu projeto
- [x] Inicializei o NPM (package.json)
- [x] Criei o .gitignore ignorando node_modules e .env
- [x] Instalei jquery e uuid como dependências de produção
- [x] Instalei gh-pages como dependência de desenvolvimento
- [x] Fiz commit e push para a branch main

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

3. **Abrir a aplicação:**
   Abra o arquivo `index.html` com a extensão **Live Server** do VS Code.

4. **(Opcional) Recompilar o Sass** depois de editar algum arquivo em `scss/`:

   ```bash
   npm run sass
   ```

---

## 🖼️ Telas da Aplicação

| Tela | Desktop | Mobile |
| --- | --- | --- |
| Painel | ![Painel desktop](docs/screenshots/painel-desktop.png) | ![Painel mobile](docs/screenshots/painel-mobile.png) |
| Laboratório | ![Laboratório desktop](docs/screenshots/laboratorio-desktop.png) | ![Laboratório mobile](docs/screenshots/laboratorio-mobile.png) |
| Novo Experimento | ![Novo experimento desktop](docs/screenshots/novo-experimento-desktop.png) | ![Novo experimento mobile](docs/screenshots/novo-experimento-mobile.png) |
| Detalhes do Experimento | ![Detalhes desktop](docs/screenshots/detalhes-experimento-desktop.png) | ![Detalhes mobile](docs/screenshots/detalhes-experimento-mobile.png) |
