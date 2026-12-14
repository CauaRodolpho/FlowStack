# FlowTask

Dashboard de projetos, tarefas e equipes com Kanban e fluxo de revisão por perfis demonstrativos.

**Estado:** demonstração front-end; persistência no navegador.

[**Aplicação na Vercel**](https://flowstack-ivory.vercel.app/) · [Roadmap](ROADMAP.md) · [Padrão do README](docs/README_GUIDE.md) · [Portfólio](https://portifolio-caua-rodolpho-hazel.vercel.app/)

![Painel do FlowTask para gestão de projetos e tarefas](https://raw.githubusercontent.com/CauaRodolpho/Portifolio-Caua-Rodolpho/main/public/projects/flowtask-dashboard.webp)

## O projeto

O FlowTask foi criado para representar um cenário próximo ao cotidiano de uma equipe de desenvolvimento. Projetos, tarefas, revisões, notificações e indicadores compartilham a mesma fonte de dados, permitindo acompanhar o trabalho da equipe por diferentes perspectivas.

A aplicação funciona inteiramente no navegador. Nesta versão, os dados são demonstrativos e permanecem salvos no `localStorage`, sem exigir cadastro, API ou banco de dados.

## Demonstração

- **Aplicação:** [Acessar o FlowTask](https://flowstack-ivory.vercel.app/)
- **Repositório:** [FlowStack no GitHub](https://github.com/CauaRodolpho/FlowStack)
- **Portfólio:** [Cauã Rodolpho — Front-End](https://portifolio-caua-rodolpho-hazel.vercel.app/)

Na tela de login, é possível selecionar uma conta demonstrativa e explorar as permissões de cada perfil.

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

Os scripts consultados incluem tipos, lint, formatação e build. Não há script `test` na raiz consultada. Os fluxos manuais descritos no histórico não equivalem a testes automatizados ou autorização segura no servidor. Esta alteração de README não executou novas suítes do aplicativo.

## Escopo atual

O FlowTask é uma demonstração Front-End. O login seleciona perfis fictícios, as permissões são simuladas no navegador e os dados não são sincronizados entre dispositivos. Essa escolha mantém o foco em interface, regras de interação, organização do código e experiência do usuário.

Em uma aplicação de produção, autenticação, autorização e persistência precisariam ser validadas por um servidor.

## Revisão e evolução

A revisão exploratória de 14/12/2026 verificou somente os fluxos descritos no [relatório](https://github.com/CauaRodolpho/Portifolio-Caua-Rodolpho/blob/main/docs/REVIEW-2026-12-14.md). O plano está em [ROADMAP.md](ROADMAP.md). Esta atualização documental não corrige as funcionalidades nem repete uma homologação completa. Mobile físico e integrações reais exigem evidência específica.

## Minha contribuição e aprendizados

O projeto começou pela definição dos perfis e das responsabilidades de cada pessoa dentro da equipe. Em seguida, estruturei o fluxo das tarefas, os estados de revisão e as regras que conectam Kanban, calendário, relatórios e notificações.

Durante o desenvolvimento, validei os fluxos diretamente na interface e adaptei a experiência para diferentes tamanhos de tela. As decisões de arquitetura, funcionalidades, design e comportamento foram tomadas de acordo com o objetivo do projeto e revisadas durante a implementação.

### Inteligência artificial como ferramenta de apoio

Utilizei ferramentas de inteligência artificial de maneira complementar para pesquisar alternativas, revisar trechos de código e apoiar a investigação de problemas. A concepção do projeto, a definição das funcionalidades, as decisões técnicas, a implementação e a validação final foram conduzidas por mim. As sugestões recebidas foram analisadas, testadas e adaptadas antes de serem incorporadas.

## Próximos passos

Explicar o alcance dos indicadores e renovar a demonstração, mantendo honestidade sobre persistência e permissões locais.

A implementação está organizada em [ROADMAP.md](ROADMAP.md), com prioridades, dependências e critérios de aceite. Os itens permanecem pendentes até implementação e validação.

## Capturas complementares

![Relatórios do FlowTask](https://raw.githubusercontent.com/CauaRodolpho/Portifolio-Caua-Rodolpho/main/public/projects/flowtask-relatorios.webp)

## Autor e uso

**Cauã Rodolpho** · Desenvolvedor Front-End

[GitHub](https://github.com/CauaRodolpho) · [LinkedIn](https://www.linkedin.com/in/cau%C3%A3-rodolpho/) · [Portfólio](https://portifolio-caua-rodolpho-hazel.vercel.app/) · [E-mail](mailto:cauarodolpho@gmail.com)

Consulte os arquivos de licença e os créditos deste repositório antes de reutilizar código, imagens ou dados. A publicação de uma demonstração não concede direitos sobre materiais de terceiros.
