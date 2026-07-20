# Cosmograph

Landing page para um hub não-oficial de fã de **Honkai: Star Rail** — inspirado em ferramentas como Fribbels Star Rail Optimizer, Score My Relic e Prydwen.gg. HTML, CSS e JavaScript puros, sem frameworks.

Projeto de fã, sem afiliação com a HoYoverse/Cognosphere.

## Estrutura

```
cosmograph/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## O que tem na página

- Cabeçalho com logo e navegação.
- Hero com animação de mapa estelar em `<canvas>`.
- Seção "Recursos" com os módulos planejados (calculadora de relíquias, guias de build, tier list, calendário de eventos).
- Seção "Sobre" explicando o projeto.
- Seção "Contato": formulário (nome, e-mail, mensagem) que mostra uma mensagem de confirmação via JS, sem backend.
- Widget "Estação de embarque": consome a API pública [ViaCEP](https://viacep.com.br) para localizar cidade/UF a partir do CEP digitado.

## Rodar localmente

Não precisa de build. Duas opções:

1. Abra `index.html` direto no navegador.
2. Ou suba um servidor local simples (recomendado, evita bloqueios de CORS em alguns navegadores):

   ```bash
   npx serve .
   # ou
   python3 -m http.server 8080
   ```

## Fluxo Git

O repositório já foi iniciado localmente com duas branches:

- `main` — versão estável, pronta para deploy.
- `develop` — branch de desenvolvimento, onde novas features entram antes de ir para `main`.

Para conectar a um repositório remoto no GitHub e enviar as duas branches:

```bash
git remote add origin <URL-do-seu-repositorio>
git push -u origin main
git push -u origin develop
```

Fluxo sugerido para novas mudanças:

```bash
git checkout develop
git checkout -b feature/nome-da-feature
# ... faça as alterações ...
git add .
git commit -m "descreve a mudança"
git checkout develop
git merge feature/nome-da-feature
# quando develop estiver estável:
git checkout main
git merge develop
git push origin main develop
```

## Deploy gratuito

Qualquer um destes funciona bem para um site estático como este:

- **GitHub Pages**: nas configurações do repositório, ative Pages apontando para a branch `main` (pasta raiz).
- **Netlify**: "Add new site" → "Import from Git" → aponte para o repositório e branch `main`. Não precisa de build command.
- **Vercel**: "New Project" → importe o repositório. Framework preset: "Other" (site estático).
