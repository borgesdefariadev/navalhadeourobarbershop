# Navalha de Ouro

Site institucional de uma página (SPA) para a barbearia Navalha de Ouro, feito em português do Brasil. O projeto usa React, TypeScript e Vite e está preparado para publicação gratuita no GitHub Pages.

## O que o site inclui

- **Início (Hero):** apresentação da marca e chamadas para conhecer os serviços ou agendar.
- **Sobre:** seção de apresentação e valores da barbearia.
- **Serviços e preços:** cartões de serviços com duração estimada e preço demonstrativo.
- **Depoimentos e galeria:** relatos fictícios identificados como demonstração, avatares de personagens bloqueados e fotos ilustrativas de barbearia.
- **Contato e agendamento:** formulário com nome, serviço, data e horário; ao enviar, abre o WhatsApp com uma mensagem preenchida.
- **Navegação:** menu superior e acesso rápido às seções, indicador da seção atual, rolagem suave e layout adaptado para celular, tablet e desktop.
- **Acessibilidade:** rótulos para controles e navegação, foco visível, suporte à preferência por movimento reduzido e estrutura semântica.

As fotos da apresentação e da galeria são imagens ilustrativas do Unsplash e não representam o estabelecimento. Substitua-as por fotos próprias quando disponíveis.

## Tecnologias

- React 19 e TypeScript
- Vite 8
- React Router para navegação client-side
- Lucide React para ícones
- Oxlint para lint
- GitHub Actions e GitHub Pages para publicação automatizada

## Requisitos

- Node.js 22 ou superior
- npm

## Desenvolvimento local

1. Instale as dependências: `npm ci`
2. Inicie o servidor local: `npm run dev`
3. Gere o build de produção: `npm run build`
4. Execute o lint: `npm run lint`
5. Visualize o build localmente: `npm run preview`

## Publicação no GitHub Pages

O workflow em `.github/workflows/deploy-pages.yml` compila e publica o site automaticamente quando há um push para `main` ou quando o workflow é iniciado manualmente. O site usa o endereço gratuito `https://borgesdefariadev.github.io/navalhadeourobarbershop/`; o workflow configura o caminho-base do repositório para que assets e navegação funcionem nessa URL.

Para ativar a publicação no repositório:

1. Abra **Settings → Pages** no GitHub e selecione **GitHub Actions** como origem de publicação, se ainda não estiver configurada.
2. Envie as alterações para a branch `main`.
3. Acompanhe a execução em **Actions**. Quando o deploy terminar, o endereço publicado aparecerá no job `Deploy to GitHub Pages`.

## Publicação no Vercel

O projeto também pode ser publicado no Vercel. Importe o repositório `borgesdefariadev/navalhadeourobarbershop` no painel do Vercel e mantenha as configurações padrão do Vite: comando de build `npm run build` e diretório de saída `dist`. O arquivo `vercel.json` configura o redirecionamento necessário para as rotas da SPA.

A versão publicada está em [https://navalhadeoouro.vercel.app](https://navalhadeoouro.vercel.app). Esta publicação foi feita pelo upload do build estático e não está vinculada ao GitHub; alterações futuras precisam de um novo deploy, a menos que o repositório seja conectado ao projeto no Vercel.

## Hospedagem e domínio

O GitHub Pages oferece hospedagem gratuita para este repositório público. Não é necessário contratar um serviço de DNS nem usar o domínio `navalhadeouro.com.br`; o endereço publicado será `https://borgesdefariadev.github.io/navalhadeourobarbershop/`. Um domínio próprio é opcional e normalmente exige registro pago. Para esta versão gratuita, mantenha removido qualquer domínio personalizado nas configurações de **Settings → Pages**.

## Ajustes necessários antes do lançamento comercial

Os dados abaixo ainda são demonstrativos e devem ser substituídos por informações confirmadas:

- Preços, durações e serviços em `src/components/Sections.tsx`.
- Depoimentos fictícios e avatares de demonstração; substituir por avaliações reais somente com autorização.
- Fotos ilustrativas do Unsplash, a substituir por fotos próprias quando disponíveis.
- Endereço e horários em `src/components/Sections.tsx`.
- Confirme que o número configurado para o WhatsApp (`21 98314-9424`) é o contato comercial antes da divulgação.

## Organização principal

- `src/App.tsx`: shell, rotas, menu superior, navegação rápida e controle da seção ativa.
- `src/components/Sections.tsx`: conteúdo das seções e formulário de agendamento.
- `src/App.css` e `src/index.css`: identidade visual, responsividade e estilos globais.
- `vite.config.ts`: configuração do Vite e caminho-base de publicação.
- `.github/workflows/deploy-pages.yml`: build e deploy contínuos no GitHub Pages.
