# PetJoy

Site institucional de um petshop criado com Next.js + React + TailwindCSS.

![Minha Imagem](public/screenshot.jpeg)


## Visão geral
Projeto frontend com rotas App Router (Next 13+), componentes React funcionais e uso de bibliotecas como `embla-carousel`, `lucide-react` e `@phosphor-icons/react`.

## Tecnologias
- Next.js 16 ([next.config.ts](next.config.ts))
- React 19
- TypeScript ([tsconfig.json](tsconfig.json))
- Tailwind CSS ([postcss.config.mjs](postcss.config.mjs), [app/globals.css](app/globals.css))
- Embla Carousel ([app/_components/testimonials.tsx](app/_components/testimonials.tsx), [app/_components/services.tsx](app/_components/services.tsx))

## Estrutura principal
- Páginas / layout:
  - [app/layout.tsx](app/layout.tsx)
  - [app/page.tsx](app/page.tsx)
- Componentes principais:
  - [`Hero`](app/_components/hero.tsx) — [app/_components/hero.tsx](app/_components/hero.tsx)
  - [`About`](app/_components/about.tsx) — [app/_components/about.tsx](app/_components/about.tsx)
  - [`Services`](app/_components/services.tsx) — [app/_components/services.tsx](app/_components/services.tsx)
  - [`Testimonials`](app/_components/testimonials.tsx) — [app/_components/testimonials.tsx](app/_components/testimonials.tsx)
  - [`Footer`](app/_components/footer.tsx) — [app/_components/footer.tsx](app/_components/footer.tsx)
- UI / utilitários:
  - [`Button`](components/ui/button.tsx) — [components/ui/button.tsx](components/ui/button.tsx)
  - [`cn`](lib/utils.ts) — [lib/utils.ts](lib/utils.ts)
- Configurações:
  - [package.json](package.json)
  - [components.json](components.json)
  - [postcss.config.mjs](postcss.config.mjs)

## Scripts úteis
Veja todos os scripts em [package.json](package.json).

Para rodar localmente:
// (run in project root)
npm install
npm run dev

Para build e start:
npm run build
npm run start


Obs: o projeto usa Next App Router; as páginas e componentes estão dentro de [app/](app).

## Como contribuir
1. Faça fork / branch com nome descritivo.
2. Atualize componentes em [app/_components/](app/_components/).
3. Rode testes manuais com `npm run dev` e verifique estilos em [app/globals.css](app/globals.css).
4. Abra PR com descrição das mudanças.

## Notas adicionais
- Imagens estão em `public/` (referenciadas por componentes em [app/_components/](app/_components/)).
- Variáveis de tipagem e builds de desenvolvimento ficam em `.next/` (gerado pelo Next).

---
Projeto pronto para desenvolvimento e customização. Abra os arquivos referenciados acima para editar componentes ou estilos.

---
Projeto criado por Sujeito Programador e com algumas modificações minhas.