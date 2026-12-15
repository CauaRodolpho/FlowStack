# FlowTask

Dashboard de projetos, tarefas e equipes com Kanban e fluxo de revisão por perfis demonstrativos.

**Estado:** demonstração front-end; persistência no navegador.

[**Aplicação na Vercel**](https://flowstack-ivory.vercel.app/) · [Portfólio](https://portifolio-caua-rodolpho-hazel.vercel.app/)

![Entrada do FlowTask com seleção de perfis demonstrativos](docs/images/flowtask-demo.jpg)

## O projeto

O FlowTask foi criado para representar um cenário próximo ao cotidiano de uma equipe de desenvolvimento. Projetos, tarefas, revisões, notificações e indicadores compartilham a mesma fonte de dados, permitindo acompanhar o trabalho da equipe por diferentes perspectivas.

A aplicação funciona inteiramente no navegador. Nesta versão, os dados são demonstrativos e permanecem salvos no `localStorage`, sem exigir cadastro, API ou banco de dados.

## Demonstração

- **Aplicação:** [Acessar o FlowTask](https://flowstack-ivory.vercel.app/)
- **Repositório:** [FlowStack no GitHub](https://github.com/CauaRodolpho/FlowStack)
- **Portfólio:** [Cauã Rodolpho — Front-End](https://portifolio-caua-rodolpho-hazel.vercel.app/)

Escolha **Júnior**, **Tech Lead** ou **Administrador** e clique em **Explorar** para abrir o workspace. A demonstração dispensa e-mail, senha e cadastro. Cada perfil apresenta ações e responsabilidades diferentes.

## Funcionalidades

- Quadro Kanban com tarefas a fazer, em andamento, em revisão e concluídas.
- Criação e acompanhamento de projetos e tarefas.
- Calendário mensal e linha do tempo das atividades.
- Relatórios de produtividade e capacidade da equipe.
- Indicador de saúde do projeto calculado a partir das tarefas atuais.
- Notificações adaptadas ao perfil do usuário.
- Fluxo de envio, aprovação e solicitação de ajustes.
- Temas claro e escuro.
- Layout responsivo para computador, tablet e celular.
- Exportação e importação de backup em JSON.
- Persistência dos dados no navegador.

## Perfis demonstrativos

| Perfil               | Permissões principais                                                    |
| -------------------- | ------------------------------------------------------------------------ |
| Desenvolvedor Júnior | Atualiza as próprias tarefas e envia entregas para revisão.              |
| Tech Lead            | Cria projetos e tarefas, revisa entregas e acompanha integrantes Júnior. |
| Administrador        | Possui acesso completo à equipe, aos projetos e às configurações.        |

O Desenvolvedor Júnior não conclui uma tarefa diretamente. A entrega é encaminhada para revisão, e o Tech Lead ou o Administrador pode aprová-la ou solicitar ajustes. Essa regra torna a demonstração mais próxima de um fluxo real de trabalho.

## Tecnologias e decisões

| Tecnologia       | Aplicação no projeto                                 |
| ---------------- | ---------------------------------------------------- |
| React            | Construção das telas e dos componentes reutilizáveis |
| TypeScript       | Tipagem dos dados, permissões e regras do domínio    |
| Next.js e Vinext | Estrutura da aplicação e geração do build            |
| Tailwind CSS     | Estilos, temas e responsividade                      |
| Radix UI         | Base acessível para componentes interativos          |
| Zod              | Validação dos dados importados                       |
| GSAP             | Animações e transições da interface                  |
| Lucide React     | Ícones da aplicação                                  |
| LocalStorage     | Persistência local sem necessidade de backend        |

## Arquitetura e decisões

O [guia do design system](docs/DESIGN-SYSTEM.md) descreve as camadas de estilos, os tokens dos temas e as regras de manutenção da interface.

### Permissões por perfil

Para representar diferentes responsabilidades sem adicionar um backend ao escopo, centralizei as permissões no Front-End. A interface exibe somente as ações disponíveis para o perfil selecionado, enquanto as transições de estado também validam quais mudanças podem ser realizadas.

### Fluxo de revisão

As tarefas não passam diretamente de “em andamento” para “concluída” quando executadas pelo perfil Júnior. O estado intermediário de revisão cria uma etapa de validação e diferencia claramente as responsabilidades dos usuários demonstrativos.

### Persistência e importação

O estado da aplicação é mantido no `localStorage`, permitindo testar todo o fluxo sem configurar serviços externos. Antes de substituir os dados atuais, os arquivos JSON importados são validados com Zod para impedir que estruturas incompatíveis sejam aplicadas ao workspace.

### Responsividade

Kanban, relatórios e calendário concentram bastante informação. Para preservar a leitura em telas menores, a navegação, a ordem dos conteúdos, as áreas de rolagem e os tamanhos dos elementos são reorganizados conforme a largura disponível.

## Executar localmente

É necessário ter o Node.js 22 ou superior e o pnpm instalados.

```bash
git clone https://github.com/CauaRodolpho/FlowStack.git
cd FlowStack
pnpm install
pnpm dev
```

Comandos de qualidade disponíveis:

```bash
pnpm typecheck
pnpm lint
pnpm format:check
pnpm test
pnpm test:design
pnpm build
```

## Organização do código

```text
app/                       entrada da aplicação e estilos globais
src/application/           composição principal do FlowTask
src/components/            componentes compartilhados
src/data/                  dados usados na demonstração
src/features/              telas organizadas por funcionalidade
src/hooks/                 hooks de estado, foco e animação
src/lib/                   regras, validações e persistência
src/styles/                tokens, temas e responsividade
src/types/                 tipos do domínio
components/ui/             componentes de interface reutilizados
```

As regras de permissões, mudanças de status, notificações e cálculos ficam separadas dos componentes visuais. Essa organização reduz duplicações e mantém o mesmo comportamento em diferentes telas.

## Validação e limites

Os testes automatizados cobrem datas dos exemplos, cálculo de saúde do projeto, validação de backups, permissões e transições de tarefas, caminhos ortogonais das animações e consistência da paleta do design system. Os comandos `pnpm test` e `pnpm test:design` executam essas verificações.

A entrada nos três perfis foi conferida na interface, assim como a apresentação em celular e tablet. Essas verificações complementam a análise de tipos, o lint e o build; não representam uma auditoria de segurança ou autorização no servidor.

## Escopo atual

O FlowTask é uma demonstração Front-End. A tela inicial seleciona perfis fictícios, as permissões são simuladas no navegador e os dados não são sincronizados entre dispositivos. Essa escolha mantém o foco em interface, regras de interação, organização do código e experiência do usuário.

Em uma aplicação de produção, autenticação, autorização e persistência precisariam ser validadas por um servidor.

## Minha contribuição e aprendizados

O projeto começou pela definição dos perfis e das responsabilidades de cada pessoa dentro da equipe. Em seguida, estruturei o fluxo das tarefas, os estados de revisão e as regras que conectam Kanban, calendário, relatórios e notificações.

Durante o desenvolvimento, validei os fluxos diretamente na interface e adaptei a experiência para diferentes tamanhos de tela. As decisões de arquitetura, funcionalidades, design e comportamento foram tomadas de acordo com o objetivo do projeto e revisadas durante a implementação.

### Inteligência artificial como ferramenta de apoio

Utilizei inteligência artificial como apoio à pesquisa, à implementação, à revisão de código e à investigação de problemas. As alterações foram orientadas pelos objetivos do projeto e verificadas com testes automatizados, análise de tipos e revisão da interface. Esse processo faz parte do aprendizado e não substitui a responsabilidade sobre o código publicado.

## Por dentro do FlowTask

Capturas da aplicação publicada, feitas em dezembro de 2026 com dados demonstrativos. A aparência dos indicadores depende das tarefas salvas no navegador.

### Workspace e Kanban

Visão geral do projeto, indicadores e tarefas organizadas pelas quatro etapas do trabalho.

![Workspace do FlowTask com indicadores e quadro Kanban](docs/images/flowtask-kanban.png)

### Relatórios

Distribuição das tarefas, entregas recentes, foco registrado e pontos de atenção do projeto selecionado.

![Relatórios do FlowTask com distribuição do trabalho e progresso das entregas](docs/images/flowtask-relatorios.png)

### Equipe

Integrantes, responsabilidades e capacidade planejada para apoiar a distribuição do trabalho.

![Tela de equipe do FlowTask com integrantes e capacidade planejada](docs/images/flowtask-equipe.png)

## Autor e uso

**Cauã Rodolpho** · Desenvolvedor Front-End

[GitHub](https://github.com/CauaRodolpho) · [LinkedIn](https://www.linkedin.com/in/cau%C3%A3-rodolpho/) · [Portfólio](https://portifolio-caua-rodolpho-hazel.vercel.app/) · [E-mail](mailto:cauarodolpho@gmail.com)

Consulte os arquivos de licença e os créditos deste repositório antes de reutilizar código, imagens ou dados. A publicação de uma demonstração não concede direitos sobre materiais de terceiros.
