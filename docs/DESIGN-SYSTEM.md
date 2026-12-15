# Design system e manutenção

## Estrutura visual

O FlowTask usa agrupamentos seletivos: projetos e tarefas têm cards; indicadores compartilham uma faixa; equipe, gráficos e configurações usam alinhamento, proximidade e divisórias leves. A entrada demonstrativa permanece aberta e destaca apenas o perfil selecionado.

A paleta está em `src/styles/palette.css`. Os papéis dos temas, espaçamentos e raios estão em `src/styles/tokens.css`. A composição atual fica em `workspace.css` e `demo-entry.css`. Consulte [o guia de estilos](../src/styles/README.md) para a responsabilidade de cada camada.

Os nomes numéricos `--ds-tone-*` ainda sustentam regras legadas ativas. A limpeza não os renomeia em massa: novos estilos devem usar papéis semânticos. Valores dinâmicos como percentuais de barras e coordenadas de animação continuam no componente ou no canvas.

## Limpeza realizada

- Removidos 155 ramos de seletores sem markup atual, referentes à landing antiga, formulário de login simulado, alertas e circuitos antigos.
- Removida a animação `demoPulse`, sem consumidores.
- Removidos seis wrappers de UI sem consumidores: `TabsContent`, `DialogClose`, `DialogFooter`, `DialogDescription`, `AlertDialogTrigger` e `AlertDialogMedia`.
- Retiradas as referências aos seletores antigos do hook de animação.
- Centralizados os tokens de superfície dos dois temas e reutilizados os tokens de espaçamento e raio na composição atual.
- Removido `next-themes`: a aplicação já controla seu tema. Os toasts agora recebem esse estado diretamente.

A auditoria de imports não identificou módulos completos nem imagens órfãs. Os oito arquivos de componentes UI têm consumidores. Entradas de framework e a cadeia de execução Sites/Vinext continuam necessárias; não foram tratadas como arquivos descartáveis.

## Verificação e limites

`pnpm test` cobre regras de domínio e caminhos das animações. `pnpm test:design` verifica cores e referências aos tokens. Tipos, lint e build complementam essas verificações.

A aplicação continua sendo uma demonstração local. As permissões de interface não equivalem a autorização no servidor. Uma auditoria estática de estilos não comprova contraste, aparência ou funcionamento em aparelho físico.
