# RDVEX — Digital & Tech Solutions

A **RDVEX** é uma empresa de informática e TI com atendimento no Rio de Janeiro. Este repositório contém o site institucional: apresentação da empresa, serviços (manutenção de computadores, redes, segurança, suporte técnico e desenvolvimento web), portfólio, depoimentos, FAQ e canais de contato.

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
| `npm test` | Executa os testes com `node --test` |
| `npm run test:e2e` | Executa os testes end-to-end com Playwright |

## Variáveis de ambiente

Copie `.env.example` para `.env` e preencha conforme necessário:

| Variável | Descrição |
| --- | --- |
| `VITE_WHATSAPP` | Canal/telefone de WhatsApp para contato |
| `VITE_INSTAGRAM` | Perfil institucional no Instagram |
| `VITE_SERVICE_REGION` | Região atendida (ex.: Rio de Janeiro) |
| `VITE_SITE_URL` | URL pública final, sem barra no fim. Definir somente após escolher o domínio |

Todas são **públicas**: o prefixo `VITE_` faz com que os valores sejam embutidos no bundle entregue ao navegador. Nunca coloque senhas, tokens ou credenciais nelas. O arquivo `.env` está no `.gitignore` e não deve ser commitado — use apenas `.env.example` como modelo.

## Estrutura de pastas

```text
.
├── .github/workflows/deploy.yml  # CI/CD para GitHub Pages
├── public/                       # assets estáticos (logos, robots.txt)
├── scripts/                      # reservado para utilitários
├── src/
│   ├── components/               # componentes React da interface
│   ├── content/site-content.json # textos e dados do site
│   ├── styles/                   # CSS, tokens e design brief
│   ├── App.tsx
│   ├── main.tsx
│   └── version.ts
├── tests/smoke.test.mjs          # smoke test com node:test
├── .env.example                  # modelo das variáveis públicas
├── DEPLOY.md
├── EMAIL_SETUP.md
├── SECURITY.md
├── index.html
├── netlify.toml
├── package.json
├── tsconfig.json
└── vite.config.ts                # configura base: './'
```

## Deploy

- **GitHub Pages (principal)**: o workflow `.github/workflows/deploy.yml` roda em `push` e `pull_request` na branch `main`, executa `npm ci` e `npm run build` e publica `dist/` no branch `gh-pages`. URL pública: <https://rudson2225.github.io/rdvex-site/>.
- **Netlify (alternativa)**: o `netlify.toml` define `command = "npm run build"`, `publish = "dist"`, Node 20, headers de segurança e cache imutável para assets. O Netlify permanece disponível como hospedagem alternativa; os headers de segurança (CSP, HSTS etc.) só são aplicados no Netlify — o GitHub Pages não suporta headers customizados.

O Vite usa `base: './'` (`vite.config.ts`), mantendo os assets com caminhos relativos — o site funciona tanto na raiz de um domínio quanto em um subcaminho (como no GitHub Pages).

## Documentação

- [DEPLOY.md](DEPLOY.md) — publicação no GitHub Pages (principal) e na Netlify (alternativa);
- [EMAIL_SETUP.md](EMAIL_SETUP.md) — e-mail canônico e variáveis de contato;
- [SECURITY.md](SECURITY.md) — política de segurança e orientações sobre o token exposto no remote.

## Licença

Distribuído sob a licença [MIT](LICENSE). Copyright © 2026 RDVEX.
