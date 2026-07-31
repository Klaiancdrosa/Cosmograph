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
