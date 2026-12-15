# Design system e limpeza

## Arquitetura

A paleta está em `src/styles/palette.css`. Os tokens semânticos existentes de tema foram preservados. As cores primitivas `tone-*` mantêm os valores anteriores; os componentes reutilizam roles e utilities nomeadas, sem definir `bg-[#...]` em cada tela.

Cores numéricas em gráficos, identidade de provedores e dados de domínio não são automaticamente cores do tema. Valores dinâmicos de gráficos e branding não foram trocados por variáveis que quebrariam SVGs ou dados externos.

Não altere a paleta dentro de um componente. Use os tokens de fundo, texto, borda, ação e foco existentes; para estilos próprios, referencie `var(--ds-...)`. Os seletores de claro/escuro e a ordem da cascata foram mantidos.

## Conteúdo

É uma demonstração local: permissões de interface não equivalem a autorização no servidor. Os imports por alias e as entradas convencionais do framework foram preservados.

## Limpeza confirmada

Nenhum arquivo removido: não foi identificado um arquivo descartável com evidência suficiente. Evitamos tratar rotas, aliases e entradas de framework como código morto.

Entradas de servidor, rotas automáticas, declarações de tipos, migrações, testes e assets públicos referenciados não foram apagados por inferência.

## Verificação

`npm run test:design` verifica ausência de cores arbitrárias em utilities, paleta única para CSS e referências válidas. Builds e suítes do produto continuam necessários. Revisão estática não comprova aparência, contraste ou funcionamento em aparelho físico.
