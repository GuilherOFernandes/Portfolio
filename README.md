# Portfólio de Guilherme Oliveira Fernandes

Portfólio de página única em Angular, com pré-renderização da rota principal e hidratação das interações no navegador.

## Desenvolvimento

```bash
npm ci
npm start
npm test -- --watch=false
npm run build
```

O servidor de desenvolvimento usa a porta padrão 4200. A build gera o HTML estático em `dist/Portfolio/browser/index.html`.

Para conferir a resposta pré-renderizada pelo Express, autorize o host local antes de iniciar o servidor de produção. No PowerShell, após a build:

```powershell
$env:NG_ALLOWED_HOSTS = 'localhost,127.0.0.1'
npm run serve:ssr:Portfolio
```

Abra `http://localhost:4000/`. Ao hospedar o servidor Node, configure os domínios da hospedagem na lista de hosts autorizados. O fallback do Angular para um host sem autorização pode devolver somente o HTML base do cliente. Veja a [documentação do Angular sobre hosts autorizados](https://v21.angular.dev/api/ssr/node/AngularNodeAppEngine).

## Organização

- `src/app/features/home/` compõe a página. As seções ficam em `sections/` com os testes ao lado dos componentes.
- `src/app/layout/` contém o cabeçalho e o rodapé.
- `src/app/content/` reúne os dados e textos usados pelas seções.
- `src/app/shared/` contém utilitários com mais de um consumidor.
- `src/styles/` contém estilos globais complementares. As imagens e o currículo ficam em `public/`.

Gere componentes com `npm run ng -- generate component <caminho>`. A configuração do workspace gera quatro arquivos com o mesmo nome base (`.ts`, `.html`, `.scss` e `.spec.ts`) e configura `OnPush`.

O Angular CLI executa os testes com Vitest e jsdom. Os testes da aplicação cobrem as rotas. Os testes dos componentes cobrem renderização e interações locais. Para mudanças de layout ou animação, verifique também o resultado no navegador.
