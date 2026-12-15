# Roadmap — FlowTask

**Base:** revisão exploratória de 14/12/2026 e leitura do código atual. **Estado:** parcialmente implementado; aceite integral ainda depende de homologação.

[Aplicação na Vercel](https://flowstack-ivory.vercel.app/) · [README](README.md) · [Padrão de documentação](docs/README_GUIDE.md) · [Revisão de origem](https://github.com/CauaRodolpho/Portifolio-Caua-Rodolpho/blob/main/docs/REVIEW-2026-12-14.md)

Explicar o alcance dos indicadores e renovar a demonstração, mantendo honestidade sobre persistência e permissões locais.

## Prioridades e aceite

### T01 · P2 — Indicadores com escopo explícito

- [ ] Implementação e validação pendentes.
- **Como implementar:** Separar resumo do projeto e resumo do usuário em `ProjectInsights`/`ProjectBoard`; nomear filtros e totais na interface.
- **Aceite:** Júnior entende por que vê quatro tarefas enquanto o projeto possui doze; rótulos e contagens correspondem ao recorte.
- **Dependências:** Definir quais indicadores são globais e quais são do usuário.

### T02 · P2 — Datas e saúde do exemplo coerentes

- [ ] Implementação e validação pendentes.
- **Como implementar:** Revisar `src/data/demo-data.ts` para gerar datas relativas determinísticas ao iniciar/restaurar demo; explicar fórmula da saúde.
- **Aceite:** Primeiro acesso não apresenta tudo vencido por envelhecimento da seed; score explica atrasos e bloqueios.
- **Dependências:** Escolher cenário demonstrativo intencional, sem mascarar atrasos reais.

### T03 · P2 — Ambiente e permissões claros

- [ ] Implementação e validação pendentes.
- **Como implementar:** Substituir “PRODUÇÃO” por identificação da demo em `AuthPortal`; explicar localStorage e limites dos perfis.
- **Aceite:** A pessoa sabe que não há equipe sincronizada, login seguro de servidor ou dados multiusuário.
- **Dependências:** Backend real permanece fora do escopo desta rodada.

### T04 · P1 — Regras e transições testadas

- [ ] Implementação e validação pendentes.
- **Como implementar:** Extrair/testar permissões e fluxo a fazer → andamento → revisão → concluído; proteger ações em UI e ferramentas da página com a mesma regra.
- **Aceite:** Júnior não aprova sua própria revisão; Administrador e Tech Lead seguem a matriz documentada; testes não tratam restrição de frontend como segurança de servidor.
- **Dependências:** Definir e registrar a matriz exata de papéis.

### T05 · P2 — Persistência, undo e backup

- [ ] Implementação e validação pendentes.
- **Como implementar:** Conferir reload, troca de perfil, undo, importar/exportar e dados locais corrompidos; manter migração por versão.
- **Aceite:** Operações locais são reversíveis quando previsto; importação inválida não substitui o estado válido.
- **Dependências:** Usar arquivos sintéticos de backup.

### T06 · P2 — Interface em português e móvel

- [ ] Implementação e validação pendentes.
- **Como implementar:** Traduzir Close e nomes acessíveis; testar modais, busca, calendário e Kanban por teclado e toque.
- **Aceite:** Nenhum botão essencial depende só de drag-and-drop; foco retorna ao fechar; interfaces funcionam nos breakpoints previstos.
- **Dependências:** Dispositivo físico para gesto e teclado virtual.

## Como vamos implementar

1. Reproduzir o problema na versão publicada e registrar entrada, resultado atual e resultado esperado.
2. Abrir uma branch curta por grupo de mudanças, por exemplo `fix/ID-descricao`, a partir da main atual. Evitar misturar várias aplicações em uma correção.
3. Alterar a fonte da regra antes de ajustar só o texto visual; incluir teste de regressão quando houver cálculo, permissão, contrato ou persistência.
4. Executar os comandos existentes do projeto e o cenário manual da tarefa; usar dados sintéticos e ambiente separado para operações persistentes.
5. Revisar o diff, publicar preview quando disponível e validar o fluxo. Após integração, aguardar deploy e executar smoke no endereço publicado.
6. Atualizar este roadmap e o README com evidência: commit/PR, comandos/resultados, ambiente e data. Manter pendente o que depende de operação externa ou teste real.

### Critério comum de conclusão

Uma tarefa só fica concluída com comportamento aceito, verificação correspondente e documentação atualizada. Build verde sozinho não comprova integração, entrega de e-mail, segurança ou acessibilidade.

Matriz de interface planejada: 320, 390, 768, 1024 e 1440 pixels; teclado, foco, zoom, temas existentes e movimento reduzido. Testar também teclado virtual/toque em dispositivo físico. Não registrar essa matriz como aprovada antes de executá-la.

## Sequência

- **Etapa 1:** regras e consistência — tarefas P1 e dependências que impedem resultado correto.
- **Etapa 2:** experiência e resiliência — tarefas P2 de fluxo, conteúdo e falhas externas.
- **Etapa 3:** homologação — testes completos, acessibilidade, mobile físico e evidências.

Não há prazo fechado nem tarefas de aplicativo concluídas por esta atualização documental. A estimativa deve ser feita após reproduzir o cenário e conferir dependências.

## Comandos de validação

`pnpm typecheck`, `pnpm lint`, `pnpm format:check` e `pnpm build`. A raiz ainda não tem script `test`; criá-lo para regras e transições.

Os comandos foram conferidos nos manifests. Esta rodada documental não executou novamente builds e suítes de todas as aplicações.

## Execução de 14/12/2026

Escopo dos indicadores identificado; novas datas relativas no início/restauração; atrasos entram no score; demo local explícita; Fechar traduzido; configuração opcional Sites não quebra clone limpo.

4 testes de datas, backups e papéis; typecheck e lint; build Next de produção passou.

Permissões são simulação frontend. Backend real fora do escopo da rodada. Testes físicos de toque, undo/importação pela interface continuam pendentes.

Os itens sem aceite integral permanecem abertos. Evidências em `docs/IMPLEMENTATION-2026-12-14.md`.
