<div align="center">

<img src="public/images/logo.svg" alt="PokéTCG Wiki" width="280" />

### `C:\POKETCG\POKEOS_V1.996`

Uma enciclopédia interativa de Pokémon TCG projetada como um computador retrô dos anos 90.

[![Acessar PokéTCG Wiki](https://img.shields.io/badge/ACESSAR_ONLINE-POKEOS_1996-FFCB05?style=for-the-badge&labelColor=13172B)](https://isardrgs.github.io/poketcg-wiki/)
[![Next.js](https://img.shields.io/badge/Next.js-16-090B16?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3B4CCA?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=090B16)](https://tailwindcss.com/)

**[Abrir no navegador: isardrgs.github.io/poketcg-wiki](https://isardrgs.github.io/poketcg-wiki/)**

</div>

---

```text
> BOOTING POKÉ-CRT 96... OK
> LOADING KANTO-NET DATABASE (TCGDEX)... OK
> MOUNTING PIXEL INTERFACE & 8-BIT AUDIO... READY
```

## O Conceito

O **PokéTCG Wiki** transforma a navegação por cartas de Pokémon em uma experiência nostálgica dentro de um monitor CRT clássico. Toda a moldura do hardware, os ícones pixelados e as janelas do sistema foram construídos diretamente em código e SVG, inspirados na paleta dos jogos clássicos de Pokémon.

---

## Capturas de Tela

### `BEM-VINDO.EXE` — Tela Inicial
Atalhos rápidos para os programas do sistema, busca instantânea e visual de desktop retrô dentro da moldura CRT.

![Tela Inicial do PokéOS](docs/screenshots/home.jpg)

### `CARTAS.EXE` — Cartas em Destaque
Seleção curada de cartas icônicas com filtros por raridade (`Populares`, `Clássicas`, `Alt Arts` e `Secretas & VMAX`). Clicar em qualquer carta abre a ficha completa na `POKÉDEX.EXE`.

![Cartas em Destaque](docs/screenshots/cartas.jpg)

### `EDICOES.DIR` — Diretório de Edições
Catálogo completo das expansões lançadas — das mais recentes às clássicas — com filtro instantâneo e navegação fluida sem recarregar a página.

![Diretório de Edições](docs/screenshots/edicoes.jpg)

### `POKEQUIZ.BAT` — PokéQuiz
Modo de perguntas e respostas com barra de progresso em estilo EXP, pontuação em tempo real e efeitos sonoros 8-bit.

![PokéQuiz no PokéOS](docs/screenshots/quiz.jpg)

---

## Programas do Sistema

| Módulo | Descrição |
| :--- | :--- |
| **`BEM-VINDO.EXE`** | Tela inicial com atalhos do sistema e chips de busca rápida (`Pikachu`, `Charizard`, `Umbreon`, `Gengar`, `Mewtwo`, `Lugia`). |
| **`CARTAS.EXE`** | Galeria em destaque dividida em `Populares`, `Clássicas`, `Alt Arts` e `Secretas & VMAX`. |
| **`EDICOES.DIR`** | Todas as coleções em ordem cronológica reversa, com barra fixa de retorno e filtro interno de cartas. |
| **`POKÉDEX.EXE`** | Inspetor de carta em alta resolução com HP, tipo, raridade, edição, ilustrador, habilidades e ataques. |
| **`POKEQUIZ.BAT`** | Quiz com perguntas aleatórias sobre o universo Pokémon, barra de EXP e feedback sonoro 8-bit. |

---

## Recursos do Hardware & PokéOS

- **Gabinete personalizável (`COR PC`):** alterne o monitor entre **DMG-01 (Game Boy)**, **Pokédex (Vermelho)** e **Gengar (Roxo)**.
- **Bilíngue (`PT-BR` / `EN`):** tradução completa da interface e do quiz, além de tradução automática para português de habilidades e ataques que existem apenas em inglês na API.
- **Áudio 8-bit nativo (`SFX`):** efeitos sonoros sintetizados via Web Audio API diretamente no navegador, sem arquivos externos.
- **Performance:** índice de cartas em cache na memória, miniaturas leves nos grids e carregamento progressivo.

---

<div align="center">

Desenvolvido por **[isardrgs](https://github.com/isardrgs)** — Dados fornecidos por **[TCGdex](https://tcgdex.dev/)**

</div>
