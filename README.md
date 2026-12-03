# RDVEX — Digital & Tech Solutions

A **RDVEX** é uma empresa de informática e TI com atendimento no Rio de Janeiro. Este repositório contém o site institucional: apresentação da empresa, serviços (manutenção de computadores, redes, segurança, suporte técnico e desenvolvimento web), portfólio, FAQ e canais de contato.

## Stack

| Tecnologia | Versão | Papel |
| --- | --- | --- |
| React | 19 | Interface e componentes |
| TypeScript | 5.9 | Tipagem estática |
| Vite | 7 | Build e servidor de desenvolvimento |
| framer-motion | 14 | Animações da interface |
| lucide-react | — | Ícones |

## Pré-requisitos

- Node.js 20 ou superior (a CI e a Netlify usam Node 20);
- npm (incluído com o Node.js);
- Git para clonar o repositório.

Opcional: conta no GitHub (GitHub Pages) e/ou na Netlify para publicar o site.

## Instalação e execução local

```bash
cd "/mnt/ssd-extra/projetos/RDVEX site"
npm ci
cp .env.example .env
npm run dev
```

O servidor de desenvolvimento escuta em `http://127.0.0.1:5173` — os scripts fixam o host em `127.0.0.1`.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o Vite em modo de desenvolvimento |
| `npm run build` | Executa `tsc -b` e gera o bundle de produção em `dist/` |
| `npm run preview` | Serve localmente o conteúdo de `dist/` |
| `npm test` | Executa os testes de smoke com `node --test` (usam `dist/` se existir) |
| `npm run test:e2e` | Executa os testes end-to-end com Playwright (config em `playwright.config.ts`, sobe o dev server automaticamente) |

Os testes E2E usam `baseURL` `http://127.0.0.1:5173` e um `webServer` que executa `npm run dev`: basta rodar `npm run test:e2e`, sem build prévio e sem iniciar o servidor na mão (fora da CI, um servidor já aberto é reaproveitado). `npm test` usa `node --test` e também não exige build: valida `dist/` se ele existir e confere os contatos canônicos diretamente em `src/config/site.ts`.

## Contatos e variáveis de ambiente

Os dados públicos de contato (e-mail, WhatsApp, Instagram, região e URL) são centralizados em **`src/config/site.ts`**, que é a fonte única de verdade usada pelos componentes. O domínio canônico do site é **<https://rdvex.pages.dev>**, e o e-mail de contato permanece `rdvex.contato@gmail.com` (o domínio `rdvex.tech` permanece apenas no Instagram; o e-mail agora é uma caixa do Gmail).

O `.env.example` documenta, **vazias**, as variáveis públicas opcionais `VITE_WHATSAPP`, `VITE_INSTAGRAM`, `VITE_SERVICE_REGION` e `VITE_SITE_URL` — um possível override dos valores padrão de `site.ts`. **O código atual não lê variáveis `VITE_`**, então preenchê-las ainda não altera o site; os valores padrão continuam em `src/config/site.ts`. Nunca coloque senhas ou tokens em variáveis `VITE_`: o prefixo torna o valor público no bundle. `.env` está no `.gitignore`.

## Estrutura de pastas

```text
.
├── .github/workflows/deploy.yml  # CI/CD para GitHub Pages
├── public/                       # assets estáticos e _headers (Netlify/Cloudflare)
├── scripts/                      # reservado para utilitários
├── src/
│   ├── components/               # componentes React da interface
│   ├── config/site.ts            # contatos e dados públicos centralizados
│   ├── content/site-content.json # textos e dados do site
│   ├── styles/                   # CSS, tokens e design brief
│   ├── App.tsx
│   ├── main.tsx
│   └── version.ts
├── tests/
│   ├── smoke.test.mjs            # smoke test com node:test (dist/)
│   └── e2e/site.spec.ts          # teste Playwright de renderização e contatos
├── .env.example                  # override opcional/vazio (padrões em site.ts)
├── DEPLOY.md
├── EMAIL_SETUP.md
├── playwright.config.ts          # config mínima do Playwright
├── SECURITY.md
├── index.html
├── netlify.toml
├── package.json
├── tsconfig.json
└── vite.config.ts                # configura base: './'
```

## Deploy

- **Cloudflare Pages (produção)**: alvo oficial de publicação, servindo `dist/` com os headers de `public/_headers` e o domínio canônico <https://rdvex.pages.dev> (subdomínio padrão do Cloudflare Pages).
- **GitHub Pages**: o workflow `.github/workflows/deploy.yml` roda em `push` e `pull_request` na branch `main`, executa `npm ci` e `npm run build` e publica `dist/` no branch `gh-pages`. Tem `permissions: contents: read` no topo, eleva para `contents: write` apenas no job que publica, usa actions pinadas por SHA e `timeout-minutes: 20`. URL de publicação: <https://rudson2225.github.io/rdvex-site/>; domínio canônico: <https://rdvex.pages.dev>.
- **Netlify (alternativa)**: o `netlify.toml` define `command = "npm run build"`, `publish = "dist"`, Node 20, headers de segurança e cache imutável para assets. O `public/_headers` replica esses headers para hosts estáticos compatíveis (inclusive Cloudflare Pages). O GitHub Pages ignora ambos; a CSP no Pages vem da meta tag já presente em `index.html`, enquanto HSTS depende do provedor — ver `DEPLOY.md`.

O Vite usa `base: './'` (`vite.config.ts`), mantendo os assets com caminhos relativos — o site funciona tanto na raiz de um domínio quanto em um subcaminho (como no GitHub Pages).

## Documentação

- [DEPLOY.md](DEPLOY.md) — publicação no Cloudflare Pages (produção), GitHub Pages e Netlify;
- [EMAIL_SETUP.md](EMAIL_SETUP.md) — e-mail canônico e variáveis de contato;
- [SECURITY.md](SECURITY.md) — política de segurança e orientações sobre o token exposto no remote.

## Licença

Distribuído sob a licença [MIT](LICENSE). Copyright © 2026 RDVEX.
