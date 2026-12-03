# Deploy — RDVEX

Estado real do projeto:

- **Stack:** React 19 + TypeScript + Vite 7, com `base: './'` em `vite.config.ts`. Os assets saem com caminhos relativos, então o mesmo build funciona em subdiretório do GitHub Pages, em `*.pages.dev` (Cloudflare Pages), em `*.netlify.app` e em domínio próprio.
- **Build:** `npm run build` (executa `tsc -b && vite build`) e gera a pasta `dist/`.
- **Alvos de deploy:** Cloudflare Pages (**alvo de produção**), GitHub Pages, automatizado por `.github/workflows/deploy.yml` (branch `gh-pages`), e Netlify (`netlify.toml`) como alternativa — sem dependência de um provedor único. **Domínio canônico de produção:** <https://rdvex.pages.dev>, subdomínio padrão do Cloudflare Pages (sem DNS próprio). A URL do GitHub Pages (`https://rudson2225.github.io/rdvex-site/`) segue como endpoint técnico secundário. As seções sobre GitHub Pages e Netlify seguem válidas; o domínio canônico atual é `rdvex.pages.dev` em todas elas.
- **Contato canônico:** `rdvex.contato@gmail.com`, centralizado em `src/config/site.ts`.

## 1. GitHub Pages (principal) — `.github/workflows/deploy.yml`

O workflow `Deploy to GitHub Pages` faz todo o processo:

| Etapa | O que acontece |
| --- | --- |
| Gatilhos | `push` e `pull_request` na branch `main` |
| Checkout | `actions/checkout` fixado na SHA da v4 |
| Node | `actions/setup-node` fixado na SHA da v4, Node 20, cache do npm |
| Dependências | `npm ci` |
| Build | `npm run build` |
| Publicação | `JamesIves/github-pages-deploy-action` fixado na SHA da v4 (`fa24774553152dd7873cd16ebd8d959b010c5445`), `folder: dist`, `branch: gh-pages`, somente no push para `main` |
| Tempo limite | `timeout-minutes: 20` no job |

Ou seja: **pull request só valida o build**; o deploy acontece no push para `main`, publicando `dist/` na branch **`gh-pages`**.

O workflow declara `permissions: contents: read` no topo e eleva para `contents: write` **apenas no job** que publica — o push na `gh-pages` exige escrita. `concurrency` (`group: pages`, `cancel-in-progress: true`) mantém só o deploy mais recente em execução. As actions são pinadas por SHA de 40 caracteres para reduzir risco de supply chain.

### Configuração no GitHub

1. Envie o código para a branch `main`.
2. Aguarde a action terminar; ela cria/atualiza a branch `gh-pages` com `dist/`.
3. Em **Settings → Pages → Build and deployment**, selecione **Source: Deploy from a branch**.
4. Em **Branch**, escolha **`gh-pages`** e **`/ (root)`**, e salve.
5. O endereço canônico de acesso é <https://rdvex.pages.dev> (subdomínio fornecido pelo Cloudflare Pages, sem domínio próprio ou DNS a configurar). O GitHub Pages publica separadamente em `https://rudson2225.github.io/rdvex-site/`. Como `base: './'`, nenhum ajuste de caminho é necessário em nenhum dos casos.

### Permissão de escrita na branch `gh-pages`

Se a publicação falhar com `403`/`Permission denied`, confirme que o job de deploy mantém `contents: write` (o restante do workflow permanece somente leitura). Alternativa: migrar para `actions/upload-pages-artifact` + `actions/deploy-pages`, com `pages: write` e `id-token: write`.

### Domínio canônico (`rdvex.pages.dev`)

O domínio canônico `rdvex.pages.dev` é o subdomínio padrão do projeto no **Cloudflare Pages**, visível em **Workers & Pages → <projeto> → Domains** (ver seção abaixo). Não há domínio próprio, CNAME ou DNS a configurar para a URL oficial. Se o GitHub Pages for usado como endpoint secundário, ele continua publicando em `https://rudson2225.github.io/rdvex-site/`. Valide o conteúdo publicado após cada mudança de deploy. A configuração de e-mail (Gmail) está em `EMAIL_SETUP.md`.

### Headers no GitHub Pages

O GitHub Pages **não aplica** headers customizados: ignora `netlify.toml` e `public/_headers`. Como mitigação, `index.html` já contém uma meta CSP com `default-src 'self'`, `script-src 'self'`, `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`, `font-src 'self' https://fonts.gstatic.com`, `img-src 'self' data:`, `object-src 'none'`, `base-uri 'self'` e `form-action 'self'`.

Limitações: `frame-ancestors` e `upgrade-insecure-requests` não têm efeito em meta CSP; HSTS e `X-Frame-Options` não podem ser definidos por meta tag. Para cobertura completa, use um provedor que aplique headers (Netlify/Cloudflare Pages, conforme `public/_headers`) ou um proxy reverso.

## 2. Cloudflare Pages (produção) — `public/_headers`

O Cloudflare Pages é o **alvo de produção**. O build já é compatível: `base: './'` gera assets com caminhos relativos e `public/_headers` é lido pelo Cloudflare, aplicando CSP, HSTS, `Permissions-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` e cache imutável em `/assets/*.js` e `/assets/*.css`.

1. Em **Workers & Pages → Create → Pages → Connect to Git**, conecte o repositório.
2. Build command: `npm run build`; output directory: `dist`; Node 20.
3. Em **Domains**, confirme que `rdvex.pages.dev` está associado ao projeto; o subdomínio é fornecido pelo Cloudflare e não exige configuração de DNS.
4. Confira `curl -I https://rdvex.pages.dev/` headers de segurança e o `<link rel="canonical" href="https://rdvex.pages.dev" />` no HTML publicado.

## 3. Netlify (alternativa) — `netlify.toml` e `public/_headers`

- `base = "."`, `publish = "dist"` e `command = "npm run build"`;
- `NODE_VERSION = "20"`;
- headers de segurança para `/*`: CSP, `Permissions-Policy`, `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options` e `Referrer-Policy`;
- `public/_headers` replica esses headers para hosts estáticos compatíveis (Netlify, Cloudflare Pages);
- cache imutável (`public, max-age=31536000, immutable`) para os bundles do Vite em `/assets/*.js` e `/assets/*.css`, com os mesmos padrões em `netlify.toml` e `public/_headers`.

### Deploy via Git (recomendado)

1. Em Netlify, escolha **Add new site → Import an existing project** e conecte o repositório.
2. Confira `npm run build` e `dist` na configuração lida de `netlify.toml`.
3. Configure o domínio e variáveis de ambiente em **Site configuration**, se aplicável.
4. Faça o deploy e confira o endpoint do Netlify; o endereço canônico de acesso continua sendo `https://rdvex.pages.dev`.

### Deploy manual (alternativa)

`npm run build` e arraste `dist/` em <https://app.netlify.com/drop>. Esse caminho **não aplica os headers** do `netlify.toml`/`_headers`; prefira deploy via Git ou CLI para manter CSP, HSTS e demais proteções.

## 4. Variáveis de ambiente

`src/config/site.ts` centraliza os dados públicos de contato (incluindo a URL canônica `https://rdvex.pages.dev` e o e-mail `rdvex.contato@gmail.com`) e **não lê variáveis `VITE_`**. O `.env.example` documenta `VITE_WHATSAPP`, `VITE_INSTAGRAM`, `VITE_SERVICE_REGION` e `VITE_SITE_URL` como overrides **opcionais e vazios**; os valores padrão estão em `site.ts` e preencher o `.env` não altera o build atual. Nunca coloque tokens ou segredos em variáveis `VITE_`: elas são públicas no bundle.

## 5. Verificação local (sem publicar)

```bash
npm ci
npm test
npm run test:e2e
npm run build
npm run preview
```

`npm test` valida o `dist/` existente quando ele está presente (e ignora esses casos quando não há build), além de conferir os contatos em `src/config/site.ts`. `npm run test:e2e` usa `playwright.config.ts`, `baseURL` `http://127.0.0.1:5173` e inicia o dev server (`npm run dev`) automaticamente — não é preciso buildar nem subir o servidor antes.

## 6. Checklist pós-deploy

- Página inicial abre sem erros no console e sem avisos de CSP.
- Fonte Inter carrega de `fonts.googleapis.com`/`fonts.gstatic.com`.
- Links de contato usam `rdvex.contato@gmail.com` e o WhatsApp abre corretamente.
- No Cloudflare Pages (produção), `https://rdvex.pages.dev/` serve o build atual, os headers de `public/_headers` e o canonical `https://rdvex.pages.dev`.
- No Netlify, `curl -I https://<site>/` mostra `Content-Security-Policy`, `Strict-Transport-Security` e `Permissions-Policy`.
- No GitHub Pages, a branch `gh-pages` contém `index.html` e os assets; a CSP é a meta tag já presente no HTML.
