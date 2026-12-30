# Relatório da migração técnica

## Escopo e alterações

Trabalho realizado exclusivamente na branch `main`, sem commit, push, merge ou
deploy. A integração externa com o GitHub já havia sido desvinculada pelo usuário.

- `vite.config.ts`: substituído o wrapper por `defineConfig` do Vite e pelos
  plugins já instalados de Tailwind CSS, caminhos TypeScript, TanStack Start e
  React, nessa ordem. Preservados `base: "/"`, Lightning CSS, servidor de
  desenvolvimento em `::`/8080, entrada `server`, `enabled`, `crawlLinks` e
  `failOnError` da pré-renderização.
- Incluídos explicitamente os 16 slugs do catálogo na pré-renderização. Antes,
  o crawler só encontrava os seis projetos inicialmente visíveis. PDFs em
  `/files/` foram excluídos do crawler; continuam copiados integralmente.
- `src/routes/__root.tsx`: removido o envio de erros ao Lovable. Mantidos o
  console e toda a interface de erro. Corrigido o tipo das propriedades com
  `ErrorComponentProps`, pois o erro recebido pelo roteador é `unknown`.
- Excluído `src/lib/lovable-error-reporting.ts`. Os módulos genéricos de erro,
  `src/server.ts` e `src/start.ts` foram preservados.
- Removidos `.lovable/plan.md`, `.lovable/project.json`, `bun.lock` e
  `bunfig.toml`. Removida a entrada obsoleta de Bun em `.prettierignore`.
- `AGENTS.md`: substituído o aviso de integração ativa por orientações de
  manutenção independentes; mantida a proteção ao histórico publicado.
- `package.json`: adicionado `npm run typecheck` e requisito Node >=22.12.0.
  npm padronizado por documentação, lockfile único e workflow existente.
- `eslint.config.js`: excluído `.tanstack` da análise por conter artefatos gerados.
- Criados `README.md` e este relatório. Workflow de Pages preservado sem execução.

## Dependências

Removidas diretamente `@lovable.dev/vite-tanstack-config` e `nitro`.
Nitro já estava desabilitado e não é necessário para servir `dist/client` no
GitHub Pages. A pré-renderização continua usando o servidor do TanStack Start.

O lockfile perdeu 49 entradas, incluindo as integrações transitivas
`@lovable.dev/vite-plugin-dev-server-bridge`,
`@lovable.dev/vite-plugin-hmr-gate`, `@tanstack/devtools-vite`,
`@tanstack/devtools-client`, `@tanstack/devtools-event-bus` e
`@tanstack/devtools-event-client`, além das dependências exclusivas removidas.
Nenhuma versão de pacote mantido foi alterada em relação ao lockfile encontrado
no início da tarefa. As faixas das demais dependências diretas foram preservadas.

Já existiam alterações locais em `package-lock.json` e `src/routeTree.gen.ts`.
O primeiro foi atualizado a partir desse estado; o segundo permanece idêntico
ao arquivo encontrado no início, confirmado por hash.

## Validação

Ambiente local: Node 24.24.0 e npm 12.2.3. O workflow mantém Node 22; essa versão
não foi executada localmente.

| Verificação | Antes | Depois |
| --- | --- | --- |
| Build | Passou | Passou |
| Pré-renderização | 10 HTMLs: 4 páginas + 6 projetos; log também contabilizava um PDF | 20 HTMLs: 4 páginas + 16 projetos |
| Typecheck | Falhou: TS2322 nas propriedades do componente de erro | Passou |
| Lint completo | 6.972 erros e 6 avisos | 6.720 erros e 6 avisos |
| Instalação limpa | Não executada antes do build inicial | `npm ci --offline --no-audit --no-fund` passou |

Também passaram:

- ESLint dos arquivos de código/configuração alterados.
- `git diff --check` e `npm ls --depth=0`.
- Respostas HTTP 200 no servidor local para `/`, `/about`, `/contact`,
  `/portfolio` e `/portfolio/cartao-de-visita-advocia`.
- Verificação dos HTMLs de todos os 16 projetos em `dist/client/portfolio`.
- Comparação dos dez HTMLs anteriores, excluindo scripts e tags de links de
  carregamento: conteúdo idêntico. CSS gerado e todos os assets públicos
  idênticos por SHA-256. Não houve teste visual automatizado no navegador.
- Busca por integrações Lovable no código, configuração, lockfile e saída
  cliente: nenhuma ocorrência.

## Problemas e limites

- O lint completo continua falhando em arquivos anteriores à migração, por
  formatação (principalmente CRLF); os seis avisos são de React Fast Refresh.
  Não foi feita uma reformatação global fora do escopo.
- A instalação inicialmente encontrou EPERM porque o Vite existente mantinha
  binários carregados. Ele foi parado temporariamente; a instalação limpa
  passou e o servidor foi reiniciado na porta 8080.
- O build inicialmente encontrou falha de conexão localhost. Preservar o
  endereço `::` usado pelo wrapper anterior resolveu a pré-renderização.
- Permanecem avisos sobre chunk acima de 500 kB e resolução nativa de caminhos
  disponível no Vite. O plugin de caminhos foi mantido conforme solicitado.
- npm informou depreciação de `tsconfck` e Recharts 2. Não foram feitas
  atualizações de versão nem executado `npm audit`.
- Ao reconectar o navegador existente ao servidor de desenvolvimento, foram
  registrados um aviso de propriedade SVG `clip-path` e divergência de
  hidratação entre inglês no servidor e português no cliente. Os respectivos
  trechos de SVG e detecção de idioma não foram alterados nesta migração;
  a ocorrência merece investigação separada.
- GitHub Pages preservado para a raiz de domínio (`base: "/"`). Hospedagem em
  `/<repositorio>/` continua exigindo adaptação das URLs absolutas existentes.
  Nenhum deploy foi realizado para validar um domínio remoto.

Logs locais ignorados pelo Git: `baseline-*.log` e `migration-*.log`. Comparação
e cópias de referência locais em `.tanstack/migration`, também ignorado.

Referências consultadas: [plugins Tailwind/TanStack](https://tailwindcss.com/docs/installation/framework-guides/tanstack-start)
e [pré-renderização do TanStack Start](https://tanstack.com/start/latest/docs/framework/react/guide/static-prerendering).
As opções foram conferidas também nos fontes das versões efetivamente instaladas.
