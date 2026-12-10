export type AppLang = "pt" | "en";

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: string;
}

export const UI_TEXT = {
  pt: {
    nav: {
      home: "Início",
      vault: "Cofre",
      editions: "Edições",
      quiz: "PokéQuiz",
    },
    monitor: {
      shellBtn: "COR PC",
      shellTitle: "Trocar cor do gabinete do PC",
      searchPlaceholder: "Pesquisar carta ou Pokémon...",
      searchBtn: "BUSCAR",
      clearSearchTitle: "Limpar busca e voltar",
      inspected: "Cartas inspecionadas",
      helpTitle: "AJUDA.TXT:",
      helpTip1: "Clique em qualquer carta para abrir a PokéDex",
      helpTip2: "para fechar a carta",
      helpTip3: "na busca para limpar e voltar",
      close: "Fechar",
      useKey: "Use",
      clickKey: "Clique no",
    },
    home: {
      windowTitle: "BEM-VINDO.EXE",
      headline: "Pesquise cartas ou responda um quiz super divertido!",
      subtitle:
        "Navegue pelo banco de dados oficial do PokéTCG direto do seu PC retrô. Clique em qualquer carta para abrir a ficha completa da PokéDex.",
      quickSearch: "BUSCA RÁPIDA:",
      programsTitle: "> PROGRAMAS DO SISTEMA",
      programsCount: "3 aplicativos disponíveis",
      vaultTitle: "Cofre de Cartas",
      vaultDesc:
        "Explore 20 cartas icônicas e raras desde o Base Set até Alt Arts modernas.",
      editionsTitle: "Todas as Edições",
      editionsDesc:
        "Navegue por todas as coleções lançadas e veja cada carta de cada expansão.",
      quizTitle: "PokéQuiz",
      quizDesc:
        "Responda 5 perguntas aleatórias sobre o universo Pokémon e prove seu rank!",
    },
    vault: {
      title: (count: string | number) =>
        `COFRE DE CARTAS ICÔNICAS (${count} DESTAQUES)`,
      subtitlePrefix:
        "Curadoria especial das cartas mais famosas e raras. Para buscar qualquer outra carta do catálogo completo, use a",
      searchBarWord: "barra de busca",
      subtitleMid: "acima ou a aba",
      editionsWord: "Edições",
      filterLabel: "FILTRAR SELEÇÃO POR ERA",
      allVault: "Todas do Cofre",
      wotc: "Clássicas (WOTC)",
      swsh: "Sword & Shield",
      sm: "Sun & Moon",
      inVault: "NO COFRE",
      error: "Erro ao carregar o cofre de cartas valiosas.",
      retry: "TENTAR NOVAMENTE",
    },
    search: {
      emptyPrompt: "Digite o nome de um Pokémon na barra acima!",
      searching: (q: string) => `Pesquisando por "${q}"...`,
      noResultsTitle: (q: string) => `Nenhum resultado para "${q}"`,
      resultsTitle: (n: number, q: string) => `${n} resultados para "${q}"`,
      showingCount: (shown: number, total: number) =>
        `Exibindo ${shown} de ${total} cartas • Clique para abrir na PokéDex`,
      clearBtn: "LIMPAR BUSCA",
      backDefaultBtn: "VOLTAR AO PADRÃO",
      noResultsHint: (q: string) =>
        `Nenhuma carta encontrada com "${q}". Tente outro nome como Charizard, Pikachu ou Eevee.`,
      loadMore: (remaining: number) => `CARREGAR MAIS (${remaining} RESTANTES)`,
      error: "Erro ao conectar com o banco de dados do TCGdex.",
      retry: "TENTAR NOVAMENTE",
    },
    editions: {
      dirTitle: (count: string | number) => `DIRETÓRIO DE EDIÇÕES (${count})`,
      dirSubtitle: "Ordenado das coleções mais recentes para as clássicas.",
      filterPlaceholder: "Filtrar edição...",
      backBtn: "VOLTAR PARA EDIÇÕES",
      filterCardPlaceholder: "Filtrar carta nesta edição...",
      cardsInSet: (n: number) => `${n} cartas na coleção`,
      newBadge: "NOVO",
      noCardsInSet:
        "Nenhuma carta encontrada nesta edição com esse filtro (ou esta edição recém-anunciada ainda não possui imagens liberadas na API).",
      loadMore: (remaining: number) => `CARREGAR MAIS (${remaining} RESTANTES)`,
      errorSets: "Erro ao carregar as edições.",
      errorDetail: "Erro ao carregar cartas desta edição.",
      retry: "TENTAR NOVAMENTE",
      noLogoApi: "SEM LOGO NA API",
    },
    modal: {
      loading: "Lendo dados da PokéDex...",
      translating: "Traduzindo habilidades e ataques para PT-BR...",
      autoTranslated: "Traduzido automaticamente para PT-BR",
      noImage: "SEM IMAGEM",
      type: "TIPO",
      rarity: "RARIDADE",
      edition: "EDIÇÃO",
      illustrator: "ILUSTRADOR",
      abilities: "HABILIDADES",
      attacks: "ATAQUES",
      closeLabel: "Fechar janela",
    },
    quiz: {
      points: "PONTOS",
      end: "FIM",
      completed: "Quiz Concluído!",
      playAgain: "JOGAR NOVAMENTE",
      questionOf: (curr: number, total: number) =>
        `PERGUNTA ${curr} DE ${total}`,
      perfect: (score: number, total: number) =>
        `Perfeito! Você acertou ${score} de ${total}! Um verdadeiro Mestre Pokémon!`,
      good: (score: number, total: number) =>
        `Muito bem! Você acertou ${score} de ${total}!`,
      train: (score: number, total: number) =>
        `Você acertou ${score} de ${total}. Precisa treinar mais no ginásio!`,
      questions: [
        {
          question: "Qual é o Pokémon de número #001 na Pokédex Nacional?",
          options: ["Pikachu", "Charmander", "Bulbasaur", "Squirtle"],
          answer: "Bulbasaur",
        },
        {
          question: "Qual tipo é imune a ataques do tipo Elétrico?",
          options: ["Água", "Terra", "Voador", "Grama"],
          answer: "Terra",
        },
        {
          question: "Qual destes itens evolui o Eevee para Vaporeon?",
          options: [
            "Pedra do Fogo",
            "Pedra da Folha",
            "Pedra da Água",
            "Pedra do Trovão",
          ],
          answer: "Pedra da Água",
        },
        {
          question:
            "Como se chama a região onde os jogos Pokémon Red e Blue se passam?",
          options: ["Johto", "Hoenn", "Sinnoh", "Kanto"],
          answer: "Kanto",
        },
        {
          question:
            "Qual é o nome da equipe vilã que tem Jessie, James e Meowth?",
          options: ["Team Magma", "Team Flare", "Team Rocket", "Team Galactic"],
          answer: "Team Rocket",
        },
        {
          question:
            "Qual Pokémon é conhecido na mitologia como o 'Deus' criador do universo Pokémon?",
          options: ["Mewtwo", "Arceus", "Rayquaza", "Lugia"],
          answer: "Arceus",
        },
        {
          question: "Qual é a tipagem dupla do Pokémon Gyarados?",
          options: [
            "Água e Dragão",
            "Água e Voador",
            "Apenas Água",
            "Dragão e Voador",
          ],
          answer: "Água e Voador",
        },
        {
          question:
            "O que o item clássico 'Exp. Share' (Repartidor de Experiência) faz?",
          options: [
            "Dobra a experiência",
            "Divide experiência entre a equipe",
            "Revive o Pokémon",
            "Aumenta o ataque",
          ],
          answer: "Divide experiência entre a equipe",
        },
        {
          question: "Qual destes NÃO é uma evolução do Eevee?",
          options: ["Espeon", "Umbreon", "Sylveon", "Lumineon"],
          answer: "Lumineon",
        },
        {
          question: "Quantas evoluções o Pokémon Magikarp possui?",
          options: ["Nenhuma", "Uma", "Duas", "Três"],
          answer: "Uma",
        },
        {
          question:
            "Qual destes Pokémon é um dos três cães lendários de Johto?",
          options: ["Suicune", "Arcanine", "Houndoom", "Lucario"],
          answer: "Suicune",
        },
        {
          question:
            "Qual foi o primeiro Pokémon que o Ash capturou no anime (sem contar o Pikachu)?",
          options: ["Pidgeotto", "Caterpie", "Bulbasaur", "Charmander"],
          answer: "Caterpie",
        },
      ] as QuizQuestion[],
    },
  },
  en: {
    nav: {
      home: "Home",
      vault: "Vault",
      editions: "Sets",
      quiz: "PokéQuiz",
    },
    monitor: {
      shellBtn: "PC COLOR",
      shellTitle: "Switch retro monitor shell color",
      searchPlaceholder: "Search card or Pokémon...",
      searchBtn: "SEARCH",
      clearSearchTitle: "Clear search and go back",
      inspected: "Cards inspected",
      helpTitle: "HELP.TXT:",
      helpTip1: "Click any card to open the PokéDex",
      helpTip2: "to close the card",
      helpTip3: "in search to reset and return",
      close: "Close",
      useKey: "Press",
      clickKey: "Click",
    },
    home: {
      windowTitle: "WELCOME.EXE",
      headline: "Search Pokémon cards or play a fun quiz!",
      subtitle:
        "Browse the official PokéTCG database straight from your retro PC. Click any card to open its complete PokéDex entry.",
      quickSearch: "QUICK SEARCH:",
      programsTitle: "> SYSTEM PROGRAMS",
      programsCount: "3 apps available",
      vaultTitle: "Iconic Card Vault",
      vaultDesc:
        "Explore 20 iconic and rare cards from Base Set classics to modern Alt Arts.",
      editionsTitle: "All Card Sets",
      editionsDesc:
        "Browse every expansion released and explore every card in each set.",
      quizTitle: "PokéQuiz",
      quizDesc:
        "Answer 5 random questions about the Pokémon universe and prove your rank!",
    },
    vault: {
      title: (count: string | number) =>
        `ICONIC CARD VAULT (${count} HIGHLIGHTS)`,
      subtitlePrefix:
        "A curated selection of 20 famous and rare cards. To search any other card from the full catalog, use the",
      searchBarWord: "search bar",
      subtitleMid: "above or the",
      editionsWord: "Sets",
      filterLabel: "FILTER VAULT BY ERA",
      allVault: "All in Vault",
      wotc: "Classic (WOTC)",
      swsh: "Sword & Shield",
      sm: "Sun & Moon",
      inVault: "IN VAULT",
      error: "Failed to load the iconic card vault.",
      retry: "TRY AGAIN",
    },
    search: {
      emptyPrompt: "Type a Pokémon name in the search bar above!",
      searching: (q: string) => `Searching for "${q}"...`,
      noResultsTitle: (q: string) => `No results for "${q}"`,
      resultsTitle: (n: number, q: string) => `${n} results for "${q}"`,
      showingCount: (shown: number, total: number) =>
        `Showing ${shown} of ${total} cards • Click any card to inspect`,
      clearBtn: "CLEAR SEARCH",
      backDefaultBtn: "RESET SEARCH",
      noResultsHint: (q: string) =>
        `No cards found for "${q}". Try another name like Charizard, Pikachu, or Eevee.`,
      loadMore: (remaining: number) => `LOAD MORE (${remaining} LEFT)`,
      error: "Failed to connect to the TCGdex database.",
      retry: "TRY AGAIN",
    },
    editions: {
      dirTitle: (count: string | number) => `SETS DIRECTORY (${count})`,
      dirSubtitle: "Sorted from the newest expansions to the classics.",
      filterPlaceholder: "Filter set...",
      backBtn: "BACK TO SETS",
      filterCardPlaceholder: "Filter card in this set...",
      cardsInSet: (n: number) => `${n} cards in set`,
      newBadge: "NEW",
      noCardsInSet:
        "No cards matched your filter in this set (or images for this newly announced set are not yet available in the API).",
      loadMore: (remaining: number) => `LOAD MORE (${remaining} LEFT)`,
      errorSets: "Failed to load sets.",
      errorDetail: "Failed to load cards for this set.",
      retry: "TRY AGAIN",
      noLogoApi: "NO API LOGO YET",
    },
    modal: {
      loading: "Reading PokéDex data...",
      translating: "Translating abilities and attacks...",
      autoTranslated: "Auto-translated to PT-BR",
      noImage: "NO IMAGE",
      type: "TYPE",
      rarity: "RARITY",
      edition: "SET",
      illustrator: "ILLUSTRATOR",
      abilities: "ABILITIES",
      attacks: "ATTACKS",
      closeLabel: "Close window",
    },
    quiz: {
      points: "SCORE",
      end: "END",
      completed: "Quiz Completed!",
      playAgain: "PLAY AGAIN",
      questionOf: (curr: number, total: number) =>
        `QUESTION ${curr} OF ${total}`,
      perfect: (score: number, total: number) =>
        `Perfect! You scored ${score} out of ${total}! A true Pokémon Master!`,
      good: (score: number, total: number) =>
        `Great job! You scored ${score} out of ${total}!`,
      train: (score: number, total: number) =>
        `You scored ${score} out of ${total}. Keep training at the gym!`,
      questions: [
        {
          question: "Which Pokémon is #001 in the National Pokédex?",
          options: ["Pikachu", "Charmander", "Bulbasaur", "Squirtle"],
          answer: "Bulbasaur",
        },
        {
          question: "Which type is immune to Electric-type attacks?",
          options: ["Water", "Ground", "Flying", "Grass"],
          answer: "Ground",
        },
        {
          question: "Which item evolves Eevee into Vaporeon?",
          options: ["Fire Stone", "Leaf Stone", "Water Stone", "Thunder Stone"],
          answer: "Water Stone",
        },
        {
          question:
            "What is the name of the region where Pokémon Red and Blue take place?",
          options: ["Johto", "Hoenn", "Sinnoh", "Kanto"],
          answer: "Kanto",
        },
        {
          question:
            "What is the villainous team featuring Jessie, James, and Meowth?",
          options: ["Team Magma", "Team Flare", "Team Rocket", "Team Galactic"],
          answer: "Team Rocket",
        },
        {
          question:
            "Which Pokémon is known in mythology as the creator of the Pokémon universe?",
          options: ["Mewtwo", "Arceus", "Rayquaza", "Lugia"],
          answer: "Arceus",
        },
        {
          question: "What is Gyarados's dual typing?",
          options: [
            "Water and Dragon",
            "Water and Flying",
            "Water only",
            "Dragon and Flying",
          ],
          answer: "Water and Flying",
        },
        {
          question: "What does the classic 'Exp. Share' item do?",
          options: [
            "Doubles experience",
            "Shares experience across the party",
            "Revives a Pokémon",
            "Boosts attack",
          ],
          answer: "Shares experience across the party",
        },
        {
          question: "Which of these is NOT an evolution of Eevee?",
          options: ["Espeon", "Umbreon", "Sylveon", "Lumineon"],
          answer: "Lumineon",
        },
        {
          question: "How many evolutions does Magikarp have?",
          options: ["None", "One", "Two", "Three"],
          answer: "One",
        },
        {
          question:
            "Which of these Pokémon is one of Johto's three Legendary Beasts?",
          options: ["Suicune", "Arcanine", "Houndoom", "Lucario"],
          answer: "Suicune",
        },
        {
          question:
            "What was the first Pokémon Ash caught in the anime (excluding Pikachu)?",
          options: ["Pidgeotto", "Caterpie", "Bulbasaur", "Charmander"],
          answer: "Caterpie",
        },
      ] as QuizQuestion[],
    },
  },
} as const;
