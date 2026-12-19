# AUREX Auto Detailing — site demonstrativo

Landing page premium (React + TypeScript + Vite + Tailwind CSS + Lucide). Interface 100% em inglês americano; documentação em português.

## Estrutura

```
aurex/
├─ index.html                 # SEO, Open Graph, fontes
├─ vercel.json                # rewrites (rotas legais) + headers de segurança
├─ .env.example               # variáveis de ambiente
├─ public/
│  ├─ favicon.svg, og-image.svg, robots.txt
│  └─ images/*.svg            # PLACEHOLDERS — trocar por fotos reais
└─ src/
   ├─ config/site.ts          # ÚNICA fonte de dados: marca, contato, serviços, pacotes,
   │                          # galeria, depoimentos, dados jurídicos
   ├─ styles/index.css        # cores da marca (variáveis CSS) e animações
   ├─ lib/                    # consent.ts, validation.ts, router.tsx
   ├─ hooks/useReveal.ts
   ├─ components/
   │  ├─ layout/              # Header, Footer
   │  ├─ sections/            # Hero, About, Services, Packages, Gallery, Testimonials, Contact
   │  ├─ cookies/             # ConsentProvider, CookieBanner, CookiePreferences
   │  └─ ui/                  # Button, Logo, Reveal, SectionHeading, SocialIcon
   └─ pages/                  # Home, PrivacyPolicy, TermsOfService, CookiePolicy
```

## Rodar localmente

```bash
npm install
cp .env.example .env.local   # opcional
npm run dev                  # http://localhost:5173
npm run build && npm run preview
```

## Publicar na Vercel

1. Suba o projeto no GitHub (ou use `npx vercel`).
2. Vercel → Add New Project → importe o repositório. Framework: **Vite** (build `npm run build`, saída `dist`).
3. Em Settings → Environment Variables, cadastre as variáveis abaixo.
4. Deploy. HTTPS é automático; `vercel.json` já cuida das rotas `/privacy-policy`, `/terms-of-service`, `/cookie-policy`.

## Variáveis de ambiente (todas opcionais)

| Variável | Uso |
|---|---|
| `VITE_FORM_ENDPOINT` | URL que recebe o formulário (Formspree, Web3Forms, API própria). **Vazia = o formulário informa que não está conectado; nunca simula sucesso.** |
| `VITE_TURNSTILE_SITE_KEY` | Chave pública do Cloudflare Turnstile (anti-bot extra). |
| `VITE_GA_ID` | Google Analytics 4. Só carrega após consentimento de Analytics. |
| `VITE_META_PIXEL_ID` | Meta Pixel. Só carrega após consentimento de Marketing. |

Variáveis `VITE_*` ficam visíveis no navegador: use apenas chaves públicas. Segredos (chaves privadas, validação do Turnstile) devem ficar em um backend/serverless.

## Integrações pendentes

- **Recebimento do formulário** (`VITE_FORM_ENDPOINT`). O provedor deve também validar os dados no servidor e, se usar Turnstile, verificar o token com a chave secreta.
- **Fotos de demonstração**: o site usa fotos livres do Unsplash (carregadas da CDN deles, URLs em `src/config/site.ts`, função `photo(id, ...)`). Se uma falhar, entra o SVG local. Para trocar por fotos do cliente, substitua o `id` por `src: '/images/arquivo.webp'`. A seção Before/After usa a mesma foto com efeito de sujeira simulado.
- **Fotografias reais** em `public/images/` (hero 2400×1350, demais ~1600 px, WebP, < 250 KB) e atualização dos caminhos em `src/config/site.ts`. Os arquivos atuais são ilustrações geradas, não fotos.
- **Open Graph**: `og-image.svg` não é aceito por todas as redes sociais; gere um PNG/JPG 1200×630 e troque em `index.html`.
- **Fontes**: carregadas do Google Fonts (envia o IP do visitante ao Google). Para evitar, hospede localmente e remova o trecho correspondente da Privacy Policy.
- Analytics/Pixel (opcional) e redes sociais (`socials` em `site.ts`).

## Jurídico — o que preencher e revisar

Os textos são modelos editáveis, **não** garantem conformidade legal. Antes do uso comercial, um advogado deve revisar tudo.

Preencher em `src/config/site.ts` (`contact` e `legal`):

- razão social, endereço, telefone, e-mail de contato;
- e-mail de privacidade, jurisdição/lei aplicável;
- fornecedores realmente usados (formulário, analytics, publicidade);
- prazo de retenção de dados (`[retention period]` na Privacy Policy);
- termos de agendamento e cancelamento (seção 4 dos Terms), ou remover;
- remover da Privacy/Cookie Policy qualquer serviço não utilizado;
- ao alterar os textos de forma relevante, mude `legal.policyVersion`: todos os visitantes verão o banner de novo.

## Cookies e consentimento

- Banner na primeira visita: **Accept All**, **Reject Non-Essential** (mesmo peso visual) e **Customize Preferences**.
- Analytics e Marketing começam **desligados**; nada de terceiros carrega antes do opt-in.
- Escolha, versão da política e data ficam em `localStorage` (`aurex_cookie_consent`).
- Botão **Cookie Settings** no rodapé para alterar ou revogar; ao revogar, scripts deixam de carregar e cookies conhecidos (`_ga*`, `_gid`, `_fbp`) são apagados.
- Sinal Global Privacy Control (GPC) bloqueia Marketing.
- Mudou a versão da política → consentimento pedido de novo.

## Personalizar para outro cliente

Edite `src/config/site.ts` (textos, serviços, pacotes, preços, contato, redes), `src/styles/index.css` (cores) e `public/` (logo/favicon/imagens). O logotipo é o componente `src/components/ui/Logo.tsx`.

## Observações de qualidade

- Depoimentos: lista vazia por padrão; a seção mostra aviso "Reviews coming soon". Adicione somente avaliações reais.
- Galeria: exibe aviso de que as imagens são ilustrativas.
- Pacotes: "QUOTE BASED", sem preços inventados.
