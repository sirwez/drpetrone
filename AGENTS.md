# Orientações de manutenção — Doutor Petrone

## Primeiro passo

Leia o README.md antes de modificar o projeto. Este é um site institucional em Vue 3, Vite e geração estática, não um sistema de prontuários nem uma plataforma de agendamento.

## Regras do projeto

- Mantenha a arquitetura de componentes Vue (`src/components/`, `src/pages/`) e a geração estática com HTML próprio por rota.
- Edite o código-fonte; nunca edite manualmente `dist/` ou `.ssr/`.
- Centralize dados de contato, preço, identidade e origens em `src/config.mjs`; listas editoriais em `src/content.mjs`.
- Para novas páginas, cadastre a rota e seus metadados em `src/routes.js`, adicione os links e atualize os testes.
- Preserve a identidade visual, experiência mobile-first, navegação por links, acessibilidade e avisos sobre urgência.
- Não invente qualificações médicas, preço, condições de atendimento, depoimentos, garantias de resultado nem especialidades. Solicite confirmação ao médico quando necessário.
- Não inclua formulários clínicos, dados sensíveis, rastreadores, pagamentos ou integrações de terceiros sem autorização e análise de privacidade/segurança.
- Variáveis do frontend são públicas; não use segredos em `.env` para este site.
- Mantenha a indexação desativada (`SITE_INDEXABLE=false`) até aprovação e migração do acervo. Não substitua o domínio original antes de preservar seus artigos, política e rotas históricas.
- Não modifique o conteúdo médico, termos de atendimento ou condições de privacidade sem validação do profissional.
- Não publique, faça alteração de DNS ou substitua o site existente sem solicitação expressa do responsável.

## Validação

1. Instale as dependências com `npm ci`.
2. Para desenvolvimento: `npm run dev`.
3. Execute `npm test` após qualquer alteração.
4. Use `npm run preview` e confira desktop, celular, menu, FAQ, busca e filtros do blog, contato, links e 404.
5. Informe mudanças, testes executados, limitações e possíveis pendências na entrega.
