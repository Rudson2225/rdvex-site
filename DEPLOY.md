# Publicação do site RDVEX

O projeto utiliza Vite. Publique os arquivos gerados em `dist/`, e não os arquivos TypeScript e JSX diretamente.

## Preparar e validar o build

Use uma versão LTS do Node.js compatível com Vite 7 (por exemplo, Node.js 22.12 ou superior na linha 22).

```bash
npm ci
npm run build
npm run preview
```

Confira a página inicial, navegação, layout mobile e links de contato antes de publicar. A pasta `dist/` é gerada pelo build.

## GitHub Pages

O workflow existente em [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) executa `npm ci` e `npm run build`, e tenta publicar `dist/` na branch `gh-pages` quando executado na `main`.

1. Verifique as permissões de escrita do workflow nas configurações do repositório.
2. Execute o fluxo por meio de uma alteração autorizada na branch `main`.
3. Após a publicação bem-sucedida, acesse **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**, branch `gh-pages` e diretório `/ (root)`.
5. Confira o endereço exibido pelo GitHub e o resultado do workflow em **Actions**.

A configuração do Vite já utiliza `base: './'`. Não selecione `main / root` para publicar o código-fonte como se fosse o build final.

**Ponto a validar:** o workflow atual fixa a versão principal do Node.js em 20. Confirme que o patch instalado atende ao requisito do Vite 7 ou atualize a configuração do workflow em uma alteração técnica revisada separadamente.

## Netlify

- Acesse o painel do provedor e configure o repositório, ou utilize a opção de upload manual do diretório `dist/` após um build local.
- Comando de build: `npm run build`.
- Diretório de publicação: `dist`.
- Revise o `netlify.toml` existente antes de alterar as configurações.

## Vercel

Importe o repositório, selecione a configuração de projeto Vite, revise o comando de build e confirme `dist` como saída. Autorize a publicação somente depois da revisão.

## Cloudflare Pages

Conecte o repositório e configure `npm run build` com diretório de saída `dist`. Confira a versão de Node.js e as opções de implantação.

## Segurança e manutenção

- Nunca versione tokens, senhas ou chaves privadas.
- Confirme os links de contato antes de publicar.
- Consulte as condições, limites e preços atuais de cada provedor antes de contratar planos ou domínios.
- Não há necessidade de reinicializar o Git, recriar o repositório ou forçar um push para publicar novas versões.

Estas são instruções baseadas na configuração existente. Nenhum build ou deploy foi executado como parte desta revisão documental.
