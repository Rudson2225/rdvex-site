# E-mail e variáveis de ambiente — RDVEX

O endereço de contato canônico do projeto é **`rdvex.contato@gmail.com`**, uma caixa do Gmail. Ele deve ser o único endereço usado em documentação, links `mailto:`, dados estruturados e canais de atendimento. O Instagram (`rdvex.tech`) e o WhatsApp permanecem inalterados.

## 1. Caixa de contato no Gmail

1. Acesse a conta Google correspondente a `rdvex.contato@gmail.com` e mantenha a verificação em duas etapas ativada.
2. Em **Gmail → Configurações → Contas → Enviar como**, cadastre o endereço com o nome de exibição **RDVEX** e conclua a verificação de propriedade. Assim as respostas saem com o endereço de contato oficial.
3. Se outro sistema precisar enviar mensagens como RDVEX, use o SMTP do Gmail com uma *senha de aplicativo* gerada especificamente para esse fim. Nunca compartilhe senhas, códigos de verificação ou senhas de aplicativo — eles não pertencem ao repositório nem a variáveis `VITE_*`.

Não há mais caixa em domínio próprio para configurar: o contato atual é gerenciado pelo Gmail.

## 2. SPF, DKIM e DMARC (boas práticas genéricas)

Para uma caixa hospedada no Gmail, o próprio Google publica os registros de autenticação do domínio `gmail.com`. Ainda assim, vale conferir periodicamente:

- **SPF:** registro `TXT` que autoriza os servidores de envio do provedor;
- **DKIM:** assinatura criptográfica publicada pelo provedor, que comprova a origem da mensagem;
- **DMARC:** registro `TXT` em `_dmarc`, iniciando com `p=none` e relatórios ao endereço de contato, evoluindo para `quarantine` ou `reject` após validar SPF e DKIM.

Se um domínio próprio voltar a ser usado para e-mail no futuro, publique SPF, DKIM e DMARC com os valores fornecidos pelo provedor escolhido — não copie exemplos genéricos para produção.

## 3. Dados de contato no código (e variáveis `VITE_*`)

A fonte única de verdade é `src/config/site.ts`: `email = rdvex.contato@gmail.com`, `whatsappUrl = https://wa.me/5521987837387`, `instagramUrl = https://instagram.com/rdvex.tech`, `url = https://rdvex.pages.dev` e a região atendida. Os componentes consomem esse módulo; **variáveis `VITE_` não são lidas pelo código hoje**.

O `.env.example` mantém `VITE_WHATSAPP`, `VITE_INSTAGRAM`, `VITE_SERVICE_REGION` e `VITE_SITE_URL` **vazias**, documentadas como overrides opcionais dos valores padrão de `site.ts`. Preenchê-las não altera o site enquanto `site.ts` não ler `VITE_`.

Regras importantes:

- Tudo que começa com `VITE_` é embutido no bundle em **tempo de build** e fica público. **Nunca** coloque senhas, tokens, chaves de API ou credenciais de SMTP nessas variáveis.
- `.env` está no `.gitignore` e não deve ser commitado; use `.env.example` apenas como referência.
- Integrações que exigem segredo (formulários com chave privada, SMTP, APIs autenticadas) precisam de backend ou função serverless; não devem ser implementadas com `VITE_*`.

## 4. Onde o e-mail aparece no site

- `src/config/site.ts`: valor canônico `rdvex.contato@gmail.com`, usado pelos componentes de contato.
- `index.html`: canonical, Open Graph, JSON-LD de `LocalBusiness` e demais metadados usam `https://rdvex.pages.dev`, com `"email": "rdvex.contato@gmail.com"`.
- `SECURITY.md`, `README.md`, `DEPLOY.md` e `tests/`: usam o mesmo endereço para contato, relatos privados de vulnerabilidade e validação.

Status: **resolvido**. Não há mais endereço antigo nesses arquivos.

## 5. Validação

1. Abra o link `mailto:rdvex.contato@gmail.com` no site publicado e envie uma mensagem de teste.
2. Confirme recebimento e resposta com o remetente `rdvex.contato@gmail.com`.
3. Verifique SPF, DKIM e DMARC com uma ferramenta de análise de e-mail.
4. Confira que nenhum endereço antigo ou credencial aparece nos arquivos versionados.
