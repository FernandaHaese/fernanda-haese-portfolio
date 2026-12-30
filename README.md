# Portfólio Fernanda Haese

React, TypeScript, Tailwind CSS e TanStack Start com configuração nativa do Vite.

## Desenvolvimento

Use Node.js 22.12+ (o GitHub Actions usa Node 22) e npm. O único lockfile é
`package-lock.json`; instale com `npm ci` para reproduzir as versões registradas.

```sh
npm ci
npm run dev
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Build estático e GitHub Pages

O build gera `dist/client` com HTML pré-renderizado e assets. O TanStack Start
usa `src/server.ts` durante SSR/pré-renderização; o GitHub Pages serve apenas
os arquivos estáticos. Nitro não é necessário para esse destino.

`vite.config.ts` mantém `crawlLinks` e `failOnError` habilitados e inclui todos
os projetos de `src/data/projects.ts` explicitamente, inclusive os que ficam
atrás do botão de carregar mais. Os PDFs em `/files/` são copiados como assets,
sem tentativa de pré-renderização.

O workflow `.github/workflows/deploy-pages.yml` usa
`npm ci`, compila o site, copia `index.html` para `404.html` como fallback e
publica `dist/client`. Push em `main` ou execução manual aciona esse workflow.

A configuração preserva `base: "/"`, compatível com Pages na raiz do domínio
(site de usuário/organização ou domínio próprio). Hospedagem em um subdiretório
`/<repositorio>/` exige também revisar URLs absolutas dos assets e das rotas;
alterar somente `base` não resolve esses caminhos existentes.

As variáveis `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` e
`VITE_EMAILJS_PUBLIC_KEY` são incorporadas pelo Vite no build. O workflow já
as recebe das variáveis do repositório.
