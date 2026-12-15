# Design system do FlowTask

A composição usa cards apenas para projetos e tarefas, faixas para indicadores e linhas ou divisórias para equipe, gráficos e preferências.

## Camadas

- `palette.css`: valores primitivos de cor. É a única fonte de cores literais no CSS.
- `tokens.css`: papéis semânticos dos dois temas, superfícies do workspace, tipografia, espaçamentos, raios e sombras.
- `base.css`: estrutura original e estilos compartilhados ainda utilizados.
- `responsive.css` e `mobile.css`: comportamentos de navegação, tabelas, calendário e telas pequenas.
- `components.css`: menus, diálogos e componentes compartilhados.
- `workspace.css`: composição atual das telas do produto.
- `demo-entry.css`: seleção dos perfis demonstrativos.
- `auth-corners.css`: circuitos animados e controles dos efeitos de fundo.

A ordem dos imports em `app/globals.css` faz parte da cascata. Os arquivos antigos de layout ainda têm regras ativas; não devem ser removidos inteiros.

## Regras de implementação

1. Use `--workspace-canvas`, `--workspace-surface`, `--workspace-panel`, `--workspace-ink`, `--workspace-muted` e `--workspace-line` para compor as telas.
2. Controles e overlays usam os papéis `--background`, `--popover`, `--foreground`, `--border` e `--ring`.
3. Marca e estados usam `--primary`, `--brand-text`, `--success-text`, `--warning-text` e `--destructive`.
4. Reutilize `--space-*` e `--radius-*` nas novas regras. Medidas específicas de gráficos, ícones e posicionamento continuam locais quando necessário.
5. Evite cards dentro de cards e resets globais que apaguem a hierarquia de todas as telas.
6. Redefina tokens derivados no escopo do tema quando dependerem de outras variáveis; isso evita herdar a mistura de cores do tema errado.
7. Os toasts recebem explicitamente o tema escolhido no aplicativo. Animações respeitam pausa e preferência por movimento reduzido.

Execute `pnpm test:design` para verificar a fonte única de cores e referências de tokens. Essa verificação não substitui revisão visual nos dois temas e em diferentes larguras.
