# Navalha de Ouro

Site institucional demonstrativo de uma página (SPA), desenvolvido em português do Brasil com React, TypeScript e Vite.

**Demonstração:** [navalhadeoouro.vercel.app](https://navalhadeoouro.vercel.app)

## Funcionalidades

- Apresentação da barbearia, serviços, galeria e contato.
- Layout responsivo, navegação por seções e suporte a movimento reduzido.
- Formulário de agendamento que prepara uma mensagem e abre o WhatsApp.
- Depoimentos identificados como fictícios e avatares ilustrativos.
- Imagens locais ilustrativas em `public/images/`.

## Tecnologias

- React 19, TypeScript e Vite 8
- React Router e Lucide React
- Oxlint
- GitHub Actions para publicação no GitHub Pages
- Vercel para hospedagem da demonstração

## Desenvolvimento local

Requisitos: Node.js 22 ou superior e npm.

```bash
npm ci
npm run dev
npm run build
npm run lint
npm run preview
```

## Publicação

### Vercel

A demonstração está hospedada em [navalhadeoouro.vercel.app](https://navalhadeoouro.vercel.app). O projeto usa `npm run build` e a pasta de saída `dist`; `vercel.json` também configura o fallback necessário para as rotas da SPA. O repositório do projeto é [borgesdefariadev/navalhadeourobarbershop](https://github.com/borgesdefariadev/navalhadeourobarbershop). A integração com o GitHub é gerenciada nas configurações do projeto no painel do Vercel; confirme que ela continua ativa para manter os deploys automáticos após pushes.

### GitHub Pages

O workflow `.github/workflows/deploy-pages.yml` também publica o site no GitHub Pages a cada push para `main` e pode ser iniciado manualmente pela aba **Actions**. O endereço correspondente é [borgesdefariadev.github.io/navalhadeourobarbershop](https://borgesdefariadev.github.io/navalhadeourobarbershop/). Para habilitá-lo, selecione **GitHub Actions** como origem em **Settings → Pages**.

## Conteúdo demonstrativo

Este projeto é uma demonstração. Antes de usá-lo como site comercial, confirme e atualize:

- Serviços, preços e durações.
- Endereço e horários de atendimento.
- Número de WhatsApp configurado em `src/components/Sections.tsx`.
- Imagens ilustrativas, substituindo-as por fotos próprias quando disponíveis.
- Depoimentos, substituindo os fictícios somente por avaliações reais e autorizadas.

O projeto não inclui configuração de Google Analytics ou Search Console. Não há métricas de tráfego coletadas pela aplicação.

## Organização

- `src/App.tsx`: shell, rotas e navegação.
- `src/components/Sections.tsx`: conteúdo das seções e formulário de agendamento.
- `src/App.css` e `src/index.css`: estilos e identidade visual.
- `vite.config.ts`: configuração do Vite e caminho-base.
- `vercel.json`: saída de build e rewrite para a SPA.
- `.github/workflows/deploy-pages.yml`: publicação no GitHub Pages.
