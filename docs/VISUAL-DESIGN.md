# Direção visual do FlowTask

A revisão substitui a repetição de painéis contornados por uma hierarquia baseada em espaçamento, tipografia e superfícies. O rubi permanece como acento; os fundos neutros diferenciam os temas.

- Métricas aparecem como uma faixa de números, sem quatro cartões concorrentes.
- O quadro e suas colunas perdem as molduras externas. As tarefas preservam uma superfície própria e cantos suaves para indicar que são interativas.
- Informações auxiliares ficam em seções abertas, com divisórias discretas.
- Projetos, equipe, relatórios e configurações seguem a mesma linguagem.
- A entrada da demonstração usa apresentação tipográfica, removendo gráficos decorativos com números sem relação com o workspace.
- Backup e restauração são agrupados em um menu contextual; as ações continuam disponíveis conforme o perfil.

## Referências e componentes

Foram pesquisados [Radix Primitives](https://github.com/radix-ui/primitives) e [shadcn/ui](https://github.com/shadcn-ui/ui). O projeto já usa essas bases. A implementação reutiliza `DropdownMenu` do pacote `radix-ui` e a variante de tabs em linha dos componentes locais, sem acrescentar outra biblioteca de estilos.

O comportamento do menu usa as primitivas Radix para foco, teclado e fechamento. Isso não substitui a verificação da composição final. Não foi copiado um template completo: cores, densidade e hierarquia foram adaptadas ao FlowTask.

As cores novas ficam em `src/styles/palette.css`; composição e tratamento das superfícies ficam em `src/styles/workspace.css`. Inputs, foco visível e overlays mantêm limites que comunicam interação. As regras de tarefas, permissões demonstrativas e persistência não foram alteradas.
