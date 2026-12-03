# Política de Segurança — RDVEX

## Reportando vulnerabilidades

Envie relatos de vulnerabilidades de forma **privada** para **rdvex.contato@gmail.com**. Inclua uma descrição do problema, os passos para reproduzi-lo e o impacto estimado. Evite abrir issues públicas com detalhes exploráveis antes de uma correção ser disponibilizada.

## Incidente resolvido: token de acesso pessoal na URL do remote

O remote `origin` deste repositório estava configurado com uma URL do GitHub que incluía um **Personal Access Token (PAT)** em claro nas credenciais da URL. Qualquer pessoa com acesso ao arquivo `.git/config` local — ou a logs e caches que tenham registrado a URL — podia ler o token e agir no GitHub com as permissões concedidas a ele.

> O valor do token **não** é reproduzido neste documento nem em nenhum outro arquivo do repositório. A URL pública do projeto, sem credenciais, é `https://github.com/Rudson2225/rdvex-site.git`.

**Status:** resolvido. O token foi revogado pelo responsável e o remote `origin` foi limpo, passando a apontar para a URL HTTPS sem credenciais. O site é publicado via Cloudflare Pages (alvo de produção), GitHub Pages (branch `gh-pages`) e Netlify, com domínio canônico em <https://rdvex.pages.dev>.

### Boas práticas para manter a correção

1. **Revogue ou rotacione tokens imediatamente** no GitHub quando suspeitar de exposição: **Settings** → **Developer settings** → **Personal access tokens** → selecione o token afetado → **Revoke**. Se ainda for necessário, gere um novo com o menor escopo e o menor prazo de validade possíveis, e substitua-o onde era usado. Revise também tokens usados em automações.

2. **Mantenha o remote sem credenciais na URL** — escolha uma das opções:

   HTTPS sem credenciais na URL (estado atual):

   ```bash
   git remote set-url origin https://github.com/Rudson2225/rdvex-site.git
   ```

   SSH (recomendado se você já possui uma chave cadastrada no GitHub):

   ```bash
   git remote set-url origin git@github.com:Rudson2225/rdvex-site.git
   ```

3. **Use um git credential helper** para guardar credenciais no cofre do sistema, em vez de embuti-las na URL ou em arquivos de texto plano:

   ```bash
   # Linux com GNOME Keyring / libsecret
   git config --global credential.helper libsecret

   # macOS
   git config --global credential.helper osxkeychain

   # Windows (Git for Windows)
   git config --global credential.helper manager
   ```

   Para automações, prefira *secrets* do provedor de CI (por exemplo, GitHub Actions Secrets) em vez de credenciais persistidas no repositório.

4. **Nunca comite `.env`**. O arquivo já está listado no `.gitignore`; use `.env.example` como modelo. As variáveis `VITE_*` são públicas e não devem conter segredos. Se alguma credencial chegou a ser commitada, revogue-a e remova-a do histórico com uma ferramenta própria (por exemplo, `git filter-repo` ou BFG).

5. **Limpe rastros locais**: a URL antiga pode estar em `.git/config`, em logs de terminal/CI e em saídas de comandos como `git remote -v`. Revise esses locais após a troca.

6. **Deploy:** o site é publicado no Cloudflare Pages (alvo de produção), no GitHub Pages (branch `gh-pages`) e no Netlify, com domínio canônico <https://rdvex.pages.dev>. O GitHub Pages não permite headers customizados e ignora `netlify.toml` e `public/_headers`; portanto CSP, HSTS e `Permissions-Policy` só são aplicados em provedores compatíveis. Os headers completos são mantidos de forma idêntica nos dois hosts compatíveis: `netlify.toml` (Netlify) e `public/_headers` (Netlify/Cloudflare Pages), incluindo cache imutável em `/assets/*.js` e `/assets/*.css`. Como mitigação parcial no Pages, `index.html` já traz meta CSP; `frame-ancestors` não tem efeito nesse formato e HSTS/X-Frame-Options não têm equivalente em meta tag (detalhes em `DEPLOY.md`).

7. **CI com privilégio mínimo:** o workflow de deploy usa `contents: read` no topo, eleva para `contents: write` apenas no job que publica na branch `gh-pages`, define `timeout-minutes` e mantém as actions pinadas por SHA de 40 caracteres (inclusive a action de terceiro `JamesIves/github-pages-deploy-action`).

*Atualizado em 2026-12-03.*
