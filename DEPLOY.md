# Deploy — RDVEX

Estado real do projeto:

- **Stack:** React 19 + TypeScript + Vite 7, com `base: './'` em `vite.config.ts`. Os assets saem com caminhos relativos, então o mesmo build funciona em subdiretório do GitHub Pages, em `*.netlify.app` e em domínio próprio.
- **Build:** `npm run build` (executa `tsc -b && vite build`) e gera a pasta `dist/`.
- **Destino principal:** GitHub Pages, automatizado por `.github/workflows/deploy.yml`. URL pública: <https://rudson2225.github.io/rdvex-site/>. O Netlify (`netlify.toml`) permanece documentado como **alternativa** de hospedagem.
- **Contato canônico:** `contato@rdvex.tech`.

## 1. GitHub Pages (principal) — `.github/workflows/deploy.yml`

O workflow `Deploy to GitHub Pages` já está versionado e faz todo o processo. A URL pública do site é <https://rudson2225.github.io/rdvex-site/>:

| Etapa | O que acontece |
| --- | --- |
| Gatilhos | `push` e `pull_request` na branch `main` |
| Checkout | `actions/checkout@v4` |
| Node | `actions/setup-node@v4`, Node 20, cache do npm |
| Dependências | `npm ci` |
| Build | `npm run build` |
| Publicação | `JamesIves/github-pages-deploy-action@v4`, com `folder: dist` e `branch: gh-pages`, somente quando `github.ref == 'refs/heads/main'` |

Ou seja: **pull request só valida o build**; o deploy acontece no push para `main`, publicando o conteúdo de `dist/` na branch **`gh-pages`**.

O workflow também declara `permissions` (`contents: read`, `pages: write`, `id-token: write`) e `concurrency` (`group: pages`, `cancel-in-progress: true`), de modo que apenas o deploy mais recente fica em execução.

### Configuração no GitHub

1. Envie o código para a branch `main` do repositório.
2. Aguarde a action terminar; ela cria/atualiza a branch `gh-pages` com o conteúdo de `dist/`.
3. Em **Settings → Pages → Build and deployment**, selecione **Source: Deploy from a branch**.
4. Em **Branch**, escolha **`gh-pages`** e a pasta **`/ (root)`**, e salve.
5. A URL pública do projeto é <https://rudson2225.github.io/rdvex-site/> (padrão `https://<usuario>.github.io/<repositorio>/`). Como `base: './'`, nenhum ajuste de caminho é necessário para esse subdiretório.

### Permissão de escrita na branch `gh-pages`

A action de publicação empurra commits para `gh-pages` usando o `GITHUB_TOKEN`. Esse push exige **`contents: write`** no job de deploy. Se a publicação falhar com `403`/`Permission denied`, ajuste a permissão de conteúdo para escrita no job de publicação (mantendo `contents: read` no restante) ou migre a publicação para o fluxo oficial `actions/upload-pages-artifact` + `actions/deploy-pages`, que usa `pages: write` e `id-token: write` em vez de push de branch.

### Domínio próprio

Cadastre o domínio em **Settings → Pages → Custom domain** e aponte o DNS conforme a documentação do GitHub. O GitHub registra o arquivo `CNAME` na branch publicada; valide após cada mudança de configuração de deploy.

## 2. Netlify (alternativa) — `netlify.toml`

O arquivo `netlify.toml` na raiz define:

- `base = "."`, `publish = "dist"` e `command = "npm run build"`;
- `NODE_VERSION = "20"`;
- headers de segurança para `/*`: CSP, `Permissions-Policy`, `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options` e `Referrer-Policy`;
- cache imutável (`public, max-age=31536000, immutable`) para `*.js` e `*.css`, que o Vite emite com hash no nome.

### Deploy via Git (recomendado)

1. Em Netlify, escolha **Add new site → Import an existing project** e conecte o repositório.
2. O Netlify lê `netlify.toml` automaticamente; confira se o build command ficou `npm run build` e o publish directory `dist`.
3. Defina as variáveis `VITE_*` em **Site configuration → Environment variables** (detalhes em `EMAIL_SETUP.md`).
4. Faça o deploy e associe o domínio em **Domain management**, se aplicável.

### Deploy manual (alternativa)

Execute `npm run build` localmente e arraste a pasta `dist/` em <https://app.netlify.com/drop>. Esse caminho **não aplica os headers do `netlify.toml`**; para manter CSP, HSTS e as demais proteções ativas, prefira o deploy via Git ou via Netlify CLI.

## 3. Variáveis de ambiente

As variáveis `VITE_*` são injetadas **em tempo de build** e ficam visíveis no bundle público. Nunca coloque tokens, senhas ou chaves privadas nelas. Use `.env.example` como modelo local e configure os mesmos nomes no provedor de hospedagem. O e-mail de contato canônico é `contato@rdvex.tech`.

## 4. Verificação local (sem publicar)

```bash
npm ci
npm test
npm run build
npm run preview
```

## 5. Checklist pós-deploy

- Página inicial abre sem erros no console e sem avisos de CSP.
- Fonte Inter carrega de `fonts.googleapis.com`/`fonts.gstatic.com`.
- Links de contato usam `contato@rdvex.tech` e o WhatsApp abre corretamente.
- No Netlify, `curl -I https://<site>/` mostra `Content-Security-Policy`, `Strict-Transport-Security` e `Permissions-Policy`.
- No GitHub Pages, a branch `gh-pages` contém `index.html` e a pasta de assets gerada pelo build.
