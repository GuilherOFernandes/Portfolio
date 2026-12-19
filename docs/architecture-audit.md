# Auditoria arquitetural do portfólio

## Diagnóstico

O projeto usa Angular **21.2.28**, Angular CLI **21.2.34**, TypeScript **5.9.3**, Vitest **4.1.12** e jsdom **28.1.0**. A rota principal é carregada sob demanda, pré-renderizada e hidratada no navegador. O TypeScript e os templates Angular já usam verificação estrita. A aplicação usa SCSS, Reactive Forms no contato e componentes standalone com OnPush. A inspeção das dependências diretas com `npm ls --depth=0` passou.

| Achado                                                                                                                          | Ajuste                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sete testes reunidos em `app.spec.ts` misturavam roteamento, conteúdo e interações das seções.                                  | Testes locais para os onze componentes, um teste de unidade para os utilitários de movimento e cenários adicionais de comportamento.                                                          |
| O rodapé ainda continha HTML e SCSS inline. A mesa tinha HTML inline.                                                           | Templates e estilos em arquivos próprios, com os mesmos nomes base dos componentes.                                                                                                           |
| O componente do processo reunia conteúdo, estado, foco e detalhes da API de animação.                                           | Dados junto à seção, ciclo de avanço no componente e keyframes de recolhimento no utilitário de movimento existente. A expansão e os filtros cancelam animações ao destruir seus componentes. |
| As pastas `features/resume`, `features/home/sections/profile` e `shared/social-links` estavam vazias.                           | As três pastas foram removidas.                                                                                                                                                               |
| As opções de geração de componentes só explicitavam SCSS. O README trazia o comando de E2E do template sem um alvo configurado. | Schematics com arquivos separados e OnPush, runner Vitest explícito e README com os comandos disponíveis.                                                                                     |
| O servidor trazia um exemplo de API comentado.                                                                                  | Remoção do exemplo e padronização da formatação de bootstrap e configuração.                                                                                                                  |

A organização existente por funcionalidade foi mantida. O código não possui serviços de aplicação registrados e a revisão não identificou necessidade de adicionar um serviço, um gerenciador de estado ou outra camada de domínio. As imagens sem uso corrente, como as capas anteriores, foram mantidas no acervo público conforme a exigência de preservar os recursos.

Na verificação do Express, a solicitação para um host local sem autorização recebeu o HTML base do cliente. A rota já existia na build estática. O README explica como autorizar o host com `NG_ALLOWED_HOSTS`, conforme a [documentação do Angular](https://v21.angular.dev/api/ssr/node/AngularNodeAppEngine). A resposta HTTP foi validada com as seções pré-renderizadas e com a hidratação usando a lista de hosts locais.

## Estrutura final

```text
src/
  app/
    app.{ts,html,scss,spec.ts}
    app.config*.ts
    app.routes*.ts
    content/
    features/
      home/
        home.{ts,html,scss,spec.ts}
        sections/
          contact/
          experience/
          hero/
            desk/
          process/
          projects/
          stack/
    layout/
      header/
      footer/
    shared/
      motion/
  styles/
public/
  art/
  brand/
  tech/
```

Cada diretório de componente contém seu TypeScript, template, SCSS e teste. `process-steps.ts` contém dados privados da seção. `layout-motion.ts` e seu teste ficam em `shared/motion/` porque a sequência do processo e a grade de tecnologias compartilham operações de altura. A infraestrutura local de IA continua ignorada pelo Git, conforme a checagem de `AGENTS.md`, `.agents/`, `.codex/` e `.vscode/mcp.json`.

## Validação

| Verificação                                | Resultado                                                                                                                                                                                     |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm test -- --watch=false`                | **23 testes aprovados em 12 arquivos**.                                                                                                                                                       |
| `npm run build`                            | Build de produção concluída com **1 rota pré-renderizada**.                                                                                                                                   |
| HTML estático                              | Cinco seções, descrição para SEO e marcação de hidratação presentes no HTML gerado e na resposta HTTP do host local autorizado.                                                               |
| Angular CLI `generate component --dry-run` | Simulou a criação de `.ts`, `.html`, `.scss` e `.spec.ts` sem sufixo de papel.                                                                                                                |
| Comparação visual                          | **6 PNGs idênticos** entre a referência e a build de produção. Estados da página inicial, processo expandido e galeria em 1440 e 390 px, com movimento reduzido para estabilizar as capturas. |
| Regressão no Chrome                        | Menu, navegação, PDF, etapas, galeria, filtros e formulário funcionaram em desktop e celular. Os efeitos de avanço, reinício e filtro também foram verificados com movimento normal.          |
| Axe                                        | Nenhuma violação detectada nas páginas e nos estados verificados.                                                                                                                             |
| Estrutura                                  | Os 11 componentes visuais têm os quatro arquivos previstos. Nenhuma pasta vazia em `src`, `public` ou `docs`.                                                                                 |

A cobertura foi conferida por comportamento, incluindo redirecionamento, destinos de navegação, foco, reinício, navegação cíclica da galeria, filtro, validação e composição do rascunho. O jsdom não implementa `showModal()`, por isso a chamada nativa é simulada localmente no teste da galeria. A abertura, as setas, o Escape e o retorno de foco foram verificados no Chrome real. O relatório percentual de cobertura não foi gerado, pois o provedor de cobertura do Vitest não está instalado.

## Arquivos da refatoração

- **Configuração e documentação** — `AGENTS.md`, `angular.json`, `README.md` e este relatório.
- **Inicialização** — `src/main.ts`, `src/main.server.ts`, `src/server.ts`, `src/app/app.config.ts`, `src/app/app.config.server.ts` e `src/app/app.routes.server.ts`.
- **Aplicação e página** — `src/app/app.spec.ts` e `src/app/features/home/home.spec.ts`.
- **Layout** — `header.ts` e `header.spec.ts` em `layout/header/`. Os quatro arquivos `footer.*` em `layout/footer/`.
- **Seções** — novos testes `contact.spec.ts`, `experience.spec.ts` e `hero.spec.ts`. Em `hero/desk/`, `desk.ts`, `desk.html` e `desk.spec.ts`. No processo, `process.ts`, `process.html`, `process-steps.ts` e `process.spec.ts`. Na galeria, `projects.ts`, `projects.html` e `projects.spec.ts`. Na grade de tecnologias, `stack.ts` e `stack.spec.ts`.
- **Movimento** — `src/app/shared/motion/layout-motion.ts` e `layout-motion.spec.ts`.

O manifesto e o lockfile de dependências foram preservados.
