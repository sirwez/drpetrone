# Dr. Petrone Bandeira — redesign

Proposta de site institucional estático e mobile-first. O atendimento médico ganha prioridade na navegação; blog, pesquisa e trajetória permanecem disponíveis em páginas separadas. A identidade usa tons de verde, tipografia editorial, fotografias reais do site público e componentes de leitura simples.

## Executar

Requer somente **Node.js 18+** (recomendado Node 22 ou atual). Sem dependências npm e sem frameworks no navegador.

```sh
npm run dev
```

Acesse http://127.0.0.1:4173. O comando gera os HTMLs e inicia o servidor local. Após editar fontes, gere novamente.

```sh
npm run build
npm test
```

## Cloudflare Pages

- Upload direto: compartilhe o conteúdo de `dist/` pelo Direct Upload do Pages.
- Integração com Git: comando de build `npm run build`; diretório de saída `dist`; framework preset **None**; Node.js 22 ou superior.
- Não é necessário servidor, banco, Worker ou instalação de dependências.
- As rotas têm HTML próprio e os links funcionam sem JavaScript. Não é preciso uma regra de fallback SPA.

## Configuração e arquitetura

- `src/config.mjs`: identidade, CRM, contatos, valor da consulta, origem dos artigos e indexação.
- `src/content.mjs`: atendimentos, etapas, dúvidas, catálogo e publicações.
- `src/templates.mjs`: renderização estática, componentes e páginas.
- `public/styles.css`: design e responsividade.
- `public/app.js`: menu no celular, busca e filtros do blog.
- `public/images/`: imagens profissionais provenientes do site original, incluídas no build.
- `scripts/build.mjs`: gera páginas e configurações para hospedagem.
- `scripts/check.mjs`: verifica páginas, links e recursos internos.

Rotas: `/`, `/teleconsulta/`, `/sobre/`, `/blog/`, `/academico/`, `/check-up/`, `/renovacao-de-receita/`, `/devolucao/`, `/privacidade/`, `/bio/`, além de `404.html`.

### Valor da consulta

O site original não publica o valor. A proposta exibe a informação no cartão de agendamento, sem inventar preço. Com valor confirmado, use a variável de ambiente `CONSULTATION_PRICE` em reais, com ponto decimal, ou edite `src/config.mjs`.

### Publicação como proposta e migração

Por padrão, o build inclui `noindex,nofollow` nos HTMLs e cabeçalhos. A intenção é que a demonstração no subdomínio Pages não apareça antes da revisão do médico. A página é navegável, e os botões de contato usam o número público divulgado no site original.

Os botões principais têm o atributo `data-contact` para identificar a posição do CTA. Após a validação, pode-se medir visitas, cliques de contato, conversas, agendamentos e consultas concluídas sem incluir dados de saúde, texto de mensagens ou motivos clínicos em ferramentas de marketing. Não há analytics ou coleta ativa nesta versão.

O blog tem busca, categorias e as 18 entradas do catálogo original. A teleconsulta, check-up e renovação possuem páginas resumidas próprias. Os demais textos abrem a publicação integral no site original, preservando os conteúdos durante a demonstração. A área acadêmica foi reorganizada com os links das publicações e do currículo.

Para substituir o domínio original, é necessário primeiro migrar os textos integrais e seus slugs (ou definir `BLOG_SOURCE` com um domínio onde permaneçam disponíveis), revisar os links aos artigos e à política original, validar condições, valor, horários, escopo dos serviços e consentimento de uso das imagens. Confirme também o texto de privacidade com o responsável pelo atendimento e a operação real do tratamento de dados e hospedagem. O texto incluído descreve somente o comportamento deste frontend, não substitui uma política do consultório. Não foram incluídos depoimentos de terceiros, promessas clínicas, especialidades sem RQE, formulário clínico ou rastreadores.

Após validação, configure `SITE_URL` com a URL HTTPS definitiva e `SITE_INDEXABLE=true`. Isso gera canonical, Open Graph, sitemap e habilita os metadados de indexação. Não finalize a migração sem conferir as rotas históricas e links externos.

### Fonte das informações

Site público https://doutorpetrone.com.br/ (páginas inicial, teleconsulta, sobre, blog, acadêmico e devolução), consultado em 27/12/2026. Registro público consultado no CFM: CRM-PI 12781, situação regular, sem especialidade registrada. As fotos são as mesmas fotografias profissionais públicas, não foram geradas ou retocadas.

## Decisões

Em vez de dependências Vue/Vite, este projeto usa geração estática em Node.js e JS progressivo: a rede do ambiente de desenvolvimento não permitiu acessar o npm e a necessidade principal é disponibilizar rapidamente a pasta dist. O código não depende de CDN, bibliotecas remotas ou fontes de terceiros.
