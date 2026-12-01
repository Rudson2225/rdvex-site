# E-mail e variáveis de ambiente — RDVEX

O endereço de contato canônico do projeto é **`contato@rdvex.tech`**, no domínio próprio `rdvex.tech`. Ele deve ser o único endereço usado em documentação, links `mailto:`, dados estruturados e canais de atendimento.

## 1. Criar a caixa `contato@rdvex.tech`

Escolha uma das duas abordagens:

### Opção A — Caixa postal com provedor de e-mail

1. Contrate/ative um serviço de e-mail que aceite domínio próprio (por exemplo, Zoho Mail ou outro provedor equivalente).
2. Cadastre o domínio `rdvex.tech` e crie a caixa `contato@rdvex.tech`.
3. Aponte os registros **MX** do domínio para o provedor e conclua a verificação de propriedade.

### Opção B — Encaminhamento de e-mail

1. Ative um serviço de *email forwarding* (por exemplo, Cloudflare Email Routing) para `rdvex.tech`.
2. Encaminhe `contato@rdvex.tech` para a caixa real que você já acompanha.
3. Configure o envio como `contato@rdvex.tech` (SMTP do provedor ou "enviar como" do seu cliente de e-mail), para que as respostas não saiam com o endereço pessoal.

## 2. DNS de autenticação (evita spam e spoofing)

Use os valores fornecidos pelo provedor escolhido — não copie exemplos genéricos para produção:

- **SPF:** registro `TXT` na raiz com o `include:` do provedor.
- **DKIM:** registros `TXT`/`CNAME` de assinatura publicados pelo provedor.
- **DMARC:** registro `TXT` em `_dmarc`, começando com política de monitoramento (`p=none`) e relatórios para `contato@rdvex.tech`; endureça para `quarantine`/`reject` depois de validar SPF e DKIM.

## 3. Variáveis `VITE_*` (dados públicos de contato)

Modelo versionado em `.env.example`:

| Variável | Uso |
| --- | --- |
| `VITE_WHATSAPP` | Número público do WhatsApp, somente dígitos com DDI e DDD, usado nos links `wa.me`. |
| `VITE_INSTAGRAM` | Perfil público do Instagram. |
| `VITE_SERVICE_REGION` | Região de atendimento exibida no site. |
| `VITE_SITE_URL` | URL pública final do site, **sem barra no fim** (ex.: `https://rudson2225.github.io/rdvex-site`). |

Regras importantes:

- Tudo que começa com `VITE_` é embutido no bundle em **tempo de build** e fica público. **Nunca** coloque senhas, tokens, chaves de API ou credenciais de SMTP nessas variáveis.
- Para desenvolvimento local, copie `.env.example` para `.env`. O `.env` já está no `.gitignore` e não deve ser commitado.
- No **Netlify**, cadastre os mesmos nomes em **Site configuration → Environment variables** e gere um novo deploy para o build incorporar os valores.
- Se algum valor for necessário no build do **GitHub Pages**, cadastre-o em **Settings → Secrets and variables → Actions** e exponha-o ao passo de build como variável de ambiente (variáveis, não segredos).
- Integrações que exigem segredo (formulários com chave privada, SMTP, APIs autenticadas) precisam de backend ou função serverless; não devem ser implementadas com `VITE_*`.

## 4. Onde o e-mail aparece no site

- `index.html`: o bloco JSON-LD de `LocalBusiness` já declara `"email": "contato@rdvex.tech"`.
- `SECURITY.md` e `README.md`: usam `contato@rdvex.tech` para contato e relatos privados de vulnerabilidade.

**Pendência conhecida (fora do escopo desta atualização de documentação/CI):** os componentes `src/components/Contact.tsx` e `src/components/Footer.tsx` ainda contêm o endereço antigo embutido no código. Eles precisam ser atualizados para `contato@rdvex.tech` — ou passar a ler o valor de uma variável pública, caso essa opção seja adotada — em uma alteração específica de `src/`.

## 5. Validação

1. Abra o link `mailto:contato@rdvex.tech` no site publicado e envie uma mensagem de teste.
2. Confirme recebimento e resposta com o remetente `contato@rdvex.tech`.
3. Verifique SPF, DKIM e DMARC com uma ferramenta de análise de e-mail.
4. Confira que nenhum endereço antigo ou credencial aparece nos arquivos versionados.
