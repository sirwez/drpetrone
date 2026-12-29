# Dr. Petrone Bandeira — site institucional

**Versão 1.0.0 | Entrega para revisão e publicação**

Este projeto é uma proposta completa de reorganização do site institucional do Dr. Petrone Bandeira. O objetivo é facilitar a jornada de quem chega pelo Google, Instagram ou TikTok, com informações centralizadas sobre o atendimento, a formação do médico e os conteúdos educativos, e um caminho claro até o contato pelo WhatsApp.

O código-fonte está em **Vue 3**, com **Vite** e geração de HTML estático. É possível modificar o site, publicar em hospedagem estática e transferir a manutenção para outro desenvolvedor ou assistente de IA.

## 1. Para o doutor: por onde começar

- Abra a proposta e confira se os textos, fotos, contatos, serviços e condições de atendimento representam sua prática.
- O botão de agendamento direciona ao WhatsApp. Não há cobrança, cadastro ou agendamento automatizado pelo site.
- O valor da consulta ainda não está preenchido; é exibido “Valor informado pelo WhatsApp”.
- A área do blog cataloga 18 conteúdos. Três temas têm páginas resumidas locais; os demais levam aos artigos integrais do site atual.
- O conteúdo acadêmico fica separado do atendimento, mas continua acessível no rodapé e na página de apresentação.
- Esta entrega é para sua revisão. A indexação por mecanismos de busca vem desativada para não competir com o site existente.

Se você receber um arquivo ZIP, extraia-o. A pasta `dist/` incluída no pacote contém o site compilado, pronto para hospedagem estática; não é necessário conhecer programação para entregá-la a quem administra a hospedagem. Para editar as páginas, use os arquivos-fonte e gere novamente a pasta `dist/`.

## 2. Como executar (para desenvolvedores ou IA)

Requisitos: **Node.js 22.12+** (recomendado Node 24 LTS) e npm. O projeto também suporta Node 20.19+. A primeira instalação precisa de acesso ao registro npm.

Na raiz do projeto, execute:

```bash
npm ci
npm run dev
```

Acesse **http://127.0.0.1:4173**. O Vite recarrega as alterações durante o desenvolvimento.

Para gerar e verificar a versão publicável:

```bash
npm test
npm run preview
```

O teste executa a compilação e valida a saída. Abra novamente http://127.0.0.1:4173 (pare o servidor de desenvolvimento antes).

| Comando | Finalidade |
| --- | --- |
| `npm ci` | Instalar as versões exatas do lockfile |
| `npm run dev` | Desenvolvimento com atualização automática |
| `npm run build` | Gerar os arquivos estáticos em `dist/` |
| `npm run check` | Verificar a saída já gerada |
| `npm test` | Gerar e verificar o site |
| `npm run preview` | Servir localmente os arquivos de `dist/`, inclusive a página 404 |

## 3. Onde alterar cada coisa

| Arquivo ou pasta | Responsabilidade |
| --- | --- |
| `src/config.mjs` | Nome, CRM, WhatsApp, e-mail, redes sociais, valor e configurações de publicação |
| `src/content.mjs` | Serviços, etapas, perguntas frequentes, catálogo do blog e publicações científicas |
| `src/pages/` | Uma página Vue por rota; conteúdo e composição de cada tela |
| `src/components/` | Cabeçalho, rodapé, botões, agendamento, cards, FAQs, ícones e demais componentes reutilizáveis |
| `src/App.vue` | Estrutura geral das páginas e escolha do layout |
| `src/routes.js` | Cadastro de páginas, URL, título e descrição de SEO |
| `src/main.js` | Inicialização e hidratação do Vue no navegador |
| `src/entry-server.js` | Renderização de páginas durante a compilação |
| `public/styles.css` | Identidade visual, tipografia, cores, espaçamento e responsividade |
| `public/images/` | Fotografias profissionais; substituir pelos arquivos aprovados, se necessário |
| `public/favicon.svg` | Ícone do site |
| `public/THIRD_PARTY_NOTICES.txt` | Licença do runtime Vue distribuído |
| `scripts/build.mjs` | Compilação cliente/servidor, HTML estático, metadados e arquivos de hospedagem |
| `scripts/check.mjs` | Verificação automatizada da saída |
| `scripts/serve.mjs` | Servidor local de prévia, sem dependências adicionais |
| `.env.example` | Modelo de configuração pública |
| `AGENTS.md` | Instruções para manutenção com assistentes de IA |
| `dist/` | Resultado da compilação; não editar manualmente |
| `package-lock.json` | Versões exatas e integridade das dependências |

### Páginas existentes

| Rota | Conteúdo |
| --- | --- |
| `/` | Apresentação, atendimentos, processo, valor, trajetória, FAQ e conteúdos |
| `/teleconsulta/` | Detalhes da consulta e agendamento |
| `/sobre/` | Formação e trajetória |
| `/blog/` | Busca por palavra e filtro por categoria |
| `/academico/` | Consultoria acadêmica, publicações e livro |
| `/check-up/` | Prevenção e avaliação individual |
| `/renovacao-de-receita/` | Avaliação de medicamentos e prescrições |
| `/devolucao/` | Resumo das condições de cancelamento, remarcação e devolução |
| `/privacidade/` | Informações de navegação e canais externos |
| `/bio/` | Página compacta de links para redes sociais |
| `/404.html` | Página para endereços inexistentes |

### Alterações frequentes

**Valor da consulta:** copie `.env.example` para `.env` e preencha `CONSULTATION_PRICE` com o valor confirmado em reais, com ponto decimal. Em branco, o site continua orientando contato para consultar o valor.

**WhatsApp, e-mail e redes:** altere os campos de `src/config.mjs`. O componente `ContactButton.vue` centraliza o agendamento. A mensagem padrão é genérica e não deve pedir dados de saúde.

**Textos e perguntas:** altere `src/content.mjs` ou a página em `src/pages/`. A home e a página de teleconsulta reutilizam os componentes compartilhados, evitando alterações duplicadas.

**Identidade visual:** altere as variáveis CSS no início de `public/styles.css`. As fotografias estão em `public/images/`. Preserve legibilidade, contraste, responsividade e acessibilidade.

**Novo artigo:** inclua slug, título, categoria e resumo no array `posts` de `src/content.mjs`. Para hospedar o texto completo localmente, crie a página Vue, registre a rota em `src/routes.js` e atualize a lógica de links em `src/components/PostGrid.vue`. Atualize os testes quando mudar o catálogo ou o número de páginas.

## 4. Arquitetura e tecnologia

- **Vue 3 + Composition API:** componentes Single File Component (`.vue`), com `<script setup>`.
- **Vite:** desenvolvimento e compilação.
- **Geração estática (SSG):** o build executa o Vue no Node para produzir um HTML completo por rota. O JavaScript hidrata o conteúdo no navegador e ativa os controles interativos, como menu e busca do blog.
- Navegação por links HTML normais. Não depende de Vue Router nem de fallback SPA em produção.
- CSS próprio, sem CDN, bibliotecas de interface ou fontes externas.
- Sem back-end, banco de dados, cadastro, pagamento integrado, analytics ou coleta de informações clínicas.
- Cada página recebe título, descrição, metadados sociais e, com URL definitiva, canonical. A versão indexável gera sitemap.

## 5. Publicação (Cloudflare Pages ou hospedagem equivalente)

### Demonstração da proposta

Mantenha `SITE_INDEXABLE=false` (padrão). Opcionalmente, informe `SITE_URL` com a URL HTTPS da demonstração, sem caminho. O build inclui `noindex,nofollow`, cabeçalho X-Robots-Tag e robots.txt restritivo. Isso não é autenticação: use um controle de acesso na hospedagem se precisar de uma prévia privada.

### Cloudflare Pages

**Upload direto:** gere a versão por `npm run build` e envie a pasta `dist/` ou seu conteúdo conforme o fluxo de upload do painel. O arquivo `index.html` deve estar na raiz publicada, junto de `assets/`, `images/` e as pastas das páginas.

**Integração com Git:** crie um projeto Pages, selecione o repositório e configure:

| Opção | Valor |
| --- | --- |
| Framework preset | None |
| Comando de build | `npm run build` |
| Diretório de saída | `dist` |
| Versão do Node | 22.12+ ou 24 |
| Diretório raiz | Raiz do projeto |

O mesmo resultado funciona em hospedagens estáticas que servem `index.html` dentro dos diretórios. Configure o tratamento de `404.html` e HTTPS. O arquivo `_headers` é específico do Cloudflare Pages; em outra hospedagem, configure cabeçalhos equivalentes.

### Variáveis públicas

| Variável | Padrão | Finalidade |
| --- | --- | --- |
| `CONSULTATION_PRICE` | Em branco | Valor confirmado da consulta em BRL |
| `BLOG_SOURCE` | `https://doutorpetrone.com.br` | Origem dos artigos completos e da política anterior |
| `SITE_URL` | Em branco | Origem HTTPS do site, sem caminho, para metadados |
| `SITE_INDEXABLE` | `false` | Permitir indexação após revisão e migração |

Essas variáveis são incorporadas ao código público. **Não coloque senhas, tokens ou outras credenciais nelas.**

## 6. Antes de substituir o domínio atual

A proposta não deve substituir automaticamente o site em produção. Ela preserva o catálogo e os links, mas não contém cópias integrais de todos os artigos do site existente.

- [ ] Validar nome, CRM, registro profissional, escopo do atendimento, formação, publicações e fotos.
- [ ] Confirmar valor, horários, modalidades, idade do público, contato, retorno, recibo, Pix e regras de cancelamento/devolução.
- [ ] Autorizar o uso das fotografias, textos e demais materiais.
- [ ] Revisar os avisos médicos e a página de privacidade, adequando-os à operação real, aos serviços externos e às regras aplicáveis.
- [ ] Migrar os artigos completos e a política de devolução; preservar os slugs históricos ou preparar redirecionamentos.
- [ ] Se o acervo ficar em outro domínio, definir `BLOG_SOURCE` para essa origem.
- [ ] Revisar os links externos das três páginas resumidas, do catálogo e da política; evitar que apontem de volta para si mesmas.
- [ ] Conferir o site em dispositivos móveis e desktop; testar WhatsApp, e-mail, busca, FAQ, redes sociais, links de artigos e página 404.
- [ ] Manter cópia do site atual e preparar um procedimento de reversão.
- [ ] Somente depois da aprovação, configurar `SITE_URL` e `SITE_INDEXABLE=true`, gerar a versão final e publicar.

Há uma proteção no build: a publicação indexável falha quando `SITE_URL` e `BLOG_SOURCE` são a mesma origem. Ao completar a migração para o novo site, adapte os links e essa validação; não simplesmente desative a proteção antes de preservar o conteúdo existente.

O aviso de privacidade incluído descreve o frontend, não é uma política completa de tratamento de dados do consultório. A revisão pelo responsável é indispensável. Nenhum depoimento, promessa clínica, especialidade sem registro ou formulário de dados clínicos foi acrescentado.

## 7. Contexto e manutenção

As informações de partida foram obtidas do site público do Dr. Petrone (https://doutorpetrone.com.br/) durante a análise de 27/12/2026. O registro profissional consultado naquela etapa indicava CRM-PI 12781, sem especialidade registrada. As fotografias são provenientes do site público existente. Confirme sua atualidade e autorização antes de publicar.

A proposta prioriza atendimento médico na navegação, mantendo formação, blog, pesquisa e consultoria. Os textos foram organizados para tornar a leitura mais direta, sem inventar preço ou prometer resultado. O site não gera consultas nem confirma agendamentos por conta própria.

Para continuar a manutenção, leia primeiro `AGENTS.md` e este README, confira os arquivos correspondentes e execute os testes ao final.
