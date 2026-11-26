# RDVEX — Digital & Tech Solutions

**Tecnologia para pessoas e empresas.**

Site institucional da RDVEX, iniciativa de soluções digitais e informática. O projeto apresenta serviços, portfólio e canais de atendimento em uma interface construída com React e TypeScript.

## O que o site apresenta

- Apresentação da marca e dos serviços.
- Seções Sobre, Portfólio, Depoimentos e Perguntas Frequentes.
- Canais de contato por WhatsApp e e-mail.
- Interface com componentes React, ícones Lucide e animações Framer Motion.

## Tecnologias

| Tecnologia | Finalidade |
| --- | --- |
| React 19 | Componentes da interface |
| TypeScript | Tipagem do código |
| Vite 7 | Desenvolvimento e build |
| CSS | Estilos e identidade visual |
| Framer Motion | Animações |
| Lucide React | Ícones |
| GitHub Actions | Workflow de build e publicação |

## Executar localmente

Recomenda-se Node.js 22.12 ou superior de uma versão LTS compatível com Vite 7, além do npm.

```bash
git clone https://github.com/Rudson2225/rdvex-site.git
cd rdvex-site
npm ci
npm run dev
```

Abra o endereço informado pelo Vite no terminal. O servidor de desenvolvimento está configurado para escutar em `127.0.0.1`.

## Build e pré-visualização

```bash
npm run build
npm run preview
```

O build gera a pasta `dist/`, destinada à hospedagem estática. Não é necessário versionar arquivos gerados nem dependências.

## Estrutura

```text
rdvex-site/
├── src/
│   ├── App.tsx
│   ├── components/
│   └── styles/
├── public/
├── .github/workflows/
├── package.json
├── vite.config.ts
├── DEPLOY.md
└── EMAIL_SETUP.md
```

## Publicação e configuração

O repositório contém um workflow de GitHub Actions que tenta publicar o build na branch `gh-pages` quando há alterações na `main`. Consulte [DEPLOY.md](DEPLOY.md) antes de configurar a hospedagem. As anotações em [EMAIL_SETUP.md](EMAIL_SETUP.md) descrevem opções de e-mail; confirme os requisitos e preços diretamente com os provedores antes de contratar serviços.

Não inclua senhas, tokens ou credenciais em arquivos versionados. O frontend é público: valores incorporados ao bundle não devem ser tratados como segredos.

## Qualidade e situação atual

O `package.json` declara scripts de testes Node e Playwright, mas a listagem atual do repositório não apresenta uma pasta `tests/` na raiz. A documentação não certifica que essas suítes estejam completas ou que o build e o deploy estejam aprovados. Verifique esses itens antes de publicar uma nova versão.

## Autor e outros projetos

- [GitHub — Rudson2225](https://github.com/Rudson2225)
- [Portfólio pessoal](https://rudson2225.github.io/)
- [LinkedIn](https://www.linkedin.com/in/rudson-paulo-22ba00381/)
- [DevHub API](https://github.com/Rudson2225/devhub-api)

**RDVEX — Digital & Tech Solutions**
