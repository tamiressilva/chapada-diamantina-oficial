/* ==========================================================================
   Chapada Diamantina Oficial - fonte única de dados
   Usado pela home (cards + filtro), pelas páginas de roteiro e pelo modal
   de passeios de 1 dia. Conteúdo preservado do site original.
   ========================================================================== */
(function (global) {
  "use strict";

  var SITE = {
    name: "Chapada Diamantina Oficial",
    guide: "Wendell Júnior",
    whatsapp: "5577981284257",
    whatsappLabel: "(77) 98128-4257",
    instagram: "https://www.instagram.com/chapada_diamantina_oficial",
    googleReviews: "https://maps.app.goo.gl/7W9Q8TFWCUCZWcNk7?g_st=aw",
    googleWrite: "https://g.page/r/CcXuiFLtSpLqEBM/review",
    url: "https://chapadadiamantinaoficial.com.br",
    ogImage: "assets/img/panoramica-por-do-sol.jpg"
  };

  function wa(text) {
    return "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(text);
  }

  /* ------------------------------------------------------------------
     DÚVIDAS FREQUENTES DO VALE DO PATI (iguais nas duas páginas)
     ------------------------------------------------------------------ */
  var PATI_FAQ = {
    title: "Dúvidas frequentes",
    intro: "Antes de reservar sua aventura, confira algumas informações importantes sobre nossos roteiros e toda a logística da experiência.",
    items: [
      {
        q: "Qual é a diferença entre o roteiro de 3 dias e a travessia de 5 dias?",
        paras: [
          "Temos duas experiências diferentes no Vale do Pati:",
          { strong: "Roteiro de 3 dias - Circuito:", text: " É um roteiro circular, no qual começamos e terminamos em Mucugê, retornando ao mesmo ponto de partida." },
          { strong: "Roteiro de 5 dias - Travessia:", text: " É uma experiência mais completa, na qual atravessamos o Vale do Pati, passando por diferentes regiões e conhecendo mais profundamente suas paisagens. Nessa modalidade, começamos em Mucugê e finalizamos em Andaraí." }
        ]
      },
      {
        q: "Como funciona a hospedagem na travessia de 5 dias?",
        paras: [
          "Durante os cinco dias, teremos três hospedagens diferentes, todas em casas de moradores nativos do Vale do Pati. Nossa programação inclui hospedagem em:"
        ],
        list: ["Igrejinha.", "Dona Raquel.", "Senhor Eduardo."],
        after: "Cada hospedagem proporciona uma experiência diferente, permitindo conhecer de perto a hospitalidade e o modo de vida dos moradores nativos."
      },
      {
        q: "São cinco dias sem sinal de celular?",
        paras: ["Sim! Durante praticamente toda a travessia, ficamos sem sinal de telefonia celular. É uma oportunidade de se desconectar um pouco da rotina e aproveitar intensamente a natureza, as montanhas e a experiência no Vale do Pati."]
      },
      {
        q: "Wendell, mas você tem sinal de celular lá?",
        paras: ["Sim! Eu tenho comunicação durante a atividade por meio dos equipamentos e recursos disponíveis para a nossa operação. Antes de iniciar a travessia, vocês poderão deixar o contato de um familiar. Caso seja necessário, poderemos enviar uma mensagem ou realizar uma ligação para informar como vocês estão. Assim, seus familiares também terão uma referência de contato durante a experiência."]
      },
      {
        q: "Vocês buscam os turistas na pousada?",
        paras: ["Sim! Organizamos toda a logística para buscar vocês diretamente na pousada, no horário combinado, e seguir até o início da trilha."]
      },
      {
        q: "Que horas começa o trekking?",
        paras: ["Geralmente, iniciamos nossa caminhada por volta das 7h da manhã."]
      },
      {
        q: "Tem lanche todos os dias durante a trilha?",
        paras: ["Sim! O pacote inclui alimentação durante os dias de caminhada. Preparamos lanches para vocês aproveitarem durante o percurso. Vocês também podem conferir algumas opções nas fotos que disponibilizamos. Sua preocupação será apenas com os itens pessoais, como roupas, produtos de higiene e medicamentos de uso contínuo, caso utilize."]
      },
      {
        q: "As casas dos moradores nativos têm energia e banheiro?",
        paras: ["Sim! As casas de apoio possuem energia elétrica e banheiro. A hospedagem inclui:"],
        list: ["Café da manhã.", "Jantar.", "Hospedagem nas casas dos moradores nativos.", "Lanche durante as caminhadas."]
      },
      {
        q: "Qual é a melhor época para conhecer o Vale do Pati?",
        paras: [
          "Cada estação do ano proporciona uma experiência diferente. O Vale do Pati é bonito durante todo o ano, mas recomendamos evitar períodos de chuvas muito intensas.",
          { strong: "Março e abril - Época das quaresmeiras:", text: " Um dos períodos mais especiais. As quaresmeiras florescem e deixam as paisagens do vale com tons de roxo, criando cenários incríveis." },
          { strong: "Junho - Frio e forró no Vale:", text: " É uma época mais fria, mas muito agradável para conhecer a região. Dependendo da programação local, também é possível aproveitar um forró e vivenciar a cultura dos moradores." },
          { strong: "Novembro - Início do período chuvoso:", text: " A partir da segunda quinzena de novembro, as chuvas podem começar a aparecer com mais frequência. É importante acompanhar as condições climáticas antes da viagem." },
          "Nossa recomendação: escolha a época considerando o tipo de experiência que deseja viver e sempre respeitando as condições climáticas e de segurança das trilhas."
        ]
      }
    ],
    closing: {
      title: "Mais do que uma travessia, uma experiência de vida!",
      paras: [
        "São cinco dias conhecendo paisagens extraordinárias, dormindo em casas de moradores nativos, atravessando montanhas e vivendo momentos longe da correria da cidade.",
        "Nossa equipe organiza a logística para que você tenha uma experiência segura, confortável e inesquecível no coração da Chapada Diamantina."
      ]
    }
  };

  /* ------------------------------------------------------------------
     ROTEIROS
     ------------------------------------------------------------------ */
  var ROTEIROS = [
    {
      slug: "chapada-completa",
      file: "roteiros/chapada-completa.html",
      name: "Chapada Completa",
      title: "Chapada Completa",
      daysLabel: "8 dias",
      duration: "8 dias",
      days: 8,
      bucket: "8",
      levels: ["moderado"],
      levelText: "Moderado",
      price: 6500,
      priceLabel: "R$ 6.500",
      priceDetail: "por pessoa",
      priceConsult: false,
      bases: "Lençóis · Mucugê · Ibicoara",
      group: "Grupo pequeno",
      cover: "assets/img/pati-vale.webp",
      coverAlt: "Vale do Pati visto de cima, com montanhas e vegetação",
      lead: "Oito dias para viver a Chapada inteira: Lençóis, Vale do Pati, Mucugê e Ibicoara, com hospedagem, transporte, refeições e fotos incluídos.",
      chips: ["Vale do Pati", "Poços cristalinos", "Fumacinha e Buracão"],
      facts: [
        ["Duração", "8 dias"],
        ["Cidades-base", "Lençóis, Mucugê e Ibicoara"],
        ["Ritmo", "Moderado"],
        ["Grupo", "Pequeno"]
      ],
      images: [
        ["assets/img/pati-vale.webp", "Vale do Pati, com montanhas e o rio no fundo do vale", "Vale do Pati"],
        ["assets/img/poco-azul.webp", "Poço Azul com águas cristalinas em tons de azul e verde", "Poço Azul"],
        ["assets/img/poco-encantado-capa.webp", "Poço Encantado com o feixe de luz sobre as águas azuis", "Poço Encantado"],
        ["assets/img/pratinha-lagoa.webp", "Fazenda Pratinha: trapiche de madeira sobre a lagoa de águas cristalinas", "Fazenda Pratinha"],
        ["assets/img/pai-inacio.webp", "Morro do Pai Inácio ao pôr do sol", "Morro do Pai Inácio"],
        ["assets/img/buracao-canion.webp", "Cachoeira do Buracão vista de dentro do cânion, com o poço escuro", "Cachoeira do Buracão"],
        ["assets/img/buracao-por-cima-1.webp", "Cachoeira do Buracão vista por cima, com visitante sentado nas pedras rosadas", "Buracão por cima"],
        ["assets/img/buracao-por-cima-2.webp", "Casal de visitantes na Cachoeira das Orquídeas", "Cachoeira das Orquídeas"],
        ["assets/img/buracao-rapel.webp", "Cliente fazendo rapel ao lado da queda da Cachoeira do Buracão", "Rapel no Buracão"],
        ["assets/img/buracao-familia.webp", "Família de visitantes na Cachoeira do Recanto Verde, no caminho para o Buracão", "Recanto Verde"],
        ["assets/img/buracao-recanto.webp", "Cachoeira das Orquídeas, no caminho para o Buracão", "Cachoeira das Orquídeas"],
        ["assets/img/fumacinha.webp", "Cachoeira da Fumacinha caindo entre os cânions", "Cachoeira da Fumacinha"]
      ],
      daysPlan: [
        ["Dia 1", "Chegada a Lençóis e primeiro passeio", "Recepção na rodoviária ou busca na pousada, com as bagagens deixadas na hospedagem. O primeiro passeio depende do horário de chegada: Opção 1, Gruta da Pratinha, de águas cristalinas, passeio tranquilo e sem trilha. Opção 2, Morro do Pai Inácio, com caminhada de aprox. 15 min, vista panorâmica e pôr do sol.", "assets/img/pratinha-lagoa.webp", "Fazenda Pratinha"],
        ["Dia 2", "Cachoeira do Mosquito e Poço do Diabo", "Dia de banho na Cachoeira do Mosquito, cercada por paredões rochosos, e no Poço do Diabo, de águas escuras. Ao final dos passeios, retorno a Lençóis.", "assets/img/mosquito-capa.webp", "Cachoeira do Mosquito"],
        ["Dia 3", "Poço Azul e Poço Encantado, rumo a Mucugê", "Flutuação nas águas cristalinas do Poço Azul e visita ao Poço Encantado, uma das paisagens subterrâneas mais impressionantes da Chapada. Lá o passeio é contemplativo, sem banho. Depois, seguimos viagem para a região de Mucugê.", "assets/img/poco-azul-flutuacao.webp", "Flutuação no Poço Azul", [["assets/img/poco-encantado-capa.webp", "Poço Encantado"]]],
        ["Dias 4, 5 e 6", "Trekking no Vale do Pati", "Três dias de caminhada, com aprox. 38 km no total, entre paisagens, cachoeiras e mirantes de um dos trekkings mais impressionantes do Brasil. Pernoites nas casas dos moradores nativos, contato com a cultura local e três dias sem sinal de celular. As bagagens que não são necessárias no trekking ficam no veículo, conforme combinado.", "assets/img/pati-vale.webp", "Vale do Pati", [["assets/img/pati-cachoeira.webp", "Cachoeiras do vale"]]],
        ["Dia 7", "Cachoeira do Buracão, em Ibicoara", "Um cenário espetacular: cânion estreito e paredões gigantescos. Trilha de aprox. 3 km, travessia pelo cânion e banho conforme as condições de segurança.", "assets/img/buracao-canion.webp", "Cachoeira do Buracão vista de dentro do cânion"],
        ["Dia 8", "Cachoeira da Fumacinha", "Para fechar a viagem, uma das cachoeiras mais selvagens da Chapada: 18 km no total (9 km de ida e 9 km de volta), nível difícil, por terrenos irregulares e travessias. Desafiadora e recompensadora.", "assets/img/fumacinha-capa.webp", "Cachoeira da Fumacinha"]
      ],
      summary: {
        title: "Resumo da experiência",
        items: [
          ["Dia 1", "Chegada + Pratinha ou Pai Inácio"],
          ["Dia 2", "Mosquito + Poço do Diabo"],
          ["Dia 3", "Poço Azul + Poço Encantado"],
          ["Dias 4 a 6", "Vale do Pati, trekking"],
          ["Dia 7", "Cachoeira do Buracão"],
          ["Dia 8", "Cachoeira da Fumacinha"]
        ],
        note: "Observação importante: o roteiro pode sofrer ajustes conforme as condições climáticas, o horário de chegada, as condições das trilhas e a segurança dos atrativos. A visita à Fumacinha exige atenção especial às condições dos rios e à previsão do tempo.",
        closing: "Chapada Diamantina Oficial, conheça a Chapada com quem vive aqui!"
      },
      includes: [
        "Café da manhã todos os dias",
        "Hospedagem nas cidades-base",
        "Lanche na trilha",
        "Guia nativo durante todo o roteiro",
        "Transporte entre cidades e passeios",
        "Fotos com celular durante a viagem"
      ],
      goodToKnow: [
        ["Sem carro? Sem problema", "A equipe espera por você na rodoviária na chegada e te deixa lá no retorno. Todo o transporte do roteiro está incluso.", "car"],
        ["Divide no cartão", "O pagamento divide no cartão de crédito, é só combinar as condições no WhatsApp.", "card"]
      ],
      bring: ["Tênis ou bota de trilha já amaciados", "Roupa de banho e toalha leve", "Protetor solar e repelente", "Garrafa de água reutilizável", "Mochila pequena pros passeios"],
      notes: [],
      priceNote: "Divide no cartão. Chama o Wendell no WhatsApp pra fechar a sua data e tirar qualquer dúvida sobre o roteiro.",
      waText: "Olá, Wendell! Vi o roteiro Chapada Completa (8 dias) no site e quero saber os valores."
    },

    {
      slug: "vale-do-pati-3-dias",
      file: "roteiros/vale-do-pati-3-dias.html",
      name: "Vale do Pati",
      title: "Vale do Pati - Circuito",
      daysLabel: "Circuito · 3 dias",
      duration: "3 dias",
      days: 3,
      bucket: "2-3",
      levels: ["avancado"],
      levelText: "Avançado",
      levelChip: "Moderado a difícil",
      price: 1800,
      priceLabel: "R$ 1.800",
      priceDetail: "por pessoa",
      priceConsult: false,
      bases: "Vila do Guiné · Vale do Pati",
      group: "Casas de nativos",
      cover: "assets/img/pati-mirante.webp",
      coverAlt: "Mirante do Vale do Pati, com vista para as montanhas",
      lead: "Um dos trekkings mais impressionantes do Brasil, no formato Circuito: entra e volta pela Vila do Guiné, em três dias entre montanhas, rios, cachoeiras e grutas, dormindo nas casas dos moradores nativos e longe do sinal de celular.",
      chips: ["Mirantes do vale", "Gruta do Castelo", "Casas de nativos"],
      facts: [
        ["Duração", "3 dias e 2 noites"],
        ["Caminhada", "Aprox. 38 km"],
        ["Entrada e retorno", "Vila do Guiné"],
        ["Pernoite", "Casas de nativos"],
        ["Dificuldade", "Moderada a difícil"]
      ],
      images: [
        ["assets/img/pati-mirante.webp", "Mirante do Vale do Pati, com vista para as montanhas", "Mirante do Pati"],
        ["assets/img/pati-gruta.webp", "Gruta do Castelo, no Vale do Pati", "Gruta do Castelo"],
        ["assets/img/pati-cachoeira.webp", "Cachoeira no Vale do Pati", "Cachoeiras do vale"],
        ["assets/img/pati-casas-nativos.webp", "Casas de nativos no Vale do Pati, onde os viajantes pernoitam durante o circuito", "Casas de nativos do Pati"],
        ["assets/img/pati-vila.webp", "Vila no interior do Vale do Pati", "Vila do Pati"],
        ["assets/img/pati-rio.webp", "Rio Pati cortando o vale", "Rio Pati"],
        ["assets/img/pati-por-do-sol.webp", "Pôr do sol no Vale do Pati", "Pôr do sol no vale"],
        ["assets/img/cachoeirao-por-cima-1.webp", "Cachoeirão, no Vale do Pati", "Cachoeirão por cima"],
        ["assets/img/cachoeirao-por-cima-2.webp", "Cachoeirão, no Vale do Pati", "Cachoeirão por cima"],
        ["assets/img/cachoeirao-por-cima-3.webp", "Cachoeirão, no Vale do Pati", "Cachoeirão por cima"]
      ],
      daysPlan: [
        ["Dia 1", "Entrada no Vale do Pati", "Começamos pela Vila do Guiné, um dos principais acessos ao vale. Subida da Serra dos Aleixos, travessia pelos Gerais do Rio Preto, contemplação das paisagens e dos grandes paredões e visita aos mirantes do Cachoeirão por cima, com paradas para fotografias. Ao final do dia, chegada à primeira casa de apoio: noite de descanso e contato com a hospitalidade dos moradores nativos.", "assets/img/pati-mirante.webp", "Mirante do Vale do Pati"],
        ["Dia 2", "Morro do Castelo e cachoeiras", "O dia é da Gruta do Castelo, uma passagem natural por dentro da montanha, com mirantes do vale pelo caminho. Também é dia de conhecer as cachoeiras do Rio Pati, conforme as condições. No fim do dia, retorno à casa de apoio para jantar e descansar.", "assets/img/pati-gruta.webp", "Gruta do Castelo, no Vale do Pati", [["assets/img/pati-cachoeira.webp", "Cachoeiras do vale"]]],
        ["Dia 3", "Mirante do Pati e retorno", [
          "Após o café da manhã, organizaremos nossas mochilas e nos despediremos da casa de apoio onde passamos nossas duas noites de hospedagem.",
          "Iniciaremos nossa caminhada de retorno, passando pelo Mirante do Pati, um dos pontos mais especiais da região. Teremos a oportunidade de contemplar uma vista incrível das montanhas, dos vales e dos grandes paredões da Chapada Diamantina.",
          "Depois de aproveitar esse cenário e registrar nossas últimas fotografias, seguiremos diretamente pela trilha de retorno até o ponto de encontro com nosso carro.",
          "Assim, encerraremos nossos três dias de aventura no Vale do Pati, levando conosco lembranças de paisagens extraordinárias, experiências únicas e momentos inesquecíveis na Chapada Diamantina."
        ], "assets/img/mirante-pati-vista.webp", "Mirante do Pati"]
      ],
      summary: {
        title: "Informações do circuito",
        items: [
          ["Duração", "3 dias e 2 noites"],
          ["Caminhada", "Aprox. 38 km"],
          ["Dificuldade", "Moderada a difícil"],
          ["Hospedagem", "Casas de moradores nativos"],
          ["Alimentação", "Nas casas de apoio, conforme o pacote"],
          ["Conexão", "Três dias de desconexão, sem sinal de celular"]
        ],
        note: "",
        closing: ""
      },
      includes: [
        "Transfer: transporte até o início da trilha e retorno ao final do circuito",
        "Guia credenciado e nativo durante todo o percurso",
        "Hospedagem: 2 noites nas casas dos moradores nativos",
        "Jantar nas duas noites no Vale",
        "Lanche na trilha",
        "Café da manhã nas casas de apoio"
      ],
      goodToKnow: [
        ["Dificuldade moderada a difícil", "São aprox. 38 km em três dias, com subidas e descidas todos os dias. Preparo físico ajuda, e o Wendell ajusta o ritmo ao grupo.", "trail"],
        ["Casas de nativos", "Hospedagem simples e acolhedora: cama, comida caseira e a hospitalidade de quem vive no Pati o ano inteiro, com contato direto com a cultura local.", "house"]
      ],
      bring: ["Mochila de ataque", "Roupas leves", "Bota ou tênis apropriado para trilha", "Roupa de banho", "Protetor solar e repelente", "Lanterna", "Garrafa de água", "Medicamentos de uso pessoal"],
      notes: [
        "O percurso, os atrativos visitados e as distâncias podem variar conforme a condição física do grupo, o clima e as condições das trilhas.",
        "Depois de fechar o trekking, você recebe pelo WhatsApp uma ficha completa com todas as orientações, incluindo a lista detalhada do que levar."
      ],
      priceNote: "Divide no cartão. Chama o Wendell no WhatsApp pra fechar a sua data e tirar qualquer dúvida sobre o circuito.",
      faq: PATI_FAQ,
      waText: "Olá, Wendell! Vi o Circuito do Vale do Pati de 3 dias no site e quero esse roteiro!"
    },

    {
      slug: "vale-do-pati-5-dias",
      file: "roteiros/vale-do-pati-5-dias.html",
      name: "Vale do Pati",
      title: "Vale do Pati - Travessia",
      daysLabel: "Travessia · 5 dias",
      duration: "5 dias",
      days: 5,
      bucket: "4-5",
      levels: ["avancado"],
      levelText: "Avançado",
      levelChip: "Difícil",
      price: 2800,
      priceLabel: "R$ 2.800",
      priceDetail: "por pessoa",
      priceConsult: false,
      bases: "Guiné → Andaraí",
      group: "Casas de nativos",
      cover: "assets/img/pati-vale.webp",
      coverAlt: "Vale do Pati visto de cima, com montanhas e vegetação",
      lead: "A Travessia do Pati: do Guiné a Andaraí, atravessando o Vale de uma ponta a outra, sem voltar pelo mesmo caminho, com quatro noites nas casas dos moradores nativos.",
      chips: ["Guiné a Andaraí", "Cachoeirão por cima", "4 noites no vale"],
      facts: [
        ["Duração", "5 dias e 4 noites"],
        ["Caminhada", "64 km"],
        ["Percurso", "Do Guiné a Andaraí"],
        ["Pernoite", "Casas de nativos"],
        ["Dificuldade", "Difícil"]
      ],
      images: [
        ["assets/img/pati-vale.webp", "Vale do Pati visto de cima, com montanhas e vegetação", "Vale do Pati"],
        ["assets/img/pati-mirante.webp", "Mirante do Vale do Pati, com vista para as montanhas", "Mirante do Pati"],
        ["assets/img/pati-cachoeira.webp", "Cachoeira no Vale do Pati", "Cachoeiras do vale"],
        ["assets/img/pati-gruta.webp", "Gruta do Castelo, no Vale do Pati", "Gruta do Castelo"],
        ["assets/img/pati-rio.webp", "Rio Pati cortando o vale", "Rio Pati"],
        ["assets/img/pati-casas-nativos.webp", "Casas de nativos no Vale do Pati, onde os viajantes pernoitam durante a travessia", "Casas de nativos do Pati"],
        ["assets/img/pati-por-do-sol.webp", "Pôr do sol no Vale do Pati", "Pôr do sol no vale"],
        ["assets/img/cachoeirao-por-cima-1.webp", "Cachoeirão, no Vale do Pati", "Cachoeirão por cima"],
        ["assets/img/cachoeirao-por-cima-2.webp", "Cachoeirão, no Vale do Pati", "Cachoeirão por cima"],
        ["assets/img/cachoeirao-por-cima-3.webp", "Cachoeirão, no Vale do Pati", "Cachoeirão por cima"],
        ["assets/img/pati-cafe-da-manha.webp", "Mesa de café da manhã na casa de apoio do Vale do Pati, com cuscuz, banana cozida, batata-doce, bolos e pães", "Café da manhã na casa de apoio"],
        ["assets/img/pati-jantar-refeitorio.webp", "Grupo jantando à noite no refeitório da casa de apoio do Vale do Pati", "Jantar na casa de apoio"],
        ["assets/img/pati-refeitorio-dia.webp", "Grupo à mesa durante o dia no refeitório da casa de apoio do Vale do Pati", "Refeição na casa de apoio"],
        ["assets/img/pati-lanche-trilha.webp", "Lanche montado sobre uma pedra na trilha do Vale do Pati, com fogareiro e panela de café", "Lanche na trilha"],
        ["assets/img/pati-fogao-casa-apoio.webp", "Fogão a lenha com as panelas do jantar e a cozinheira da casa de apoio do Vale do Pati", "Fogão a lenha da casa de apoio"],
        ["assets/img/mirante-pati-grupo.webp", "Grupo de clientes no Mirante do Pati, com arco-íris sobre o vale", "Mirante do Pati"],
        ["assets/img/mirante-pati-cliente.webp", "Cliente de braços abertos sobre uma pedra no Mirante do Pati", "Mirante do Pati"]
      ],
      daysPlan: [
        ["Dia 1", "Entrada pelo Guiné e Mirante do Pati", "Saída do povoado do Guiné, subida pela Serra dos Aleixos e travessia pelos Gerais do Rio Preto. Passagem pelo Mirante da Rampa e descida para o interior do Pati, com possibilidade de cachoeiras do Rio Pati conforme o horário e as condições. Primeira noite em casa de apoio, com jantar e descanso.", "assets/img/mirante-pati-vista.webp", "Vista do Vale do Pati a partir do Mirante do Pati"],
        ["Dia 2", "Cachoeirão por cima", "O dia é do Cachoeirão por cima, um cânion com paredões de aprox. 280 m. Caminhada pelos campos e gerais, mirantes do Cachoeirão e, especialmente no período de chuvas, diversas quedas d'água pelo caminho, com paradas para fotos e lanche. Segunda noite em hospedagem dentro do Vale.", "assets/img/pati-cliente-ponta-da-pedra.webp", "Cliente sentada na ponta de uma pedra alta"],
        ["Dia 3", "Mirante do Castelo e Cachoeiras", [
          "Após o café da manhã, iniciaremos nosso terceiro dia de aventura explorando mais algumas das belezas naturais do Vale do Pati.",
          "Nossa primeira parada será no Mirante do Castelo, onde poderemos contemplar uma vista incrível das montanhas, dos vales e dos grandes paredões da região.",
          "Depois de aproveitar o visual, seguiremos para conhecer algumas cachoeiras do vale, com oportunidades para tomar banho e relaxar em meio à natureza:",
          ["Cachoeira do Calixto", "Cachoeira da Altina", "Cachoeira das Bananeiras"],
          "Será um dia especial para aproveitar as águas naturais, registrar fotografias e viver mais momentos de conexão com a natureza.",
          "Após as visitas, seguiremos para nossa hospedagem, onde poderemos descansar e aproveitar mais uma noite no coração do Vale do Pati."
        ], "assets/img/pati-gruta.webp", "Gruta do Castelo, no Vale do Pati"],
        ["Dia 4", "Pati de Baixo e Poço da Árvore", "Um dia mais tranquilo, na região menos movimentada do vale. Caminhada pelo interior do Pati, visita ao Poço da Árvore, banhos nas piscinas naturais e contato com a comunidade local. Quarta noite no Vale.", "assets/img/pati-rio.webp", "Rio Pati cortando o vale", [["assets/img/pati-cachoeira.webp", "Cachoeiras do vale"]]],
        ["Dia 5", "Ladeira do Império e saída por Andaraí", "A travessia termina pela histórica Ladeira do Império, antigo caminho de tropeiros e moradores, entre caminhos de pedra e as paisagens da Serra do Sincorá. Mirantes com vista para Andaraí e descida até a cidade, onde a travessia se encerra.", "assets/img/pati-por-do-sol.webp", "Paisagem do Vale do Pati"]
      ],
      summary: {
        title: "Informações da travessia",
        items: [
          ["Duração", "5 dias e 4 noites"],
          ["Caminhada", "64 km"],
          ["Dificuldade", "Difícil"],
          ["Preparo", "Exige bom condicionamento físico"],
          ["Atrativos", "Mirante da Rampa · Gerais do Rio Preto · Cachoeirão por cima"],
          ["Atrativos", "Morro do Castelo e sua gruta · Poço da Árvore"],
          ["Atrativos", "Pati de Baixo · Ladeira do Império"]
        ],
        note: "",
        closing: ""
      },
      includes: [],
      cardIncludesTitle: "O que está no roteiro",
      cardIncludes: [
        "4 noites em casas de nativos",
        "Travessia completa do Guiné a Andaraí",
        "Cachoeirão, Castelo e Poço da Árvore",
        "Composição do pacote confirmada na contratação"
      ],
      goodToKnow: [],
      bring: [],
      notes: [
        "A travessia exige bom condicionamento físico, disposição e preparo para caminhadas prolongadas. Depois da reserva, você recebe pelo WhatsApp uma ficha completa com equipamentos e roupas, orientações de segurança, alimentação e hidratação, preparo físico e cuidados com a mochila.",
        "A composição do pacote desta travessia é confirmada na contratação. Chama no WhatsApp que o Wendell passa tudo o que está incluído, conforme a sua data e o seu grupo."
      ],
      priceNote: "Divide no cartão. Chama o Wendell no WhatsApp pra fechar a sua data e tirar qualquer dúvida sobre a travessia.",
      faq: PATI_FAQ,
      waText: "Olá, Wendell! Vi a Travessia do Vale do Pati de 5 dias no site e quero esse roteiro!"
    },

    {
      slug: "chapada-classica-4-dias",
      file: "roteiros/chapada-classica-4-dias.html",
      name: "Chapada Clássica",
      title: "Chapada Diamantina Clássica",
      daysLabel: "4 dias",
      duration: "4 dias",
      days: 4,
      bucket: "4-5",
      levels: ["moderado"],
      levelText: "Moderado",
      levelChip: "Moderado, com um dia difícil",
      price: 3700,
      priceLabel: "R$ 3.700",
      priceDetail: "",
      priceConsult: false,
      bases: "Lençóis · Ibicoara",
      group: "Grupo pequeno",
      cover: "assets/img/fumacinha-capa.webp",
      coverAlt: "Cachoeira da Fumacinha caindo entre os paredões do cânion",
      lead: "Os clássicos da Chapada em quatro dias: começa em Lençóis, passa pelos poços cristalinos e termina entre as grandes cachoeiras de Ibicoara.",
      chips: ["Pratinha + Pai Inácio", "Poço Azul + Encantado", "Fumacinha e Buracão"],
      facts: [
        ["Duração", "4 dias"],
        ["Cidades-base", "Lençóis e Ibicoara"],
        ["Ritmo", "Moderado, com um dia difícil"],
        ["Grupo", "Pequeno"]
      ],
      images: [
        ["assets/img/pratinha-lagoa.webp", "Fazenda Pratinha: trapiche de madeira sobre a lagoa de águas cristalinas", "Fazenda Pratinha"],
        ["assets/img/pai-inacio-capa.webp", "Morro do Pai Inácio visto de baixo, com o céu azul", "Morro do Pai Inácio"],
        ["assets/img/poco-azul-flutuacao.webp", "Flutuação nas águas cristalinas do Poço Azul", "Poço Azul"],
        ["assets/img/poco-encantado-capa.webp", "Poço Encantado com o feixe de luz sobre as águas azuis", "Poço Encantado"],
        ["assets/img/fumacinha-capa.webp", "Cachoeira da Fumacinha caindo entre os paredões do cânion", "Cachoeira da Fumacinha"],
        ["assets/img/buracao-canion.webp", "Cachoeira do Buracão vista de dentro do cânion, com o poço escuro", "Cachoeira do Buracão"],
        ["assets/img/buracao-por-cima-1.webp", "Cachoeira do Buracão vista por cima, com visitante sentado nas pedras rosadas", "Buracão por cima"],
        ["assets/img/buracao-por-cima-2.webp", "Casal de visitantes na Cachoeira das Orquídeas", "Cachoeira das Orquídeas"],
        ["assets/img/buracao-rapel.webp", "Cliente fazendo rapel ao lado da queda da Cachoeira do Buracão", "Rapel no Buracão"],
        ["assets/img/buracao-familia.webp", "Família de visitantes na Cachoeira do Recanto Verde, no caminho para o Buracão", "Recanto Verde"],
        ["assets/img/buracao-recanto.webp", "Cachoeira das Orquídeas, no caminho para o Buracão", "Cachoeira das Orquídeas"]
      ],
      daysPlan: [
        ["Dia 1", "Chegada a Lençóis, Pratinha e Pai Inácio", "Recepção na rodoviária ou no aeroporto de Lençóis, conforme o seu meio de transporte. O primeiro passeio depende do horário de chegada: Gruta da Pratinha, de águas extremamente cristalinas, com banho e contemplação, em passeio tranquilo e sem trilha longa; e Morro do Pai Inácio, com caminhada curta de aprox. 15 min até o topo, vista panorâmica e pôr do sol, se as condições permitirem.", "assets/img/pratinha-lagoa.webp", "Fazenda Pratinha", [["assets/img/pai-inacio-capa.webp", "Morro do Pai Inácio"]]],
        ["Dia 2", "Poço Azul e Poço Encantado, rumo a Ibicoara", "Viagem em direção ao sul da Chapada. No Poço Azul, flutuação em águas cristalinas com os equipamentos apropriados, em um cenário subterrâneo impressionante. No Poço Encantado, um lago subterrâneo com efeito de iluminação natural: a visita é contemplativa, sem banho. Após os passeios, seguimos para Ibicoara, onde ficamos hospedados.", "assets/img/poco-azul-flutuacao.webp", "Flutuação no Poço Azul", [["assets/img/poco-encantado-capa.webp", "Poço Encantado"]]],
        ["Dia 3", "Cachoeira da Fumacinha", "Um dos dias mais desafiadores do roteiro: 18 km no total (9 km de ida e 9 km de volta), nível difícil, por terrenos irregulares, pedras e travessias naturais, até uma das cachoeiras mais selvagens e imponentes da Chapada.", "assets/img/fumacinha-capa.webp", "Cachoeira da Fumacinha"],
        ["Dia 4", "Cachoeira do Buracão e encerramento", "Uma queda monumental entre paredões e cânion: trilha de aprox. 3 km, contato com a vegetação nativa, travessia pelo cânion e possibilidade de banho conforme as condições de segurança. O roteiro se encerra em Ibicoara e, conforme o horário combinado, organizamos o seu deslocamento de Ibicoara até Salvador.", "assets/img/buracao-canion.webp", "Cachoeira do Buracão vista de dentro do cânion"]
      ],
      summary: {
        title: "Resumo do roteiro",
        items: [
          ["Dia 1", "Chegada + Pratinha + Pai Inácio"],
          ["Dia 2", "Poço Azul + Poço Encantado"],
          ["Dia 3", "Fumacinha"],
          ["Dia 4", "Buracão + retorno"]
        ],
        note: "Observação: é um roteiro intenso. O passeio do primeiro dia depende do horário de chegada, e a saída de Ibicoara para Salvador precisa ser planejada considerando o tempo de deslocamento. Em caso de chuva forte, as atividades podem ser alteradas por segurança.",
        closing: ""
      },
      includes: [
        "Café da manhã todos os dias",
        "Hospedagem nas cidades-base",
        "Lanche na trilha",
        "Guia nativo durante todo o roteiro",
        "Transporte entre cidades e passeios",
        "Fotos com celular durante a viagem"
      ],
      goodToKnow: [],
      bring: [],
      notes: [],
      extras: {
        title: "O diferencial de viajar com a gente",
        items: [
          "Recepção na rodoviária ou no aeroporto de Lençóis",
          "Transporte durante os passeios",
          "Acompanhamento de guia credenciado e nativo",
          "Organização da hospedagem conforme o pacote contratado",
          "Experiência em diferentes regiões da Chapada",
          "Atenção à segurança e às condições das trilhas"
        ]
      },
      priceNote: "Divide no cartão. Chama o Wendell no WhatsApp pra fechar a sua data e tirar qualquer dúvida sobre o roteiro.",
      waText: "Olá, Wendell! Vi o roteiro de 4 dias (Clássica) no site e quero saber os valores."
    },

    {
      slug: "rotas-cristais-3-dias",
      file: "roteiros/rotas-cristais-3-dias.html",
      name: "Rotas Cristais",
      title: "Rotas Cristais",
      daysLabel: "3 dias",
      duration: "3 dias",
      days: 3,
      bucket: "2-3",
      levels: ["leve"],
      levelText: "Leve",
      levelChip: "Leve, com um dia exigente",
      price: 2800,
      priceLabel: "R$ 2.800",
      priceDetail: "por pessoa",
      priceConsult: false,
      bases: "Base em Ibicoara",
      group: "Grupo pequeno",
      cover: "assets/img/poco-encantado-capa.webp",
      coverAlt: "Poço Encantado com o feixe de luz sobre as águas azuis",
      lead: "Os poços de água cristalina mais famosos da Chapada combinados com as duas grandes cachoeiras do sul, com hospedagem em Ibicoara durante todo o roteiro.",
      chips: ["Poço Encantado", "Poço Azul", "Fumacinha e Buracão"],
      facts: [
        ["Duração", "3 dias"],
        ["Base", "Ibicoara"],
        ["Ritmo", "Leve, com um dia exigente"],
        ["Grupo", "Pequeno"]
      ],
      images: [
        ["assets/img/poco-encantado-capa.webp", "Poço Encantado com o feixe de luz sobre as águas azuis", "Poço Encantado"],
        ["assets/img/poco-azul-flutuacao.webp", "Flutuação nas águas cristalinas do Poço Azul", "Poço Azul"],
        ["assets/img/fumacinha-capa.webp", "Cachoeira da Fumacinha caindo entre os paredões do cânion", "Cachoeira da Fumacinha"],
        ["assets/img/buracao-canion.webp", "Cachoeira do Buracão vista de dentro do cânion, com o poço escuro", "Cachoeira do Buracão"],
        ["assets/img/buracao-por-cima-1.webp", "Cachoeira do Buracão vista por cima, com visitante sentado nas pedras rosadas", "Buracão por cima"],
        ["assets/img/buracao-por-cima-2.webp", "Casal de visitantes na Cachoeira das Orquídeas", "Cachoeira das Orquídeas"],
        ["assets/img/buracao-rapel.webp", "Cliente fazendo rapel ao lado da queda da Cachoeira do Buracão", "Rapel no Buracão"],
        ["assets/img/buracao-familia.webp", "Família de visitantes na Cachoeira do Recanto Verde, no caminho para o Buracão", "Recanto Verde"],
        ["assets/img/buracao-recanto.webp", "Cachoeira das Orquídeas, no caminho para o Buracão", "Cachoeira das Orquídeas"]
      ],
      daysPlan: [
        ["Dia 1", "Poço Encantado e Poço Azul", "Começamos pelo Poço Encantado: um lago subterrâneo de águas extremamente cristalinas, com contemplação das águas azuladas, visita à caverna e o fenômeno de iluminação natural, quando as condições permitem. Lá não é permitido banho. Depois, o Poço Azul, com flutuação em águas cristalinas usando os equipamentos apropriados, dentro de uma gruta natural. Ao final do dia, seguimos para a hospedagem em Ibicoara.", "assets/img/poco-encantado-capa.webp", "Poço Encantado", [["assets/img/poco-azul-flutuacao.webp", "Poço Azul"]]],
        ["Dia 2", "Cachoeira da Fumacinha", "Dia da Fumacinha, uma das cachoeiras mais selvagens da Chapada: 18 km no total (9 km de ida e 9 km de volta), nível difícil, por pedras, terrenos irregulares e travessias de rios. No fim do dia, retorno à hospedagem em Ibicoara.", "assets/img/fumacinha-capa.webp", "Cachoeira da Fumacinha"],
        ["Dia 3", "Cachoeira do Buracão", "Fechamos com o Buracão: caminhada de aprox. 6 km no percurso total, passando pela Cachoeira das Orquídeas e pelo Recanto Verde, conforme as condições e o percurso. Travessia pelo cânion, contemplação e possibilidade de banho com equipamentos de segurança e o acompanhamento do guia. Retorno a Ibicoara.", "assets/img/buracao-canion.webp", "Cachoeira do Buracão vista de dentro do cânion"]
      ],
      summary: {
        title: "A estrutura da viagem",
        items: [
          ["Hospedagem", "Em Ibicoara durante todo o roteiro"],
          ["Guia", "Credenciado e nativo"],
          ["Transporte", "Conforme o pacote contratado"],
          ["Acompanhamento", "Orientação durante as trilhas"]
        ],
        note: "Segurança: a trilha da Fumacinha exige bom condicionamento físico e atenção especial às condições dos rios. Em períodos de chuva, os passeios podem ser suspensos ou alterados, e a ordem dos atrativos pode ser ajustada conforme o clima e a logística.",
        closing: ""
      },
      includes: [
        "Hospedagem nas cidades-base",
        "Transporte da pousada até os passeios",
        "Café da manhã todos os dias",
        "Lanche na trilha",
        "Guia nativo e fotos da viagem"
      ],
      goodToKnow: [],
      bring: [],
      notes: [],
      priceNote: "O valor varia com a data e o tamanho do grupo. Chama o Wendell que ele passa o valor certinho do seu roteiro e as condições de parcelamento no cartão.",
      waText: "Olá, Wendell! Vi o roteiro Rotas Cristais (3 dias) no site e quero saber os valores."
    },

    {
      slug: "rotas-das-cachoeiras-2-dias",
      file: "roteiros/rotas-das-cachoeiras-2-dias.html",
      name: "Rotas das Cachoeiras",
      title: "Rotas das Cachoeiras",
      daysLabel: "2 dias",
      duration: "2 dias",
      days: 2,
      bucket: "2-3",
      levels: ["moderado"],
      levelText: "Moderado",
      levelChip: "Moderado a difícil",
      price: 1400,
      priceLabel: "R$ 1.400",
      priceDetail: "por pessoa, com tudo incluso",
      priceConsult: false,
      priceAlt: 600,
      priceAltLabel: "R$ 600",
      priceAltDetail: "por pessoa, com o seu carro e a sua hospedagem",
      bases: "Base em Ibicoara",
      group: "1 noite",
      cover: "assets/img/buracao-canion.webp",
      coverAlt: "Cachoeira do Buracão vista de dentro do cânion",
      lead: "Dois dias dedicados às duas cachoeiras mais impressionantes do sul da Chapada, com uma noite de hospedagem em Ibicoara.",
      chips: ["Buracão", "Fumacinha", "Base em Ibicoara"],
      facts: [
        ["Duração", "2 dias e 1 noite"],
        ["Base", "Ibicoara"],
        ["Ritmo", "Moderado a difícil"],
        ["Hospedagem", "1 noite"]
      ],
      images: [
        ["assets/img/buracao-canion.webp", "Cachoeira do Buracão vista de dentro do cânion, com o poço escuro", "Cachoeira do Buracão"],
        ["assets/img/buracao-por-cima-1.webp", "Cachoeira do Buracão vista por cima, com visitante sentado nas pedras rosadas", "Buracão por cima"],
        ["assets/img/buracao-por-cima-2.webp", "Casal de visitantes na Cachoeira das Orquídeas", "Cachoeira das Orquídeas"],
        ["assets/img/buracao-rapel.webp", "Cliente fazendo rapel ao lado da queda da Cachoeira do Buracão", "Rapel no Buracão"],
        ["assets/img/buracao-familia.webp", "Família de visitantes na Cachoeira do Recanto Verde, no caminho para o Buracão", "Recanto Verde"],
        ["assets/img/buracao-cachoeira-2.webp", "Visitante olhando a Cachoeira do Recanto Verde, no caminho para o Buracão", "Recanto Verde"],
        ["assets/img/buracao-recanto.webp", "Cachoeira das Orquídeas, no caminho para o Buracão", "Cachoeira das Orquídeas"],
        ["assets/img/fumacinha-capa.webp", "Cachoeira da Fumacinha caindo entre os paredões do cânion", "Cachoeira da Fumacinha"],
        ["assets/img/fumacinha-canion.webp", "Cânion da Fumacinha, com o rio entre as pedras cobertas de musgo", "Cânion da Fumacinha"]
      ],
      daysPlan: [
        ["Dia 1", "Cachoeira do Buracão", "O Buracão fica no Parque Natural Municipal do Espalhado. No caminho, passamos pela Cachoeira do Recanto Verde, pela Cachoeira das Orquídeas e por mirantes naturais, até o cânion e a grande queda. São aprox. 6 km no percurso total, dificuldade moderada, com travessia aquática pelo cânion usando colete salva-vidas. Após o passeio, retorno a Ibicoara para hospedagem, jantar e descanso.", "assets/img/buracao-canion.webp", "Cachoeira do Buracão vista de dentro do cânion"],
        ["Dia 2", "Cachoeira da Fumacinha", "Saída cedo pela manhã para a Fumacinha, escondida entre paredões rochosos, dentro de um cânion: 18 km no total (9 km de ida e 9 km de volta), nível difícil, por pedras, leito de rio e terrenos irregulares, com paradas para descanso e contemplação. O roteiro se encerra em Ibicoara.", "assets/img/fumacinha-capa.webp", "Cachoeira da Fumacinha"]
      ],
      summary: null,
      includes: [
        "Guia credenciado e nativo",
        "Transporte durante os passeios, conforme a contratação",
        "Uma noite de hospedagem em Ibicoara, conforme o pacote",
        "Lanche durante as trilhas, conforme o pacote",
        "Equipamentos de segurança necessários nos atrativos"
      ],
      goodToKnow: [],
      bring: [],
      notes: [
        "Importante: a Fumacinha é exigente e requer bom condicionamento físico. As condições dos rios são avaliadas antes da saída e, em chuva forte ou risco de cabeça d'água, o passeio pode ser cancelado ou alterado. A visita ao Buracão também depende das condições de acesso e de segurança do parque."
      ],
      priceNote: "Divide no cartão. Chama o Wendell no WhatsApp pra fechar a sua data e tirar qualquer dúvida sobre o roteiro.",
      waText: "Olá, Wendell! Vi o roteiro Rotas das Cachoeiras (2 dias) no site e quero saber os valores."
    },

    {
      slug: "passeios-leves-4-dias",
      file: "roteiros/passeios-leves-4-dias.html",
      name: "Passeios Leves",
      title: "Passeios Leves",
      daysLabel: "4 dias",
      duration: "4 dias",
      days: 4,
      bucket: "4-5",
      levels: ["leve", "moderado", "avancado"],
      levelText: "Leve",
      price: 3800,
      priceLabel: "R$ 3.800",
      priceDetail: "por pessoa",
      priceConsult: false,
      bases: "Lençóis · Mucugê",
      group: "Sem trilhas longas",
      cover: "assets/img/pratinha-lagoa.webp",
      coverAlt: "Fazenda Pratinha: trapiche de madeira sobre a lagoa de águas cristalinas",
      lead: "Quatro dias de passeios tranquilos, sem trilhas longas: feito pra casais, famílias e quem prefere caminhadas leves, com deslocamentos organizados.",
      chips: ["Pratinha + Pai Inácio", "Cachoeira do Mosquito", "Poços e UVVA"],
      facts: [
        ["Duração", "4 dias"],
        ["Ritmo", "Leve"],
        ["Indicado para", "Casais e famílias"],
        ["Trilhas", "Sem trilhas longas"]
      ],
      images: [
        ["assets/img/pratinha-lagoa.webp", "Fazenda Pratinha: trapiche de madeira sobre a lagoa de águas cristalinas", "Fazenda Pratinha"],
        ["assets/img/mosquito-capa.webp", "Cachoeira do Mosquito entre os paredões rochosos", "Cachoeira do Mosquito"],
        ["assets/img/mosquito-2.webp", "Queda da Cachoeira do Mosquito, em Lençóis", "Cachoeira do Mosquito"],
        ["assets/img/poco-azul-flutuacao.webp", "Flutuação nas águas cristalinas do Poço Azul", "Poço Azul"],
        ["assets/img/uvva-interior.webp", "Salão da Vinícola UVVA, em Mucugê, com vista para os vinhedos", "Vinícola UVVA"]
      ],
      daysPlan: [
        ["Dia 1", "Fazenda Pratinha + Morro do Pai Inácio", "", "assets/img/pratinha-lagoa.webp", "Fazenda Pratinha", [["assets/img/pai-inacio-capa.webp", "Morro do Pai Inácio"]]],
        ["Dia 2", "Cachoeira do Mosquito", "", "assets/img/mosquito-capa.webp", "Cachoeira do Mosquito"],
        ["Dia 3", "Poço Azul + Poço Encantado", "", "assets/img/poco-azul-flutuacao.webp", "Poço Azul", [["assets/img/poco-encantado-capa.webp", "Poço Encantado"]]],
        ["Dia 4", "Vinícola UVVA, em Mucugê", "", "assets/img/uvva-interior.webp", "Vinícola UVVA"]
      ],
      summary: null,
      includes: [
        "Café da manhã todos os dias",
        "Hospedagem nas cidades-base",
        "Lanche na trilha",
        "Guia nativo durante todo o roteiro",
        "Transporte entre cidades e passeios",
        "Fotos com celular durante a viagem"
      ],
      goodToKnow: [
        ["Sem carro? Sem problema", "A equipe espera por você na rodoviária na chegada e te deixa lá no retorno. Todo o transporte do roteiro está incluso.", "car"],
        ["Divide no cartão", "O pagamento divide no cartão de crédito, é só combinar as condições no WhatsApp.", "card"]
      ],
      bring: ["Tênis ou bota de trilha já amaciados", "Roupa de banho e toalha leve", "Protetor solar e repelente", "Garrafa de água reutilizável", "Mochila pequena pros passeios"],
      notes: [],
      priceNote: "O valor varia com a data e o tamanho do grupo. Chama o Wendell que ele passa o valor certinho do seu roteiro e as condições de parcelamento no cartão.",
      waText: "Olá, Wendell! Vi o roteiro Passeios Leves (4 dias) no site e quero saber os valores."
    },

    {
      slug: "lencois-vale-do-capao-4-dias",
      file: "roteiros/lencois-vale-do-capao-4-dias.html",
      name: "Lençóis + Vale do Capão",
      title: "Lençóis + Vale do Capão",
      daysLabel: "4 dias",
      duration: "4 dias",
      days: 4,
      bucket: "4-5",
      levels: ["leve", "moderado", "avancado"],
      levelText: "Leve a avançado",
      price: 3800,
      priceLabel: "R$ 3.800",
      priceDetail: "por pessoa",
      priceConsult: false,
      bases: "Base em Lençóis",
      group: "Sem trocar de pousada",
      cover: "assets/img/pai-inacio-capa.webp",
      coverAlt: "Morro do Pai Inácio visto de baixo, com o céu azul",
      lead: "Quatro dias com base em Lençóis, sem trocar de pousada: os clássicos do norte da Chapada e a imponente Cachoeira da Fumaça, pelo Vale do Capão.",
      chips: ["Pratinha + Pai Inácio", "Cachoeira da Fumaça", "Base única em Lençóis"],
      facts: [
        ["Duração", "4 dias"],
        ["Base", "Lençóis, sem trocar de pousada"],
        ["Caminhada", "12 km no dia da Fumaça"],
        ["Ritmo", "Leve a avançado"]
      ],
      images: [
        ["assets/img/pratinha-lagoa.webp", "Fazenda Pratinha: trapiche de madeira sobre a lagoa de águas cristalinas", "Fazenda Pratinha"],
        ["assets/img/pai-inacio-capa.webp", "Morro do Pai Inácio visto de baixo, com o céu azul", "Morro do Pai Inácio"],
        ["assets/img/mosquito-capa.webp", "Cachoeira do Mosquito entre os paredões rochosos", "Cachoeira do Mosquito"],
        ["assets/img/poco-azul-flutuacao.webp", "Flutuação nas águas cristalinas do Poço Azul", "Poço Azul"],
        ["assets/img/poco-encantado-capa.webp", "Poço Encantado com o feixe de luz sobre as águas azuis", "Poço Encantado"],
        ["assets/img/cachoeira-fumaca.webp", "Cachoeira da Fumaça vista de cima, com a queda de água dourada entre a névoa", "Cachoeira da Fumaça"],
        ["assets/img/cachoeira-fumaca-cliente.webp", "Cliente no mirante olhando a Cachoeira da Fumaça, com arco-íris na névoa", "Cachoeira da Fumaça"]
      ],
      daysPlan: [
        ["Dia 1", "Pratinha e Morro do Pai Inácio", "Na Gruta da Pratinha, águas cristalinas de tonalidade azulada para banho e contemplação, com possibilidade de atividades opcionais no atrativo. Depois, o Morro do Pai Inácio: caminhada curta até o topo, vista panorâmica e pôr do sol, se as condições permitirem.", "assets/img/pratinha-lagoa.webp", "Fazenda Pratinha", [["assets/img/pai-inacio-capa.webp", "Morro do Pai Inácio"]]],
        ["Dia 2", "Cachoeira do Mosquito e Poço do Diabo", "A Cachoeira do Mosquito é uma queda cercada por paredões rochosos, com piscinas naturais para banho. Na sequência, o Poço do Diabo, na região do Rio Mucugezinho, procurado para banho e contemplação. Retorno para Lençóis.", "assets/img/mosquito-capa.webp", "Cachoeira do Mosquito"],
        ["Dia 3", "Cachoeira da Fumaça, pelo Vale do Capão", "Saída em direção ao Vale do Capão, onde começa a trilha até o mirante da Cachoeira da Fumaça, uma das maiores do Brasil, com aprox. 340 m de altura. São 12 km no total (6 km de ida e 6 km de volta), dificuldade moderada a difícil, com subida inicial íngreme e caminhada pelos Gerais, até a vista da queda e dos paredões no alto. Retorno para Lençóis.", "assets/img/cachoeira-fumaca.webp", "Cachoeira da Fumaça"],
        ["Dia 4", "Poço Azul e Poço Encantado", "No último dia, o Poço Azul, com flutuação em águas cristalinas, e o Poço Encantado, um lago subterrâneo de transparência impressionante e fenômeno de iluminação natural. Lá a visita é contemplativa, sem banho. Retorno para Lençóis.", "assets/img/poco-azul-flutuacao.webp", "Flutuação no Poço Azul", [["assets/img/poco-encantado-capa.webp", "Poço Encantado"]]]
      ],
      summary: {
        title: "Resumo do roteiro",
        items: [
          ["Dia 1", "Pratinha + Pai Inácio"],
          ["Dia 2", "Mosquito + Poço do Diabo"],
          ["Dia 3", "Cachoeira da Fumaça"],
          ["Dia 4", "Poço Azul + Poço Encantado"]
        ],
        note: "Importante: todos os passeios são organizados conforme as condições climáticas e de acesso. A trilha da Fumaça exige bom condicionamento físico, e o dia dos poços envolve um deslocamento rodoviário mais longo, por isso recomendamos a saída cedo.",
        closing: ""
      },
      includes: [],
      goodToKnow: [],
      bring: [],
      notes: [],
      extras: {
        title: "A estrutura da viagem",
        items: [
          "Transporte durante os passeios, conforme o pacote contratado",
          "Guia credenciado e nativo",
          "Hospedagem em Lençóis como cidade-base, conforme a contratação",
          "Organização e acompanhamento durante os passeios"
        ]
      },
      priceNote: "O valor varia com a data e o tamanho do grupo. Chama o Wendell que ele passa o valor certinho do seu roteiro e as condições de parcelamento no cartão.",
      waText: "Olá, Wendell! Vi o roteiro Lençóis + Vale do Capão (4 dias) no site e quero saber os valores."
    },

    {
      slug: "roteiro-vip-4-dias",
      file: "roteiros/roteiro-vip-4-dias.html",
      name: "Roteiro VIP",
      title: "Roteiro VIP",
      daysLabel: "4 dias",
      duration: "4 dias",
      days: 4,
      bucket: "4-5",
      levels: ["leve", "moderado", "avancado"],
      levelText: "Todos os ritmos",
      price: 3800,
      priceLabel: "R$ 3.800",
      priceDetail: "por pessoa",
      priceConsult: false,
      bases: "Hospedagem em Mucugê",
      group: "Atendimento personalizado",
      cover: "assets/img/projeto-sempre-viva.webp",
      coverAlt: "Projeto Sempre-Viva: poço de águas avermelhadas entre as pedras, com clientes no banho",
      lead: "Quatro dias com hospedagem em Mucugê e atendimento personalizado: os poços cristalinos, enoturismo na Vinícola UVVA, o Buracão e o Projeto Sempre-Viva, no seu ritmo.",
      chips: ["Vinícola UVVA", "Poços cristalinos", "Sempre-Viva"],
      facts: [
        ["Duração", "4 dias"],
        ["Base", "Mucugê"],
        ["Atendimento", "Personalizado"],
        ["Ritmo", "No seu tempo"]
      ],
      images: [
        ["assets/img/projeto-sempre-viva.webp", "Projeto Sempre-Viva: poço de águas avermelhadas entre as pedras, com clientes no banho", "Projeto Sempre-Viva"],
        ["assets/img/mucuge-1.webp", "Praça de Mucugê à noite, com a igreja iluminada", "Mucugê"],
        ["assets/img/poco-azul-flutuacao.webp", "Flutuação nas águas cristalinas do Poço Azul", "Poço Azul"],
        ["assets/img/poco-encantado-capa.webp", "Poço Encantado com o feixe de luz sobre as águas azuis", "Poço Encantado"],
        ["assets/img/uvva-interior.webp", "Salão da Vinícola UVVA, em Mucugê, com vista para os vinhedos", "Vinícola UVVA"],
        ["assets/img/buracao-canion.webp", "Cachoeira do Buracão vista de dentro do cânion, com o poço escuro", "Cachoeira do Buracão"],
        ["assets/img/buracao-por-cima-1.webp", "Cachoeira do Buracão vista por cima, com visitante sentado nas pedras rosadas", "Buracão por cima"],
        ["assets/img/buracao-por-cima-2.webp", "Casal de visitantes na Cachoeira das Orquídeas", "Cachoeira das Orquídeas"],
        ["assets/img/buracao-rapel.webp", "Cliente fazendo rapel ao lado da queda da Cachoeira do Buracão", "Rapel no Buracão"],
        ["assets/img/buracao-familia.webp", "Família de visitantes na Cachoeira do Recanto Verde, no caminho para o Buracão", "Recanto Verde"],
        ["assets/img/buracao-recanto.webp", "Cachoeira das Orquídeas, no caminho para o Buracão", "Cachoeira das Orquídeas"],
      ],
      daysPlan: [
        ["Dia 1", "Mucugê, Poço Azul e Poço Encantado", "O primeiro dia é para conhecer a cidade de Mucugê, nossa base no roteiro, e os dois poços mais famosos da Chapada: o Poço Azul, de águas cristalinas, e o Poço Encantado, uma das maiores belezas naturais da região.", "assets/img/poco-azul-grupo.webp", "Grupo de visitantes no Poço Azul", [["assets/img/mucuge-1.webp", "Mucugê"], ["assets/img/poco-encantado-capa.webp", "Poço Encantado"]]],
        ["Dia 2", "Vinícola UVVA", "Visita à Vinícola UVVA, um empreendimento de alto padrão em meio às paisagens da Chapada. O tour apresenta a produção de vinhos da casa, em uma experiência de enoturismo com possibilidade de degustação.", "assets/img/uvva-interior.webp", "Salão da Vinícola UVVA"],
        ["Dia 3", "Cachoeira do Buracão", "Dia de aventura no Buracão: trilha em meio à natureza, travessia pelo cânion e banho na grande queda, com todo o acompanhamento da equipe.", "assets/img/buracao-canion.webp", "Cachoeira do Buracão vista de dentro do cânion"],
        ["Dia 4", "Projeto Sempre-Viva, em Mucugê", "Para fechar, o Projeto Sempre-Viva, em Mucugê: trilha leve de aprox. 1 km para conhecer a história e a beleza da Sempre-Viva, a planta símbolo da região. Um momento para relaxar e se refrescar nas águas.", "assets/img/projeto-sempre-viva.webp", "Projeto Sempre-Viva"]
      ],
      summary: null,
      includes: [
        "Transporte durante todos os dias do roteiro",
        "Guia de turismo credenciado e acompanhamento durante os passeios",
        "Hospedagem em Mucugê durante o período da viagem",
        "Fotos e vídeos durante as experiências",
        "Água mineral durante os passeios",
        "Cafezinho durante as trilhas",
        "Organização e acompanhamento das visitas aos atrativos",
        "Atendimento personalizado, com roteiro planejado para conforto, segurança e experiência exclusiva"
      ],
      goodToKnow: [],
      bring: [],
      notes: [],
      priceNote: "O valor varia com a data e o tamanho do grupo. Chama o Wendell que ele passa o valor certinho do seu roteiro e as condições de parcelamento no cartão.",
      waText: "Olá, Wendell! Vi o Roteiro VIP (4 dias) no site e quero saber os valores."
    }
  ];

  /* ------------------------------------------------------------------
     PASSEIOS DE 1 DIA
     ------------------------------------------------------------------ */
  var PASSEIOS = [
    {
      slug: "buracao",
      nome: "Cachoeira do Buracão",
      preco: "R$ 240",
      detalhe: "para 1 ou 2 pessoas",
      curto: "Trilha de 3 km, cânion e banho de cachoeira.",
      desc: "O passeio sai de Ibicoara e segue por uma trilha de aproximadamente 3 km até a Cachoeira do Buracão, considerada uma das mais bonitas da Chapada Diamantina. No caminho, você conhece a Cachoeira das Orquídeas, a Cachoeira do Recanto Verde, o Buracão por cima e o Buracão por baixo, dentro do cânion.",
      duracao: "Aproximadamente 5 a 6 horas de passeio",
      incluso: ["Guia de turismo credenciado", "Fotos durante o passeio", "Coletes salva-vidas", "Acompanhamento e orientação durante todo o percurso"],
      levar: [],
      fotos: [
        ["assets/img/buracao-canion.webp", "Cachoeira do Buracão vista de dentro do cânion, com o poço escuro"],
        ["assets/img/buracao-por-cima-1.webp", "Cachoeira do Buracão vista por cima, com visitante sentado nas pedras rosadas"],
        ["assets/img/buracao-por-cima-2.webp", "Casal de visitantes na Cachoeira das Orquídeas"],
        ["assets/img/buracao-rapel.webp", "Cliente fazendo rapel ao lado da queda da Cachoeira do Buracão"],
        ["assets/img/buracao-familia.webp", "Família de visitantes na Cachoeira do Recanto Verde, no caminho para o Buracão"],
        ["assets/img/buracao-cachoeira-2.webp", "Visitante olhando a Cachoeira do Recanto Verde, no caminho para o Buracão"],
        ["assets/img/buracao-recanto.webp", "Cachoeira das Orquídeas, no caminho para o Buracão"]
      ]
    },
    {
      slug: "fumacinha",
      nome: "Cachoeira da Fumacinha",
      preco: "R$ 380",
      detalhe: "para 1 ou 2 pessoas",
      curto: "18 km de trilha, nível difícil, dentro de um cânion.",
      desc: "O passeio sai de Ibicoara às 6h da manhã, com aproximadamente 40 minutos de carro até o estacionamento, onde acontecem a organização dos equipamentos e as orientações. A trilha tem 18 km no total, sendo 9 km de ida e 9 km de volta, passando por paisagens, montanhas, paredões, vegetação nativa e rios. No caminho, há uma parada na Cachoeira do Encontro para contemplação e fotos. A Cachoeira da Fumacinha fica escondida entre cânions e paredões, e o tempo por lá é de contemplação e fotografia. O retorno é pelo mesmo percurso. É um passeio de dificuldade alta, que pede bom condicionamento físico.",
      duracao: "De 8 a 10 horas de passeio, conforme o ritmo do grupo e as condições da trilha",
      incluso: [],
      levar: ["Pelo menos 2 litros de água", "Lanche", "Calçado apropriado para trilha", "Roupa de banho", "Protetor solar", "Repelente", "Mochila pequena", "Sacola para recolher o lixo"],
      fotos: [
        ["assets/img/fumacinha-capa.webp", "Cachoeira da Fumacinha caindo entre os paredões do cânion"],
        ["assets/img/fumacinha-2.webp", "Cachoeira da Fumacinha vista de outro ângulo"],
        ["assets/img/fumacinha-canion.webp", "Cânion da Fumacinha, com o rio entre as pedras cobertas de musgo"]
      ]
    },
    {
      slug: "pocos",
      nome: "Poço Azul + Poço Encantado",
      preco: "R$ 400",
      detalhe: "por pessoa",
      curto: "Flutuação no Poço Azul e contemplação no Poço Encantado.",
      desc: "",
      duracao: "",
      incluso: [],
      levar: [],
      fotos: [
        ["assets/img/poco-azul-flutuacao.webp", "Flutuação nas águas cristalinas do Poço Azul"],
        ["assets/img/poco-azul-deck.webp", "Deck do Poço Azul"],
        ["assets/img/poco-azul-grupo.webp", "Grupo de visitantes no Poço Azul"],
        ["assets/img/poco-encantado-capa.webp", "Poço Encantado com o feixe de luz sobre as águas azuis"],
        ["assets/img/poco-encantado-casal.webp", "Casal visitando o Poço Encantado"]
      ]
    },
    {
      slug: "pratinha",
      nome: "Pratinha + Pai Inácio",
      preco: "R$ 400",
      detalhe: "por pessoa",
      curto: "Águas cristalinas da Pratinha e pôr do sol no Pai Inácio.",
      desc: "",
      duracao: "",
      incluso: [],
      levar: [],
      fotos: [
        ["assets/img/pratinha-lagoa.webp", "Fazenda Pratinha: trapiche de madeira sobre a lagoa de águas cristalinas"],
        ["assets/img/pratinha-nova-1.webp", "Águas cristalinas da Fazenda Pratinha"],
        ["assets/img/pratinha-nova-2.webp", "Rio de águas transparentes na Fazenda Pratinha"],
        ["assets/img/pratinha-nova-3.webp", "Águas cristalinas da Fazenda Pratinha vistas de cima"],
        ["assets/img/pratinha-nova-4.webp", "Banho nas águas da Fazenda Pratinha"],
        ["assets/img/pai-inacio-capa.webp", "Morro do Pai Inácio visto de baixo, com o céu azul"],
        ["assets/img/pai-inacio-vista.webp", "Vista do alto do Morro do Pai Inácio"],
        ["assets/img/pai-inacio-estrada.webp", "Estrada com o Morro do Pai Inácio ao fundo"],
        ["assets/img/pai-inacio-arco-iris.webp", "Arco-íris sobre o Morro do Pai Inácio"],
        ["assets/img/pai-inacio-lajeado.webp", "Lajeado no Morro do Pai Inácio"]
      ]
    },
    {
      slug: "herculano",
      nome: "Cachoeira do Herculano",
      preco: "R$ 450",
      detalhe: "",
      curto: "Cachoeira entre paredões, com vista de dentro da queda.",
      desc: "",
      duracao: "",
      incluso: [],
      levar: [],
      fotos: [
        ["assets/img/herculano-capa.webp", "Cachoeira do Herculano vista de cima, entre os paredões do cânion"],
        ["assets/img/herculano-1.webp", "Cachoeira do Herculano vista de trás da queda, com a silhueta de uma visitante"],
        ["assets/img/herculano-2.webp", "Cachoeira do Herculano vista de trás da queda"]
      ]
    },
    {
      slug: "licuri",
      nome: "Licuri",
      preco: "R$ 200",
      detalhe: "para 1 ou 2 pessoas",
      curto: "Passeio leve pelas paisagens da região do Licuri.",
      desc: "",
      duracao: "",
      incluso: [],
      levar: [],
      fotos: [
        ["assets/img/licuri-capa.webp", "Passeio do Licuri, na Chapada Diamantina"],
        ["assets/img/licuri-2.webp", "Paisagem do passeio do Licuri"]
      ]
    }
  ];

  /* ------------------------------------------------------------------
     CIDADES-BASE
     ------------------------------------------------------------------ */
  var CIDADES = [
    {
      nome: "Lençóis",
      desc: "Uma das principais bases da região norte da Chapada. É a porta de entrada da Fazenda Pratinha e do Morro do Pai Inácio.",
      mapa: "https://www.google.com/maps/search/?api=1&query=Len%C3%A7%C3%B3is,+BA",
      foto: "assets/img/lencois-noite.webp",
      alt: "Rua de Lençóis à noite, com restaurantes e mesas ao ar livre"
    },
    {
      nome: "Mucugê",
      desc: "Cidade histórica e charmosa, na região central. Excelente pra explorar a região e organizar a logística dos roteiros que incluem o Vale do Pati.",
      mapa: "https://www.google.com/maps/search/?api=1&query=Mucug%C3%AA,+BA",
      foto: "assets/img/Pra_a_Colonial_mucuge.webp",
      alt: "Praça de Mucugê, com coreto e casarões coloridos"
    },
    {
      nome: "Ibicoara",
      desc: "Na região sul ficam a Cachoeira do Buracão e a Cachoeira da Fumacinha: passeios de aventura, com trilhas, cânions e paredões.",
      mapa: "https://www.google.com/maps/search/?api=1&query=Ibicoara,+BA",
      foto: "assets/img/ibicoara-cidade.webp",
      alt: "Vista aérea de Ibicoara, cidade entre as montanhas da Chapada"
    }
  ];

  global.CHAPADA = {
    site: SITE,
    roteiros: ROTEIROS,
    passeios: PASSEIOS,
    cidades: CIDADES,
    wa: wa
  };
})(typeof window !== "undefined" ? window : globalThis);
