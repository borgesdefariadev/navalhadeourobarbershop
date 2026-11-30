# Navalha de Ouro

Site institucional de uma página (SPA) para a barbearia Navalha de Ouro, feito em português do Brasil. O projeto usa React, TypeScript e Vite e está preparado para publicação gratuita no GitHub Pages.

## O que o site inclui

- **Início (Hero):** apresentação da marca e chamadas para conhecer os serviços ou agendar.
- **Sobre:** seção de apresentação e valores da barbearia.
- **Serviços e preços:** cartões de serviços com duração estimada e preço demonstrativo.
- **Depoimentos e galeria:** área reservada a avaliações autorizadas e ilustrações CSS provisórias.
- **Contato e agendamento:** formulário com nome, serviço, data e horário; ao enviar, abre o WhatsApp com uma mensagem preenchida.
- **Navegação:** menu superior e acesso rápido às seções, indicador da seção atual, rolagem suave e layout adaptado para celular, tablet e desktop.
- **Acessibilidade:** rótulos para controles e navegação, foco visível, suporte à preferência por movimento reduzido e estrutura semântica.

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

## Hospedagem e domínio

O GitHub Pages oferece hospedagem gratuita para este repositório público. Não é necessário contratar um serviço de DNS nem usar o domínio `navalhadeouro.com.br`; o endereço publicado será `https://borgesdefariadev.github.io/navalhadeourobarbershop/`. Um domínio próprio é opcional e normalmente exige registro pago. Para esta versão gratuita, mantenha removido qualquer domínio personalizado nas configurações de **Settings → Pages**.

## Ajustes necessários antes do lançamento comercial

Os dados abaixo ainda são demonstrativos e devem ser substituídos por informações confirmadas:

- Preços, durações e serviços em `src/components/Sections.tsx`.
- Depoimentos (usar avaliações reais apenas com autorização) no mesmo arquivo.
- Arte CSS da galeria, a substituir por fotos próprias quando disponíveis.
- Endereço e horários em `src/components/Sections.tsx`.
- Número do WhatsApp comercial: hoje o botão abre o WhatsApp com texto preenchido, sem direcionar para um número específico.
- Ano de fundação indicado como `20XX` na identidade visual.

## Organização principal

- `src/App.tsx`: shell, rotas, menu superior, navegação rápida e controle da seção ativa.
- `src/components/Sections.tsx`: conteúdo das seções e formulário de agendamento.
- `src/App.css` e `src/index.css`: identidade visual, responsividade e estilos globais.
- `vite.config.ts`: configuração do Vite e caminho-base de publicação.
- `.github/workflows/deploy-pages.yml`: build e deploy contínuos no GitHub Pages.
