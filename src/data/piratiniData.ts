import {
  CulturalTradition,
  ExplorerCategory,
  ExplorerPoint,
  ExplorerRoute,
  GalleryCategory,
  GalleryPlate,
  HistoricLandmark,
  HistoryChapter,
  ItineraryStop,
  OntemHojeComparison,
  PiratiniSecret,
  TimelinePeriod,
} from '../types/portal';

export const HERO_TIMELINE = [
  {
    year: '1789',
    label: 'Assentamento Luso-Açoriano',
  },
  {
    year: '1830',
    label: 'Elevação à Vila e Município',
  },
  {
    year: '1836',
    label: 'Capital da República Rio-Grandense',
  },
  {
    year: '1953',
    label: 'Museu Histórico Farroupilha',
  },
];

export const HISTORY_CHAPTERS: HistoryChapter[] = [
  {
    id: 'origens-acorianas',
    index: '01',
    period: '1789 — Início do Século XIX',
    title: 'Raízes Açorianas na Serra do Sudeste',
    subtitle: 'Os primeiros núcleos de povoamento e a formação da freguesia',
    summary:
      'A história urbana de Piratini remonta a 1789, com a concessão de terras a casais procedentes das Ilhas dos Açores nas coxilhas da Serra do Sudeste.',
    narrative: [
      'A ocupação sistemática do território de Piratini iniciou-se em 1789, quando famílias luso-açorianas receberam sesmarias e datas de terra na região sul da então Capitania de São Pedro do Rio Grande do Sul.',
      'Impulsionada pela pecuária extensiva e pelo comércio regional, a povoação consolidou-se ao redor de sua primeira capela dedicada a Nossa Senhora da Conceição, estruturando um traçado urbano que ainda hoje preserva características coloniais luso-brasileiras.',
    ],
    quote: {
      text: 'Das famílias açorianas veio a base da religiosidade popular, dos costumes comunitários e da arquitetura que moldou o núcleo antigo de Piratini.',
      attribution: 'Síntese histórica do patrimônio luso-brasileiro local',
    },
    keyFact: 'Marco inicial registrado em 1789 com o assentamento de casais açorianos.',
  },
  {
    id: 'vila-emancipacao',
    index: '02',
    period: '1811 — 1830',
    title: 'A Matriz e a Emancipação da Vila',
    subtitle: 'Desenvolvimento institucional e criação do município em 1830',
    summary:
      'Entre o início do século XIX e 1830, Piratini ergueu suas principais edificações civis e religiosas e alcançou autonomia administrativa.',
    narrative: [
      'Entre 1811 e 1814, a antiga capela deu lugar à edificação da Igreja Matriz Nossa Senhora da Conceição, na praça central. Na década seguinte, foram construídos sobrados e casas administrativas que logo ganhariam protagonismo político, como o prédio de 1819 (futuro Ministério da Guerra), o sobrado de 1826 e o Sobrado da Dorada (1830).',
      'Em 15 de dezembro de 1830, por decreto imperial, a freguesia foi elevada à categoria de vila e constituída como município autônomo, desmembrando-se de Rio Grande.',
    ],
    quote: {
      text: 'Elevada a vila em 15 de dezembro de 1830, Piratini já reunia a estrutura urbana e a relevância política que a tornariam centro decisório na década seguinte.',
      attribution: 'Registro da emancipação municipal de Piratini',
    },
    keyFact: 'Decreto de 15 de dezembro de 1830 instituiu a vila e o município de Piratini.',
  },
  {
    id: 'capital-farroupilha',
    index: '03',
    period: '1836 — 1842',
    title: 'Primeira Capital da República Rio-Grandense',
    subtitle: 'O coração político e editorial da Revolução Farroupilha',
    summary:
      'Após a proclamação republicana em setembro de 1836, Piratini abrigou a sede do governo farroupilha, os ministérios e a imprensa revolucionária.',
    narrative: [
      'Durante a Revolução Farroupilha (1835–1845), após a vitória na Batalha do Seival (10 de setembro de 1836) e a proclamação da República Rio-Grandense por Antônio de Sousa Neto, Piratini foi escolhida como a primeira capital do novo Estado.',
      'Entre 1836 e 1842, o sobrado construído em 1826 funcionou como Palácio do Governo, onde despachava o presidente Bento Gonçalves. Na Rua Bento Gonçalves, a Casa de Garibaldi abrigou Giuseppe Garibaldi, Luigi Rossetti e a redação e tipografia do jornal revolucionário O Povo, enquanto na Igreja Matriz celebrou-se o primeiro Te Deum em ação de graças pela República.',
    ],
    quote: {
      text: 'Em Piratini instalaram-se os órgãos executivos, os ministérios e a voz impressa da República Rio-Grandense durante os anos decisivos do decênio farroupilha.',
      attribution: 'Acervo documental do período farroupilha',
    },
    keyFact: 'Sede oficial do governo da República Rio-Grandense entre 1836 e 1842.',
  },
  {
    id: 'patrimonio-simbolo',
    index: '04',
    period: '1941 — Atualidade',
    title: 'Patrimônio Tombado e Capital Símbolo',
    subtitle: 'Salvaguarda pelo IPHAN, IPHAE e memória viva do Rio Grande do Sul',
    summary:
      'Reconhecida em âmbito federal e estadual, Piratini preserva seu conjunto arquitetônico e exerce o título de Capital Símbolo do Rio Grande do Sul.',
    narrative: [
      'A relevância histórica do núcleo urbano piratiniense motivou o reconhecimento patrimonial em nível nacional pelo IPHAN — incluindo o tombamento da Casa de Garibaldi em 1941 — e tombamentos estaduais pelo IPHAE na década de 1980, abrangendo o Sobrado da Dorada, a Casa Fabião, a Antiga Moradia de Egydio Rosa, o Teatro Sete de Abril e a Ponte do Império.',
      'Em 11 de fevereiro de 1953, o Decreto nº 3.858 criou o Museu Histórico Farroupilha no antigo prédio do Ministério da Guerra e do Interior. Hoje, Piratini ostenta o título oficial de Capital Símbolo do Rio Grande do Sul em todo 20 de setembro (Lei Estadual nº 16.290/2025).',
    ],
    quote: {
      text: 'Preservar Piratini é resguardar as pedras, os documentos e os espaços onde se materializou o ideal republicano no extremo sul do Brasil.',
      attribution: 'Missão de salvaguarda do patrimônio histórico local',
    },
    keyFact: 'Museu Histórico Farroupilha criado em 11 de fevereiro de 1953 · Conjunto protegido pelo IPHAN e IPHAE.',
  },
];

export const HISTORIC_LANDMARKS: HistoricLandmark[] = [
  {
    id: 'palacio-republica',
    code: 'MARCO 01',
    name: 'Antigo Palácio da República Rio-Grandense',
    alternateName: 'Palácio do Governo Farroupilha · Museu Histórico Municipal Barbosa Lessa',
    era: 'Construído em 1826 · Sede do Governo (1836–1842)',
    location: 'Av. Gomes Jardim, nº 104 (esq. Rua 24 de Maio) — Centro Histórico, Piratini — RS',
    protection: 'Patrimônio Histórico Integrante do Conjunto IPHAN',
    preservationStatus: 'Preservado e aberto à visitação municipal (Museu Barbosa Lessa)',
    historicalSource: 'IPHAN · Prefeitura Municipal de Piratini · Cadastro MuseusBR',
    explorerPointId: 'exp-palacio-republica',
    coordinates: {
      lat: -31.446143,
      lng: -53.102097,
      source: 'OpenStreetMap Nominatim / Endereço Oficial (Av. Gomes Jardim, 104)',
    },
    shortDescription:
      'Sobrado de 1826 onde funcionou a sede do poder executivo da República Rio-Grandense e onde despachava o general Bento Gonçalves.',
    fullDescription: [
      'Erguido em 1826 por Manuel Jacinto Dias em estilo colonial luso-brasileiro, este sobrado de esquina tornou-se o centro político da Revolução Farroupilha ao sediar o governo da República Rio-Grandense entre setembro de 1836 e julho de 1842.',
      'De seu pavimento superior, Bento Gonçalves conduziu decisões administrativas e estratégicas da república recém-proclamada. Atualmente o prédio abriga o Museu Histórico Municipal Barbosa Lessa, em homenagem ao escritor e folclorista piratiniense.',
    ],
    visitingInfo: 'Visitação externa permanente no Centro Histórico; horários internos conforme agenda municipal.',
    motif: 'palacio',
    aspectRatio: '16:9',
    imageSrc: '/photos/palacio_republica_atual_noturno.jpg',
    imageAlt:
      'Fachada externa iluminada do Antigo Palácio da República Rio-Grandense (1826) em Piratini, RS',
    photoCredit:
      'Fachada atual · Foto: Prefeitura Municipal de Piratini (Acervo Oficial)',
    galleryImages: [
      {
        src: '/photos/palacio_republica_atual_noturno.jpg',
        alt: 'Fachada externa iluminada do Antigo Palácio da República Rio-Grandense em Piratini',
        credit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
        caption: 'Fachada externa completa na esquina da Av. Gomes Jardim com a Rua 24 de Maio.',
      },
      {
        src: '/photos/palacio_republica_antigo.jpg',
        alt: 'Fotografia histórica em preto e branco do Antigo Palácio da República Rio-Grandense',
        credit: 'Acervo Histórico Municipal de Piratini',
        caption: 'Registro fotográfico antigo do sobrado de 1826 na Av. Gomes Jardim.',
      },
      {
        src: '/photos/museu_barbosa_lessa_patio.jpg',
        alt: 'Pátio interno do Museu Histórico Municipal Barbosa Lessa no Antigo Palácio em Piratini',
        credit: 'Erasmo de Havilland / Wikimedia Commons (CC BY-SA 4.0)',
        caption: 'Pátio interno do atual Museu Histórico Municipal Barbosa Lessa.',
      },
      {
        src: '/photos/palacio_republica_detalhe_janelas.jpg',
        alt: 'Detalhe de janelas em arco abatido com bandeiras trabalhadas do Antigo Palácio da República',
        credit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
        caption: 'Detalhe das janelas em guilhotina com bandeiras trabalhadas e beiral colonial.',
      },
    ],
    architecture:
      'Sobrado oitocentista de arquitetura colonial luso-brasileira datado de 1826, implantado sobre embasamento de pedra, com dois pavimentos, cunhais demarcados, vãos alinhados em ritmo simétrico e aberturas em arco abatido.',
    culturalImportance:
      'Simboliza a única experiência republicana implantada no território brasileiro antes da Proclamação da República de 1889, abrigando posteriormente a memória de Luiz Carlos Barbosa Lessa.',
    documentedCuriosities: [
      'O sobrado foi construído em 1826 por Manuel Jacinto Dias, uma década antes da proclamação da República Rio-Grandense.',
      'Na década de 1950, o nome do Palácio Piratini em Porto Alegre foi escolhido por sugestão do Instituto Histórico e Geográfico do RS em homenagem a Piratini.',
    ],
    relatedLandmarkIds: ['museu-farroupilha', 'igreja-matriz', 'prefeitura-piratini', 'conjunto-iphan'],
  },
  {
    id: 'museu-farroupilha',
    code: 'MARCO 02',
    name: 'Museu Histórico Farroupilha',
    alternateName: 'Solar dos Meirelles · Antigo Ministério da Guerra e do Interior',
    era: 'Prédio de ~1819 · Museu instituído em 1953',
    location: 'Rua Coronel Manoel Pedroso, nº 77 — Centro, Piratini — RS',
    protection: 'Instituição estadual vinculada à Sedac-RS · Conjunto IPHAN',
    preservationStatus: 'Preservado e aberto à visitação pública gratuita (Sedac-RS)',
    historicalSource: 'Sedac-RS · Decreto nº 3.858/1953 · Cadastro MuseusBR',
    explorerPointId: 'exp-museu-farroupilha',
    coordinates: {
      lat: -31.448808,
      lng: -53.105692,
      source: 'OpenStreetMap Nominatim (Rua Coronel Manoel Pedroso, 77)',
    },
    shortDescription:
      'Sobrado de 1819 que pertenceu ao capitão Manuel Gonçalves Meirelles, abrigou ministérios farrapos e guarda importante acervo estadual da Revolução Farroupilha.',
    fullDescription: [
      'Construído por volta de 1819 para o capitão Manuel Gonçalves Meirelles (tio de Bento Gonçalves), o prédio sediou a primeira escola pública de Piratini (1837) e serviu durante o período republicano como sede do Ministério da Guerra e do Interior e Quartel-General.',
      'Em 11 de fevereiro de 1953, pelo Decreto nº 3.858 (Governo Ernesto Dornelles), foi criado o Museu Histórico Farroupilha, vinculado à Secretaria de Estado da Cultura do Rio Grande do Sul (Sedac-RS).',
      'Seu acervo reúne objetos pessoais de Bento Gonçalves e de sua esposa Caetana Francisca Garcia, mobiliário do século XIX, armas brancas, fardamentos, condecorações, moedas históricas, documentos e pinturas.',
    ],
    visitingInfo:
      'Terça a sexta-feira: 9h às 11h30 e 13h30 às 17h · Sábados, domingos e feriados: 14h30 às 17h · Entrada gratuita.',
    motif: 'museu',
    aspectRatio: '4:3',
    imageSrc: '/photos/acervo_condecoracoes_bento.jpg',
    imageAlt:
      'Condecorações históricas associadas a Bento Gonçalves no acervo museológico farroupilha em Piratini',
    photoCredit:
      'Acervo museológico em Piratini · Prefeitura Municipal / Museu Histórico (fachada externa em catalogação)',
    galleryImages: [
      {
        src: '/photos/acervo_condecoracoes_bento.jpg',
        alt: 'Condecorações históricas associadas a Bento Gonçalves preservadas no acervo',
        credit: 'Acervo Histórico Municipal de Piratini / Coleção Museológica',
        caption: 'Peças históricas e condecorações com identificação de Bento Gonçalves.',
      },
      {
        src: '/photos/acervo_tigela_republica_1835.jpg',
        alt: 'Tigela comemorativa com inscrição República Rio-Grandense 20 de Setembro de 1835',
        credit: 'Acervo Histórico Municipal de Piratini / Coleção Museológica',
        caption: 'Peça de porcelana comemorativa da República Rio-Grandense (20 de Setembro de 1835).',
      },
      {
        src: '/photos/acervo_sinete_farroupilha.jpg',
        alt: 'Sinete metálico pertencente ao acervo histórico em Piratini',
        credit: 'Acervo Histórico Municipal de Piratini / Coleção Museológica',
        caption: 'Sinete oficial metálico preservado em acervo museológico local.',
      },
    ],
    architecture:
      'Sobrado civil oitocentista de 1819 com dois pavimentos em alvenaria tradicional e fachadas alinhadas à via pública, preservando a implantação urbana típica do núcleo histórico de Piratini.',
    culturalImportance:
      'Principal guardião estadual da memória material farroupilha, integrando o sistema museológico da Sedac-RS e recebendo pesquisadores e visitantes gratuitamente.',
    documentedCuriosities: [
      'Preserva objetos íntimos e livros de oração pertencentes a Caetana Francisca Garcia, esposa de Bento Gonçalves.',
      'A fachada externa do sobrado aguarda registro fotográfico contemporâneo verificado; as imagens exibidas retratam peças autênticas do acervo farroupilha em Piratini.',
    ],
    relatedLandmarkIds: ['palacio-republica', 'casa-garibaldi', 'conjunto-iphan'],
  },
  {
    id: 'casa-garibaldi',
    code: 'MARCO 03',
    name: 'Casa de Garibaldi',
    alternateName: 'Redação e Tipografia do Jornal O Povo',
    era: 'Século XIX · Tombada pelo IPHAN em 1941',
    location: 'Rua Bento Gonçalves, nº 182 — Centro Histórico, Piratini — RS',
    protection: 'Tombamento Federal IPHAN (Livro do Tombo Histórico, inscr. nº 179)',
    preservationStatus: 'Preservada com tombamento federal desde 1941',
    historicalSource: 'IPHAN (Inscr. nº 179) · Acervo Histórico Municipal de Piratini',
    explorerPointId: 'exp-casa-garibaldi',
    coordinates: {
      lat: -31.448712,
      lng: -53.105035,
      source: 'SICG-IPHAN / Registro de Sítio Histórico',
    },
    shortDescription:
      'Residência térrea colonial onde viveram Giuseppe Garibaldi e Luigi Rossetti e onde foi impresso o jornal revolucionário O Povo.',
    fullDescription: [
      'Singela edificação térrea de arquitetura colonial luso-brasileira situada na Rua Bento Gonçalves, no coração do centro histórico.',
      'Durante a permanência do governo farroupilha em Piratini, serviu de morada a Giuseppe Garibaldi e ao jornalista italiano Luigi Rossetti, abrigando também a redação e as oficinas tipográficas do jornal O Povo, inaugurado em 1º de setembro de 1838.',
      'Foi tombada individualmente pelo IPHAN em 1941, sob inscrição nº 179 no Livro do Tombo Histórico, passando por projetos de restauro para preservação cultural.',
    ],
    visitingInfo: 'Fachada histórica visível na Rua Bento Gonçalves; abertura interna vinculada à programação cultural.',
    motif: 'garibaldi',
    aspectRatio: '4:3',
    imageSrc: '/photos/casa_garibaldi_antiga.jpg',
    imageAlt:
      'Fotografia histórica em preto e branco da Casa de Garibaldi na Rua Bento Gonçalves em Piratini, RS',
    photoCredit:
      'Registro histórico de arquivo · Acervo Histórico Municipal de Piratini',
    galleryImages: [
      {
        src: '/photos/casa_garibaldi_antiga.jpg',
        alt: 'Fotografia histórica da Casa de Garibaldi na Rua Bento Gonçalves',
        credit: 'Acervo Histórico Municipal de Piratini',
        caption: 'Fotografia histórica da residência térrea colonial e sua calçada de pedra.',
      },
      {
        src: '/photos/jornal_o_povo_piratini.jpg',
        alt: 'Cópia da primeira edição do jornal O Povo, impresso em Piratini em 1838',
        credit: 'Registro Histórico · Jornal O Povo (1838) · Domínio Público',
        caption: 'Primeira edição do jornal O Povo, impresso na Casa de Garibaldi em 1º de setembro de 1838.',
      },
    ],
    architecture:
      'Casa térrea colonial luso-brasileira de proporções modestas, embasamento elevado em pedra, porta central e janelas em arco abatido com telhado de capa e canal voltados para a Rua Bento Gonçalves.',
    culturalImportance:
      'Representa a conexão internacional da Revolução Farroupilha e o nascimento da imprensa oficial da República Rio-Grandense por meio do periódico O Povo.',
    documentedCuriosities: [
      'O jornal O Povo começou a circular em 1º de setembro de 1838 sob redação de Luigi Rossetti.',
      'A tipografia utilizada para imprimir o jornal foi adquirida em Montevidéu pelo ministro Domingos José de Almeida.',
    ],
    relatedLandmarkIds: ['palacio-republica', 'museu-farroupilha', 'conjunto-iphan'],
  },
  {
    id: 'igreja-matriz',
    code: 'MARCO 04',
    name: 'Igreja Matriz Nossa Senhora da Conceição',
    alternateName: 'Templo Matriz da Praça da República',
    era: 'Raízes em 1811–1814 · Palco do primeiro Te Deum (1836)',
    location: 'Praça da República Rio-Grandense — Centro, Piratini — RS',
    protection: 'Núcleo Histórico e Urbanístico Tombado pelo IPHAN',
    preservationStatus: 'Preservada e em pleno uso religioso e comunitário',
    historicalSource: 'IPHAN · Prefeitura Municipal de Piratini · Wikimedia Commons',
    explorerPointId: 'exp-igreja-matriz',
    coordinates: {
      lat: -31.449035,
      lng: -53.103734,
      source: 'OpenStreetMap Nominatim (Praça da República Rio-Grandense)',
    },
    shortDescription:
      'Localizada na praça principal da cidade, foi o templo onde se celebrou o primeiro Te Deum em ação de graças pela República Rio-Grandense.',
    fullDescription: [
      'Situada na Praça da República Rio-Grandense (historicamente conhecida como Praça das Alegrias ou Praça da Matriz), a Igreja Matriz Nossa Senhora da Conceição remonta às primeiras capelas erguidas no início do século XIX, sendo erguida entre 1811 e 1814.',
      'Ligada desde a origem à devoção e à formação comunitária luso-açoriana, a igreja foi palco do solene Te Deum celebrado em ação de graças pela proclamação da República Rio-Grandense em 1836.',
      'Permanece como referência espiritual, arquitetônica e comunitária, especialmente durante a tradicional Festa do Divino Espírito Santo.',
    ],
    visitingInfo: 'Localizada na Praça da República Rio-Grandense, ponto central do roteiro histórico a pé.',
    motif: 'matriz',
    aspectRatio: '3:4',
    imageSrc: '/photos/igreja_matriz_piratini.jpg',
    imageAlt:
      'Fachada da Igreja Matriz Nossa Senhora da Conceição em Piratini, RS',
    photoCredit:
      'Foto: Douglas Dutra / Wikimedia Commons (CC BY-SA 3.0)',
    galleryImages: [
      {
        src: '/photos/igreja_matriz_piratini.jpg',
        alt: 'Fachada atual da Igreja Matriz Nossa Senhora da Conceição em Piratini',
        credit: 'Douglas Dutra / Wikimedia Commons (CC BY-SA 3.0)',
        caption: 'Fachada contemporânea voltada à Praça da República Rio-Grandense.',
      },
      {
        src: '/photos/igreja_matriz_antiga.jpg',
        alt: 'Fotografia histórica em preto e branco da fachada da Igreja Matriz de Piratini',
        credit: 'Acervo Histórico Municipal de Piratini',
        caption: 'Registro histórico em preto e branco da fachada com torres sineiras e escadaria.',
      },
      {
        src: '/photos/igreja_matriz_torres_atual.jpg',
        alt: 'Detalhe das torres sineiras, nicho e óculo da Igreja Matriz de Piratini',
        credit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
        caption: 'Torres sineiras simétricas, nicho central com imagem e óculo circular.',
      },
      {
        src: '/photos/igreja_matriz_altar_historico.jpg',
        alt: 'Fotografia histórica do altar-mor interno da Igreja Matriz de Piratini',
        credit: 'Acervo Histórico Municipal de Piratini',
        caption: 'Interior histórico do altar-mor e abóbada da Igreja Matriz.',
      },
      {
        src: '/photos/igreja_matriz_restauracao_antiga.jpg',
        alt: 'Grupo de moradores nos degraus da Praça da República com andaimes na Igreja Matriz ao fundo à esquerda',
        credit: 'Acervo Histórico Municipal de Piratini',
        caption: 'Moradores reunidos na Praça da República tendo ao fundo, à esquerda, a Igreja Matriz com andaimes históricos.',
      },
      {
        src: '/photos/igreja_matriz_noturna_paisagem.jpg',
        alt: 'Vista noturna da Igreja Matriz iluminada sobre o casario de Piratini',
        credit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
        caption: 'Templo iluminado destacando-se na paisagem urbana noturna.',
      },
      {
        src: '/photos/igreja_matriz_lateral_atual.jpg',
        alt: 'Perspectiva lateral contemporânea da Igreja Matriz Nossa Senhora da Conceição',
        credit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
        caption: 'Perspectiva lateral da volumetria da nave e torre sineira na Praça da República.',
      },
    ],
    architecture:
      'Templo matriz implantado em posição dominante na praça central, articulando escadaria frontal, portal em arco pleno, óculo circular, frontão recortado com nicho e duas torres sineiras coroadas por balaustrada e pináculos.',
    culturalImportance:
      'Une a história política da República Rio-Grandense — com o primeiro Te Deum republicano — à continuidade da fé açoriana na Festa do Divino Espírito Santo.',
    documentedCuriosities: [
      'Sua localização marca a evolução do antigo núcleo devocional desde a primeira capela substituída a partir de 1811.',
      'A praça fronteiriça era historicamente chamada de Praça das Alegrias ou Praça da Matriz.',
    ],
    relatedLandmarkIds: ['palacio-republica', 'prefeitura-piratini', 'conjunto-iphan'],
  },
  {
    id: 'sobrado-dorada',
    code: 'MARCO 05',
    name: 'Sobrado da Dorada',
    alternateName: 'Antiga Residência de D. Florinda Moreira e do Dr. Afonso Gassier',
    era: 'Construído em 1830 · Tombado pelo IPHAE em 1986',
    location: 'Rua General Neto, nº 238 — Piratini — RS',
    protection: 'Tombamento Estadual IPHAE (Portaria nº 35/86 · Proc. 52.055-19.00-SEC/84)',
    preservationStatus: 'Preservado com fachada de azulejaria histórica tombada pelo Estado',
    historicalSource: 'IPHAE-RS (Portaria nº 35/86) · Turismo RS · Prefeitura Municipal de Piratini',
    explorerPointId: 'exp-sobrado-dorada',
    coordinates: {
      lat: -31.4525,
      lng: -53.105,
      source: 'IPHAE-RS / Registro Geográfico Tombado (31°27′09″S, 53°06′18″O)',
    },
    shortDescription:
      'Exemplar raro de 1830 com corpo central sobradado revestido em pilastras e frisos de azulejos portugueses.',
    fullDescription: [
      'Construído em 1830 na Rua General Neto, nº 238, o Sobrado da Dorada pertenceu a Dona Florinda Moreira — conhecida popularmente como "a Dorada", neta de Vicente Lucas de Oliveira — e a seu esposo, o médico francês Dr. Afonso Gassier (nascido na França em 1808).',
      'Nos fundos do terreno funcionou historicamente a fábrica de pólvora e foguetes dos irmãos Gotuzzo. Pela raridade de sua composição e revestimento cerâmico, o imóvel foi tombado pelo patrimônio estadual (IPHAE) pela Portaria nº 35/86.',
    ],
    visitingInfo: 'Apreciação externa permanente da fachada preservada na Rua General Neto, nº 238.',
    motif: 'palacio',
    aspectRatio: '4:3',
    imageSrc: '/photos/sobrado_dorada_atual.jpg',
    imageAlt:
      'Fachada atual do Sobrado da Dorada (1830) na Rua General Neto nº 238 em Piratini, RS',
    photoCredit:
      'Fachada atual · Foto: Prefeitura Municipal de Piratini (Acervo Oficial)',
    galleryImages: [
      {
        src: '/photos/sobrado_dorada_atual.jpg',
        alt: 'Fachada atual do Sobrado da Dorada com azulejos portugueses e esquadrias azuis',
        credit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
        caption: 'Aspecto atual com corpo central de dois pavimentos, pilastras azulejadas e alas térreas.',
      },
      {
        src: '/photos/sobrado_dorada_historico.jpg',
        alt: 'Fotografia histórica em preto e branco do Sobrado da Dorada com moradores na porta',
        credit: 'Acervo Histórico Municipal de Piratini',
        caption: 'Registro fotográfico antigo do Sobrado da Dorada em funcionamento residencial.',
      },
    ],
    architecture:
      'Edificação singular composta por duas alas térreas simétricas ladeando um corpo central elevado em dois pavimentos (mirante), destacado por pilastras, vergas e frisos em losango decorados com azulejos portugueses.',
    culturalImportance:
      'Constitui uma das mais características expressões residenciais da arquitetura oitocentista de Piratini, articulando a história de famílias tradicionais da vila com a imigração europeia no século XIX.',
    documentedCuriosities: [
      'Nos fundos da propriedade operou no passado uma fábrica de pólvora e foguetes pertencente aos irmãos Gotuzzo.',
      'As pilastras do corpo central preservam revestimento de azulejos portugueses em tonalidade azul e branca.',
    ],
    relatedLandmarkIds: ['palacio-republica', 'prefeitura-piratini', 'antiga-cadeia-publica'],
  },
  {
    id: 'prefeitura-piratini',
    code: 'MARCO 06',
    name: 'Prefeitura Municipal de Piratini',
    alternateName: 'Antiga Casa da Câmara (1858)',
    era: 'Construída em 1858 · Remodelação eclética de 1934',
    location: 'Rua Comendador Freitas, nº 255 (esq. Rua 3 de Outubro) — Centro, Piratini — RS',
    protection: 'Integrante do Centro Histórico Protegido de Piratini',
    preservationStatus: 'Preservada e em pleno funcionamento como sede do Executivo Municipal',
    historicalSource: 'Prefeitura Municipal de Piratini · Registros Históricos Locais',
    explorerPointId: 'exp-prefeitura-piratini',
    coordinates: {
      lat: -31.448794,
      lng: -53.104326,
      source: 'OpenStreetMap Nominatim (Rua Comendador Freitas, 255)',
    },
    shortDescription:
      'Erguida em 1858 por ordem de Manuel José Gomes de Freitas como Casa da Câmara e remodelada em 1934, guarda importante acervo artístico no saguão.',
    fullDescription: [
      'Construída em 1858 por determinação de Manuel José Gomes de Freitas — presidente da Câmara Municipal — para servir como Casa da Câmara, a edificação ocupa posição destacada em frente à Praça da República Rio-Grandense.',
      'Em 1934 passou por remodelação arquitetônica conduzida por Miguel Carosiello com elementos de ecletismo simplificado e frontão central encimado pelo brasão municipal. Em seu saguão de entrada abriga o mural histórico "Alegoria do Sentido e Espírito da Revolução Farroupilha", de Hélios Seelinger, além do busto de Bento Gonçalves inaugurado no centenário de 1935.',
    ],
    visitingInfo: 'Sede administrativa municipal em horário de expediente; fachada visível permanentemente.',
    motif: 'conjunto',
    aspectRatio: '4:3',
    imageSrc: '/photos/prefeitura_piratini_atual.jpg',
    imageAlt:
      'Fachada histórica da Prefeitura Municipal de Piratini na esquina da Rua Comendador Freitas com a Rua 3 de Outubro',
    photoCredit:
      'Fachada atual · Foto: Prefeitura Municipal de Piratini (Acervo Oficial)',
    galleryImages: [
      {
        src: '/photos/prefeitura_piratini_atual.jpg',
        alt: 'Fachada diurna da Prefeitura Municipal de Piratini',
        credit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
        caption: 'Vista da esquina da Rua Comendador Freitas nº 255 com a Rua 3 de Outubro.',
      },
      {
        src: '/photos/prefeitura_piratini_antiga.jpg',
        alt: 'Fotografia histórica em preto e branco da Prefeitura Municipal de Piratini',
        credit: 'Acervo Histórico Municipal de Piratini',
        caption: 'Registro antigo no mesmo ângulo da Rua Comendador Freitas antes do calçamento moderno.',
      },
      {
        src: '/photos/prefeitura_centro_aerea_antiga.jpg',
        alt: 'Vista elevada histórica do telhado e fachada da Prefeitura com o Palácio da República ao fundo',
        credit: 'Acervo Histórico Municipal de Piratini',
        caption: 'Vista elevada histórica conectando a Prefeitura, o casario central e o Palácio ao fundo.',
      },
      {
        src: '/photos/prefeitura_piratini_frontao.jpg',
        alt: 'Detalhe do pórtico e inscrição Prefeitura Municipal no frontão',
        credit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
        caption: 'Detalhe do pórtico central com inscrição em relevo e placas comemorativas.',
      },
      {
        src: '/photos/prefeitura_piratini_noturna.jpg',
        alt: 'Prefeitura Municipal de Piratini iluminada à noite',
        credit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
        caption: 'Iluminação noturna destacando os relevos da fachada histórica.',
      },
    ],
    architecture:
      'Edifício térreo de grande extensão horizontal implantado sobre o declive da Rua Comendador Freitas, com platibanda escalonada, pórtico central elevado em arco pleno e ornamentação eclética simplificada de 1934.',
    culturalImportance:
      'Constitui a sede ininterrupta da administração municipal desde a metade do século XIX, preservando obras comemorativas do centenário farroupilha de 1935.',
    documentedCuriosities: [
      'A remodelação de 1934 foi executada por Miguel Carosiello às vésperas das comemorações do Centenário da Revolução Farroupilha.',
      'No hall de entrada encontra-se a pintura "Alegoria do Sentido e Espírito da Revolução Farroupilha", de Hélios Seelinger.',
    ],
    relatedLandmarkIds: ['igreja-matriz', 'antiga-casa-fabiao', 'antiga-cadeia-publica'],
  },
  {
    id: 'antiga-cadeia-publica',
    code: 'MARCO 07',
    name: 'Prédio da Antiga Cadeia Pública',
    alternateName: 'Edifício Histórico da Esquina Tiradentes',
    era: 'Obras iniciadas em julho de 1855 · Século XIX',
    location: 'Rua Comendador Freitas, nº 261 (esq. Travessa Tiradentes) — Centro, Piratini — RS',
    protection: 'Patrimônio Histórico Preservado (IPHAE / Centro Histórico)',
    preservationStatus: 'Preservado externamente como residência particular no Centro Histórico',
    historicalSource: 'Turismo RS · IPHAE-RS · Prefeitura Municipal de Piratini',
    explorerPointId: 'exp-cadeia-publica',
    shortDescription:
      'Construção luso-brasileira iniciada em julho de 1855 sobre sólido embasamento de pedra, que jamais chegou a funcionar como prisão.',
    fullDescription: [
      'Teve suas obras iniciadas em julho de 1855 em terreno doado por Vicente Caetano da Silva e sua esposa, na esquina da Rua Comendador Freitas com a Travessa Tiradentes.',
      'Após enfrentar longos atrasos provinciais na execução, a edificação acabou não cumprindo sua função prisional original — devido a restrições urbanísticas de proximidade com a Igreja Matriz —, sendo adaptada ao uso residencial privado e permanecendo preservada até os dias atuais.',
    ],
    visitingInfo: 'Imóvel de uso residencial privado; apreciação externa permanente pela via pública.',
    motif: 'conjunto',
    aspectRatio: '4:3',
    imageSrc: '/photos/cadeia_publica_atual.jpg',
    imageAlt:
      'Fachada atual do Prédio da Antiga Cadeia Pública na Rua Comendador Freitas nº 261 em Piratini, RS',
    photoCredit:
      'Fachada atual · Foto: Prefeitura Municipal de Piratini (Acervo Oficial)',
    galleryImages: [
      {
        src: '/photos/cadeia_publica_atual.jpg',
        alt: 'Fachada branca com esquadrias azuis e embasamento de pedra da Antiga Cadeia Pública',
        credit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
        caption: 'Esquina da Rua Comendador Freitas nº 261 com a Travessa Tiradentes.',
      },
      {
        src: '/photos/cadeia_publica_antiga.jpg',
        alt: 'Fotografia histórica em preto e branco da Antiga Cadeia Pública e seus degraus de pedra',
        credit: 'Acervo Histórico Municipal de Piratini',
        caption: 'Registro histórico destacando os degraus em pedra sobre a calçada de paralelepípedos.',
      },
    ],
    architecture:
      'Casa térrea colonial de esquina assentada sobre elevado embasamento e degraus em alvenaria de pedra para vencer o declive da via, com telhado de quatro águas em telha cerâmica e esquadrias de madeira em ritmo regular.',
    culturalImportance:
      'Exemplifica os equipamentos públicos planejados no século XIX durante a consolidação urbana imperial de Piratini e conserva notável integridade construtiva.',
    documentedCuriosities: [
      'Apesar de concebida em 1855 para abrigar a cadeia da comarca, a obra atrasou e nunca desempenhou função carcerária.',
      'O embasamento de pedra contínua cria uma característica plataforma escalonada ao longo de toda a esquina.',
    ],
    relatedLandmarkIds: ['prefeitura-piratini', 'igreja-matriz', 'conjunto-iphan'],
  },
  {
    id: 'antiga-casa-fabiao',
    code: 'MARCO 08',
    name: 'Antiga Casa Fabião',
    alternateName: 'Sede da Associação Rural de Piratini · Inscrição "A.G. 1903"',
    era: 'Construída em 1903 · Início do Século XX',
    location: 'Praça da República / Rua Comendador Freitas, nº 22 — Centro, Piratini — RS',
    protection: 'Tombamento Estadual IPHAE',
    preservationStatus: 'Preservada em bom estado e em uso institucional rural',
    historicalSource: 'IPHAE-RS · Registros Patrimoniais de Piratini · Prefeitura Municipal',
    explorerPointId: 'exp-casa-fabiao',
    shortDescription:
      'Casarão eclético de esquina construído em 1903, com frontão "A.G. 1903", pilastras coríntias, bandeiras vazadas e platibanda balaustrada.',
    fullDescription: [
      'Imponente casarão eclético de esquina localizado junto à Praça da República Rio-Grandense, ligado historicamente à família Fabião e hoje sede ligada à Associação Rural de Piratini.',
      'O frontão chanfrado na esquina ostenta em relevo a inscrição "A.G. 1903", marcando o ano de edificação. A composição exibe pilastras estriadas com capitéis coríntios, medalhões florais em estuque, guarda-corpos metálicos e platibanda balaustrada.',
    ],
    visitingInfo: 'Fachada preservada e visível permanentemente junto à Praça da República.',
    motif: 'conjunto',
    aspectRatio: '4:3',
    imageSrc: '/photos/casa_fabiao_atual.jpg',
    imageAlt:
      'Fachada eclética atual da Antiga Casa Fabião (1903) em Piratini, RS',
    photoCredit:
      'Fachada atual · Foto: Prefeitura Municipal de Piratini (Acervo Oficial)',
    galleryImages: [
      {
        src: '/photos/casa_fabiao_atual.jpg',
        alt: 'Fachada eclética atual da Antiga Casa Fabião com pilastras coríntias e balaustrada',
        credit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
        caption: 'Fachada frontal nº 22 com ornatos em estuque e bandeiras em madeira vazada.',
      },
      {
        src: '/photos/casa_fabiao_frontao_1903.jpg',
        alt: 'Detalhe noturno do frontão de esquina com inscrição A.G. 1903 na Antiga Casa Fabião',
        credit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
        caption: 'Detalhe do frontão chanfrado de esquina registrando o ano de 1903.',
      },
      {
        src: '/photos/casa_fabiao_antiga.jpg',
        alt: 'Fotografia histórica em preto e branco da fachada da Antiga Casa Fabião',
        credit: 'Acervo Histórico Municipal de Piratini',
        caption: 'Registro histórico em preto e branco comprovando a fidelidade da restauração atual.',
      },
    ],
    architecture:
      'Arquitetura eclética do início do século XX (1903), com cunhais em esquina chanfrada, frontão curvo com pináculos esféricos, pilastras estriadas de ordem coríntia, bandeiras quadrifólias e platibanda com balaústres.',
    culturalImportance:
      'Marca a transição estética do núcleo colonial de Piratini para a arquitetura eclética da virada do século XX, testemunhando o dinamismo comercial e rural da região.',
    documentedCuriosities: [
      'A cartela do frontão de esquina conserva a gravação "A.G. 1903", confirmando o ano de construção.',
      'Os vãos das janelas mantêm gradis de ferro trabalhado em estilo característico da Belle Époque no interior gaúcho.',
    ],
    relatedLandmarkIds: ['prefeitura-piratini', 'igreja-matriz', 'conjunto-iphan'],
  },
  {
    id: 'parque-da-bica',
    code: 'MARCO 09',
    name: 'Parque da Bica / Fonte dos Pinheiros',
    alternateName: 'A Bica · Antiga Fonte Pública de Abastecimento',
    era: 'Início do Século XIX (c. 1800–1810)',
    location: 'Rua Fonte dos Pinheiros — Parque da Bica, Piratini — RS',
    protection: 'Área Histórica e Ambiental de Preservação Municipal',
    preservationStatus: 'Área pública preservada para lazer, memória e contemplação',
    historicalSource: 'OpenStreetMap · Registros Municipais de Piratini',
    explorerPointId: 'exp-parque-bica',
    coordinates: {
      lat: -31.449888,
      lng: -53.107766,
      source: 'OpenStreetMap Nominatim (Rua Fonte dos Pinheiros, Parque da Bica)',
    },
    shortDescription:
      'Mais antiga fonte pública de água da cidade, datada do início do século XIX e integrada a um parque arborizado com espelho d’água em pedra.',
    fullDescription: [
      'Localizada na Rua Fonte dos Pinheiros, próxima ao centro antigo, a chamada "Bica" constituiu desde o início do século XIX o principal ponto de abastecimento de água potável para a povoação de Piratini.',
      'Hoje o entorno forma o Parque da Bica, reunindo muros de contenção em pedra, espelho d’água, pinheiros e áreas de convivência que preservam a relação histórica da cidade com seus recursos hídricos naturais.',
    ],
    visitingInfo: 'Parque público aberto à visitação e caminhada ao ar livre.',
    motif: 'coxilhas',
    aspectRatio: '4:3',
    imageSrc: '/photos/parque_da_bica_atual.jpg',
    imageAlt:
      'Parque da Bica e Fonte dos Pinheiros em Piratini, RS, com muro de pedra e espelho d’água',
    photoCredit:
      'Foto: Prefeitura Municipal de Piratini (Acervo Oficial)',
    architecture:
      'Infraestrutura hidráulica tradicional implantada junto a afloramento natural e encosta rochosa, estruturada com muros de arrimo em alvenaria de pedra.',
    culturalImportance:
      'Mantém viva a memória cotidiana dos primeiros moradores e viajantes que recorriam à fonte pública para o provimento da vila.',
    documentedCuriosities: [
      'É reconhecida localmente como a mais antiga fonte pública de água estruturada na malha urbana de Piratini.',
    ],
    relatedLandmarkIds: ['museu-farroupilha', 'conjunto-iphan'],
  },
  {
    id: 'moradia-egydio-rosa',
    code: 'MARCO 10',
    name: 'Antiga Moradia de Egydio Rosa',
    alternateName: 'Edificação Eclética Neoclássica da Av. Maurício Cardoso',
    era: 'Final do Século XIX / Início do XX · Tombada pelo IPHAE (1986)',
    location: 'Avenida Maurício Cardoso, nº 89 (antigo nº 79) — Piratini — RS',
    protection: 'Tombamento Estadual IPHAE (Portaria nº 33/86 · Proc. 52.055-19.00-SEC/84)',
    preservationStatus: 'Tombada em nível estadual pelo IPHAE-RS',
    historicalSource: 'IPHAE-RS (Portaria nº 33/86) · Lista de Bens Tombados do RS',
    explorerPointId: 'exp-egydio-rosa',
    coordinates: {
      lat: -31.444722,
      lng: -53.101111,
      source: 'IPHAE-RS / Registro Geográfico Tombado (31°26′41″S, 53°06′04″O)',
    },
    shortDescription:
      'Prédio de arquitetura eclética com influências neoclássicas localizado na Av. Maurício Cardoso e tombado pelo patrimônio estadual.',
    fullDescription: [
      'Situada na Avenida Maurício Cardoso, nº 89 (antigo nº 79), a Antiga Moradia de Egydio Rosa integra o conjunto de imóveis protegidos pelo Estado por ocasião das comemorações do sesquicentenário da Revolução Farroupilha.',
      'O tombamento estadual foi formalizado por meio da Portaria nº 33/86 do IPHAE-RS, reconhecendo o valor tipológico e histórico da construção no contexto urbano de Piratini.',
    ],
    visitingInfo: 'Localização georreferenciada confirmada; fotografia externa dedicada aguarda inclusão documental.',
    motif: 'conjunto',
    aspectRatio: '4:3',
    architecture:
      'Edificação residencial de transição eclética com elementos neoclássicos alinhada à Avenida Maurício Cardoso.',
    culturalImportance:
      'Demonstra a expansão do tecido urbano para além do núcleo setecentista e a diversidade de estilos preservados no município.',
    documentedCuriosities: [
      'Integrada ao processo global estadual de tombamento nº 52.055-19.00-SEC/84, formalizado em 1986.',
    ],
    relatedLandmarkIds: ['palacio-republica', 'antiga-casa-fabiao', 'conjunto-iphan'],
  },
  {
    id: 'teatro-sete-de-abril',
    code: 'MARCO 11',
    name: 'Antigo Teatro Municipal Sete de Abril',
    alternateName: 'Teatro Sete de Abril de Piratini',
    era: 'Década de 1930 · Tombado pelo IPHAE em 1986',
    location: 'Largo Padre Reinaldo Wist (esq. Rua Comendador Freitas) — Centro, Piratini — RS',
    protection: 'Tombamento Estadual IPHAE (Portaria nº 30/86)',
    preservationStatus: 'Imóvel de referência cênica protegido pelo IPHAE-RS',
    historicalSource: 'IPHAE-RS (Portaria nº 30/86) · Registros Culturais de Piratini',
    explorerPointId: 'exp-teatro-sete-abril',
    shortDescription:
      'Edificação cultural situada no Largo Padre Reinaldo Wist, tombada pelo IPHAE pela importância para a vida artística e cívica da cidade.',
    fullDescription: [
      'Localizado no Largo Padre Reinaldo Wist, esquina com a Rua Comendador Freitas, o Antigo Teatro Municipal Sete de Abril abrigou apresentações teatrais, encontros cívicos e atividades culturais da comunidade piratiniense.',
      'Sua proteção estadual foi formalizada pelo IPHAE por meio da Portaria nº 30/86 dentro da política de preservação do patrimônio histórico de Piratini.',
    ],
    visitingInfo: 'Coordenada pontual exata e fotografia dedicada encontram-se em curadoria documental.',
    motif: 'conjunto',
    aspectRatio: '4:3',
    architecture:
      'Edificação de implantação urbana voltada para o Largo Padre Reinaldo Wist, adaptada ao uso cênico e comunitário do início do século XX.',
    culturalImportance:
      'Testemunha o papel cultural de Piratini para além dos eventos bélicos farroupilhas, consolidando espaços dedicados às artes cênicas locais.',
    documentedCuriosities: [
      'O imóvel recebeu proteção estadual específica pela Portaria IPHAE nº 30/86.',
    ],
    relatedLandmarkIds: ['prefeitura-piratini', 'antiga-casa-fabiao', 'conjunto-iphan'],
  },
  {
    id: 'ponte-do-imperio',
    code: 'MARCO 12',
    name: 'Ponte do Império',
    alternateName: 'Ponte do Passo do Acampamento sobre o Rio Piratini',
    era: 'Construída entre 1868 e 1870 · Tombada pelo IPHAE (1984)',
    location: 'Passo do Acampamento, Quinto Distrito (divisa Piratini — Cerrito) — RS',
    protection: 'Tombamento Estadual IPHAE (Portaria nº 09/84, de 1º de agosto de 1984)',
    preservationStatus: 'Obra viária histórica tombada em nível estadual pelo IPHAE-RS',
    historicalSource: 'IPHAE-RS (Portaria nº 09/84) · OpenStreetMap · Registros Viários do Segundo Reinado',
    explorerPointId: 'exp-ponte-imperio',
    coordinates: {
      lat: -31.719066,
      lng: -52.901251,
      source: 'OpenStreetMap Nominatim / IPHAE-RS (31°43′09″S, 52°54′03,4″O)',
    },
    shortDescription:
      'Monumental ponte construída entre 1868 e 1870 por Hygino Corrêa Durão sobre o Rio Piratini, marco da engenharia imperial no sul gaúcho.',
    fullDescription: [
      'Erguida entre 1868 e 1870 durante o Segundo Reinado pelo empreiteiro Hygino Corrêa Durão, a Ponte do Império situa-se no Passo do Acampamento, sobre o Rio Piratini, na divisa histórica entre Piratini e Cerrito.',
      'A obra viabilizou a travessia segura de tropas de gado, carretas e viajantes em uma rota estratégica do interior da província, recebendo tombamento estadual pioneiro pelo IPHAE em 1º de agosto de 1984 (Portaria nº 09/84).',
    ],
    visitingInfo: 'Localizada na zona rural (Quinto Distrito), fora do núcleo urbano central; acesso rodoviário via região da BR-293.',
    motif: 'coxilhas',
    aspectRatio: '16:9',
    architecture:
      'Obra de arte de engenharia oitocentista com pilares e encontros em cantaria de pedra sobre o leito do Rio Piratini.',
    culturalImportance:
      'Primeiro grande bem rural da região tombado pelo IPHAE em 1984, atestando a relevância econômica dos caminhos de tropa na Serra do Sudeste.',
    documentedCuriosities: [
      'Foi construída no local historicamente conhecido como Passo do Acampamento entre 1868 e 1870.',
      'Sua portaria de tombamento (nº 09/84) antecedeu o conjunto urbano de 1986.',
    ],
    relatedLandmarkIds: ['conjunto-iphan', 'parque-da-bica'],
  },
  {
    id: 'conjunto-iphan',
    code: 'MARCO 13',
    name: 'Conjunto Histórico e Urbanístico de Piratini',
    alternateName: 'Casario Luso-Brasileiro dos Séculos XVIII e XIX',
    era: 'Séculos XVIII e XIX · Tombamento Federal e Municipal',
    location: 'Núcleo Urbano Antigo — Piratini — RS',
    protection: 'Tombado pelo Instituto do Patrimônio Histórico e Artístico Nacional (IPHAN)',
    preservationStatus: 'Cerca de 20% da área urbana (1,72 km²) protegida como Centro Histórico',
    historicalSource: 'IPHAN · Prefeitura Municipal de Piratini · Lei Estadual nº 16.290/2025',
    explorerPointId: 'exp-conjunto-iphan',
    shortDescription:
      'Traçado de ruas antigas, fachadas coloniais e perspectivas preservadas que compõem um dos núcleos históricos mais íntegros do sul do Brasil.',
    fullDescription: [
      'Mais do que edificações isoladas, Piratini conserva a escala urbana e a leitura espacial de uma vila oitocentista da região sul do Brasil, compreendendo cerca de 1,72 km² (20% de sua área urbana total) sob legislação de preservação.',
      'Suas ruas de calçamento tradicional, praças e alinhamentos de casario em estilo luso-brasileiro formam um conjunto urbano protegido pelo IPHAN, oferecendo aos visitantes uma imersão direta na ambiência da primeira capital farroupilha.',
    ],
    visitingInfo: 'Percurso urbano aberto diariamente para caminhada histórica e apreciação arquitetônica.',
    motif: 'conjunto',
    aspectRatio: '16:9',
    imageSrc: '/photos/centro_historico_panoramica_antiga.jpg',
    imageAlt:
      'Vista panorâmica histórica em preto e branco do núcleo urbano antigo e Palácio da República ao fundo',
    photoCredit:
      'Vista histórica · Acervo Histórico Municipal de Piratini',
    galleryImages: [
      {
        src: '/photos/centro_historico_panoramica_antiga.jpg',
        alt: 'Vista panorâmica histórica em preto e branco do Centro Histórico de Piratini',
        credit: 'Acervo Histórico Municipal de Piratini',
        caption: 'Panorâmica histórica aérea/elevada mostrando o Palácio da República e os telhados coloniais.',
      },
      {
        src: '/photos/panorama_piratini_serra_atual.jpg',
        alt: 'Vista panorâmica atual de Piratini assentada nas colinas da Serra do Sudeste',
        credit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
        caption: 'Vista geral contemporânea do núcleo histórico dominado pelas torres da Matriz.',
      },
      {
        src: '/photos/praca_republica_aerea_antiga.jpg',
        alt: 'Vista elevada histórica da Praça da República Rio-Grandense e do Obelisco ao Centenário',
        credit: 'Acervo Histórico Municipal de Piratini',
        caption: 'Traçado histórico da Praça da República Rio-Grandense e casario envolvente.',
      },
      {
        src: '/photos/rua_comendador_freitas_atual.jpg',
        alt: 'Perspectiva atual da Rua Comendador Freitas voltada para a Serra do Sudeste',
        credit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
        caption: 'Calçamento tradicional e alinhamento arquitetônico na Rua Comendador Freitas.',
      },
    ],
    architecture:
      'Malha urbana tradicional implantada sobre a topografia da Serra do Sudeste, com fachadas contínuas no alinhamento das vias e remanescentes construtivos dos séculos XVIII, XIX e início do XX.',
    culturalImportance:
      'Mantém legível o cenário urbano onde se consolidou a vida comunitária açoriana e o governo da República Rio-Grandense.',
    documentedCuriosities: [
      'Cerca de 1,72 km² (20% da malha urbana de Piratini) compõe a poligonal histórica preservada.',
      'Pela Lei Estadual nº 16.290, de maio de 2025, Piratini é consagrada Capital Símbolo do Rio Grande do Sul em todo dia 20 de setembro.',
    ],
    relatedLandmarkIds: ['palacio-republica', 'casa-garibaldi', 'igreja-matriz', 'museu-farroupilha', 'sobrado-dorada'],
  },
];

// =============================================================================
// GALERIA HISTÓRICA COMPLETA — FILTROS EXPANDIDOS E CATALOGAÇÃO AUTÊNTICA
// =============================================================================

export const GALLERY_FILTER_OPTIONS: { id: GalleryCategory; label: string }[] = [
  { id: 'todas', label: 'Todas as fotografias' },
  { id: 'historicas', label: 'Fotografias históricas' },
  { id: 'atuais', label: 'Fotografias atuais' },
  { id: 'sobrados', label: 'Sobrados e casarões' },
  { id: 'arquitetura', label: 'Arquitetura' },
  { id: 'patrimonio', label: 'Patrimônio' },
  { id: 'igrejas', label: 'Igrejas' },
  { id: 'museus', label: 'Museus' },
  { id: 'ruas-pracas', label: 'Ruas e praças' },
  { id: 'paisagens', label: 'Paisagens' },
  { id: 'cultura', label: 'Cultura e tradições' },
];

export const GALLERY_PLATES: GalleryPlate[] = [
  {
    id: 'plate-palacio-atual',
    plateNumber: 'Prancha 01',
    title: 'Antigo Palácio da República Rio-Grandense (Fachada Noturna)',
    category: 'atuais',
    tags: ['atuais', 'sobrados', 'arquitetura', 'patrimonio', 'museus'],
    categoryLabel: 'Sobrado Histórico · Atual',
    location: 'Av. Gomes Jardim, nº 104 · Centro Histórico',
    eraOrYear: 'Construção: 1826 · Fotografia atual',
    caption:
      'Sobrado construído em 1826 por Manuel Jacinto Dias, sede do poder executivo farroupilha (1836–1842) e atual Museu Municipal Barbosa Lessa.',
    archivalNote: 'Fotografia oficial noturna destacando a volumetria de dois pavimentos e o embasamento em pedra.',
    motif: 'palacio',
    span: 'featured',
    identificationStatus: 'identificada',
    imageSrc: '/photos/palacio_republica_atual_noturno.jpg',
    imageAlt: 'Fachada iluminada do Antigo Palácio da República Rio-Grandense em Piratini',
    photoCredit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
    relatedLandmarkId: 'palacio-republica',
    relatedExplorerPointId: 'exp-palacio-republica',
    relatedComparisonId: 'comp-palacio',
  },
  {
    id: 'plate-palacio-antigo',
    plateNumber: 'Prancha 02',
    title: 'Antigo Palácio da República — Registro Histórico em P&B',
    category: 'historicas',
    tags: ['historicas', 'sobrados', 'arquitetura', 'patrimonio', 'museus'],
    categoryLabel: 'Fotografia Histórica · Sobrado',
    location: 'Av. Gomes Jardim esq. Rua 24 de Maio',
    eraOrYear: 'Arquivo Histórico (Século XX)',
    caption:
      'Fotografia histórica do sobrado de 1826 antes da pavimentação contemporânea das ruas do entorno.',
    archivalNote: 'Registro de arquivo municipal no mesmo ângulo da fachada principal.',
    motif: 'palacio',
    identificationStatus: 'identificada',
    imageSrc: '/photos/palacio_republica_antigo.jpg',
    imageAlt: 'Fotografia antiga em preto e branco do Antigo Palácio da República em Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
    relatedLandmarkId: 'palacio-republica',
    relatedExplorerPointId: 'exp-palacio-republica',
    relatedComparisonId: 'comp-palacio',
  },
  {
    id: 'plate-palacio-patio',
    plateNumber: 'Prancha 03',
    title: 'Pátio Interno — Museu Histórico Municipal Barbosa Lessa',
    category: 'museus',
    tags: ['atuais', 'museus', 'arquitetura', 'patrimonio'],
    categoryLabel: 'Museus · Atual',
    location: 'Av. Gomes Jardim, nº 104 · Centro Histórico',
    eraOrYear: 'Fotografia atual',
    caption:
      'Pátio interno preservado do Antigo Palácio da República Rio-Grandense, hoje sede do Museu Municipal Barbosa Lessa.',
    archivalNote: 'Fotografia de documentação patrimonial no interior do conjunto edificado.',
    motif: 'palacio',
    identificationStatus: 'identificada',
    imageSrc: '/photos/museu_barbosa_lessa_patio.jpg',
    imageAlt: 'Pátio interno do Museu Histórico Municipal Barbosa Lessa em Piratini',
    photoCredit: 'Erasmo de Havilland / Wikimedia Commons (CC BY-SA 4.0)',
    relatedLandmarkId: 'palacio-republica',
    relatedExplorerPointId: 'exp-palacio-republica',
  },
  {
    id: 'plate-palacio-janelas',
    plateNumber: 'Prancha 04',
    title: 'Bandeiras e Vãos Coloniais — Antigo Palácio da República',
    category: 'arquitetura',
    tags: ['atuais', 'arquitetura', 'sobrados', 'patrimonio'],
    categoryLabel: 'Detalhe Arquitetônico',
    location: 'Av. Gomes Jardim, nº 104 · Centro Histórico',
    eraOrYear: 'Construção: 1826 · Fotografia atual',
    caption:
      'Janelas em guilhotina com arco abatido e bandeiras trabalhadas do pavimento superior do antigo palácio.',
    archivalNote: 'Registro aproximado das esquadrias de madeira e beiral colonial.',
    motif: 'palacio',
    identificationStatus: 'identificada',
    imageSrc: '/photos/palacio_republica_detalhe_janelas.jpg',
    imageAlt: 'Janelas em arco abatido do Antigo Palácio da República em Piratini',
    photoCredit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
    relatedLandmarkId: 'palacio-republica',
    relatedExplorerPointId: 'exp-palacio-republica',
  },
  {
    id: 'plate-matriz-atual',
    plateNumber: 'Prancha 05',
    title: 'Igreja Matriz Nossa Senhora da Conceição',
    category: 'igrejas',
    tags: ['atuais', 'igrejas', 'arquitetura', 'patrimonio', 'cultura'],
    categoryLabel: 'Igreja · Patrimônio',
    location: 'Praça da República Rio-Grandense · Centro',
    eraOrYear: 'Raízes: 1811–1814 · Fotografia atual',
    caption:
      'Templo matriz erguido a partir de 1811 na antiga Praça das Alegrias, palco do primeiro Te Deum da República Rio-Grandense.',
    archivalNote: 'Fotografia frontal contemporânea da Igreja Matriz de Piratini.',
    motif: 'matriz',
    identificationStatus: 'identificada',
    imageSrc: '/photos/igreja_matriz_piratini.jpg',
    imageAlt: 'Fachada da Igreja Matriz Nossa Senhora da Conceição em Piratini',
    photoCredit: 'Douglas Dutra / Wikimedia Commons (CC BY-SA 3.0)',
    relatedLandmarkId: 'igreja-matriz',
    relatedExplorerPointId: 'exp-igreja-matriz',
    relatedComparisonId: 'comp-matriz',
  },
  {
    id: 'plate-matriz-antiga',
    plateNumber: 'Prancha 06',
    title: 'Igreja Matriz — Registro Histórico em P&B',
    category: 'historicas',
    tags: ['historicas', 'igrejas', 'arquitetura', 'patrimonio'],
    categoryLabel: 'Fotografia Histórica · Igreja',
    location: 'Praça da República Rio-Grandense',
    eraOrYear: 'Arquivo Histórico (Século XX)',
    caption:
      'Aspecto histórico da fachada principal com duas torres sineiras, balaustrada da praça e escadaria de acesso.',
    archivalNote: 'Chapa antiga pertencente ao acervo municipal de Piratini.',
    motif: 'matriz',
    identificationStatus: 'identificada',
    imageSrc: '/photos/igreja_matriz_antiga.jpg',
    imageAlt: 'Fotografia histórica da Igreja Matriz Nossa Senhora da Conceição em Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
    relatedLandmarkId: 'igreja-matriz',
    relatedExplorerPointId: 'exp-igreja-matriz',
    relatedComparisonId: 'comp-matriz',
  },
  {
    id: 'plate-matriz-altar',
    plateNumber: 'Prancha 07',
    title: 'Altar-Mor da Igreja Matriz Nossa Senhora da Conceição',
    category: 'igrejas',
    tags: ['igrejas', 'patrimonio', 'cultura'],
    categoryLabel: 'Interior da Matriz · Acervo',
    location: 'Praça da República Rio-Grandense',
    eraOrYear: 'Arquivo Municipal (agosto de 2003)',
    caption:
      'Vista interna da nave, abóbada nervurada e altar-mor com a imagem devocional de Nossa Senhora da Conceição.',
    archivalNote: 'Registro interno colorido pertencente ao arquivo municipal de Piratini (marcado com data de câmera de 2003).',
    motif: 'matriz',
    identificationStatus: 'identificada',
    imageSrc: '/photos/igreja_matriz_altar_historico.jpg',
    imageAlt: 'Altar-mor interno da Igreja Matriz Nossa Senhora da Conceição em Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
    objectPosition: 'object-top',
    relatedLandmarkId: 'igreja-matriz',
    relatedExplorerPointId: 'exp-igreja-matriz',
  },
  {
    id: 'plate-matriz-torres',
    plateNumber: 'Prancha 08',
    title: 'Torres Sineiras, Nicho e Óculo da Matriz',
    category: 'arquitetura',
    tags: ['atuais', 'igrejas', 'arquitetura', 'patrimonio'],
    categoryLabel: 'Arquitetura Religiosa',
    location: 'Praça da República Rio-Grandense',
    eraOrYear: 'Fotografia atual',
    caption:
      'Coroamento das torres sineiras com pináculos, frontão curvo com nicho e óculo central da Igreja Matriz.',
    archivalNote: 'Enquadramento arquitetônico superior da fachada principal.',
    motif: 'matriz',
    identificationStatus: 'identificada',
    imageSrc: '/photos/igreja_matriz_torres_atual.jpg',
    imageAlt: 'Torres sineiras e frontão da Igreja Matriz de Piratini',
    photoCredit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
    relatedLandmarkId: 'igreja-matriz',
    relatedExplorerPointId: 'exp-igreja-matriz',
  },
  {
    id: 'plate-matriz-restauracao',
    plateNumber: 'Prancha 09',
    title: 'Moradores na Praça da República com Obras na Matriz ao Fundo',
    category: 'historicas',
    tags: ['historicas', 'ruas-pracas', 'igrejas', 'patrimonio'],
    categoryLabel: 'Memória Urbana e Patrimonial',
    location: 'Praça da República Rio-Grandense',
    eraOrYear: 'Arquivo Histórico',
    caption:
      'Grupo de moradores e crianças retratado sobre os degraus da Praça da República; ao fundo à esquerda, distingue-se a Igreja Matriz com andaimes.',
    archivalNote: 'Fotografia de arquivo sem ano exato confirmado na legenda original.',
    motif: 'matriz',
    identificationStatus: 'identificada',
    imageSrc: '/photos/igreja_matriz_restauracao_antiga.jpg',
    imageAlt: 'Grupo de moradores na Praça da República com andaimes na Igreja Matriz de Piratini ao fundo',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
    relatedLandmarkId: 'igreja-matriz',
    relatedExplorerPointId: 'exp-igreja-matriz',
  },
  {
    id: 'plate-sobrado-dorada-atual',
    plateNumber: 'Prancha 10',
    title: 'Sobrado da Dorada (1830) — Fachada de Azulejos Portugueses',
    category: 'sobrados',
    tags: ['atuais', 'sobrados', 'arquitetura', 'patrimonio'],
    categoryLabel: 'Sobrado · IPHAE',
    location: 'Rua General Neto, nº 238',
    eraOrYear: 'Construção: 1830 · Tombamento IPHAE: 1986',
    caption:
      'Raro exemplar de dois pavimentos no corpo central com pilastras e losangos revestidos em azulejos portugueses.',
    archivalNote: 'Fotografia diurna completa da fachada tombada pelo Estado.',
    motif: 'palacio',
    identificationStatus: 'identificada',
    imageSrc: '/photos/sobrado_dorada_atual.jpg',
    imageAlt: 'Fachada atual do Sobrado da Dorada na Rua General Neto nº 238 em Piratini',
    photoCredit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
    relatedLandmarkId: 'sobrado-dorada',
    relatedExplorerPointId: 'exp-sobrado-dorada',
    relatedComparisonId: 'comp-dorada',
  },
  {
    id: 'plate-sobrado-dorada-antigo',
    plateNumber: 'Prancha 11',
    title: 'Sobrado da Dorada — Registro Histórico com Moradores',
    category: 'historicas',
    tags: ['historicas', 'sobrados', 'arquitetura', 'patrimonio'],
    categoryLabel: 'Fotografia Histórica · Sobrado',
    location: 'Rua General Neto, nº 238',
    eraOrYear: 'Arquivo Histórico',
    caption:
      'Cena cotidiana antiga diante do Sobrado da Dorada, exibindo as proporções originais do mirante central e alas térreas.',
    archivalNote: 'Registro de época preservado no acervo histórico municipal.',
    motif: 'palacio',
    identificationStatus: 'identificada',
    imageSrc: '/photos/sobrado_dorada_historico.jpg',
    imageAlt: 'Fotografia histórica do Sobrado da Dorada em Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
    relatedLandmarkId: 'sobrado-dorada',
    relatedExplorerPointId: 'exp-sobrado-dorada',
    relatedComparisonId: 'comp-dorada',
  },
  {
    id: 'plate-garibaldi-antiga',
    plateNumber: 'Prancha 12',
    title: 'Casa de Garibaldi — Redação do Jornal O Povo',
    category: 'historicas',
    tags: ['historicas', 'arquitetura', 'patrimonio'],
    categoryLabel: 'Patrimônio IPHAN · Histórica',
    location: 'Rua Bento Gonçalves, nº 182 · Centro Histórico',
    eraOrYear: 'Século XIX · Tombada pelo IPHAN em 1941',
    caption:
      'Casa térrea colonial associada a Giuseppe Garibaldi, Luigi Rossetti e à Tipografia Republicana Rio-Grandense (1838).',
    archivalNote: 'Fotografia histórica em preto e branco da fachada tombada sob inscrição nº 179.',
    motif: 'garibaldi',
    identificationStatus: 'identificada',
    imageSrc: '/photos/casa_garibaldi_antiga.jpg',
    imageAlt: 'Fotografia histórica da Casa de Garibaldi em Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
    relatedLandmarkId: 'casa-garibaldi',
    relatedExplorerPointId: 'exp-casa-garibaldi',
    relatedComparisonId: 'comp-garibaldi',
  },
  {
    id: 'plate-prefeitura-atual',
    plateNumber: 'Prancha 13',
    title: 'Prefeitura Municipal de Piratini (Antiga Casa da Câmara)',
    category: 'arquitetura',
    tags: ['atuais', 'arquitetura', 'patrimonio', 'ruas-pracas'],
    categoryLabel: 'Edifício Público · Atual',
    location: 'Rua Comendador Freitas, nº 255 esq. Rua 3 de Outubro',
    eraOrYear: 'Construção: 1858 · Remodelação: 1934',
    caption:
      'Antiga Casa da Câmara erguida em 1858 por Manuel José Gomes de Freitas e remodelada em 1934 por Miguel Carosiello.',
    archivalNote: 'Vista diurna da esquina da Rua Comendador Freitas com a Rua 3 de Outubro.',
    motif: 'conjunto',
    identificationStatus: 'identificada',
    imageSrc: '/photos/prefeitura_piratini_atual.jpg',
    imageAlt: 'Fachada da Prefeitura Municipal de Piratini na Rua Comendador Freitas',
    photoCredit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
    relatedLandmarkId: 'prefeitura-piratini',
    relatedExplorerPointId: 'exp-prefeitura-piratini',
    relatedComparisonId: 'comp-prefeitura',
  },
  {
    id: 'plate-prefeitura-antiga',
    plateNumber: 'Prancha 14',
    title: 'Prefeitura Municipal — Registro Histórico na Rua Comendador Freitas',
    category: 'historicas',
    tags: ['historicas', 'arquitetura', 'patrimonio', 'ruas-pracas'],
    categoryLabel: 'Fotografia Histórica',
    location: 'Rua Comendador Freitas, nº 255',
    eraOrYear: 'Arquivo Histórico (Pós-1934)',
    caption:
      'Fotografia histórica em preto e branco no mesmo ângulo atual, mostrando a via ainda sem pavimentação moderna.',
    archivalNote: 'Acervo histórico municipal; registra a fachada após a remodelação de 1934.',
    motif: 'conjunto',
    identificationStatus: 'identificada',
    imageSrc: '/photos/prefeitura_piratini_antiga.jpg',
    imageAlt: 'Fotografia histórica em preto e branco da Prefeitura Municipal de Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
    relatedLandmarkId: 'prefeitura-piratini',
    relatedExplorerPointId: 'exp-prefeitura-piratini',
    relatedComparisonId: 'comp-prefeitura',
  },
  {
    id: 'plate-prefeitura-aerea-antiga',
    plateNumber: 'Prancha 15',
    title: 'Prefeitura e Centro Histórico em Vista Elevada Antiga',
    category: 'historicas',
    tags: ['historicas', 'ruas-pracas', 'paisagens', 'patrimonio'],
    categoryLabel: 'Panorama Histórico',
    location: 'Centro Histórico · Piratini, RS',
    eraOrYear: 'Arquivo Histórico (Século XX)',
    caption:
      'Enquadramento elevado que articula a Prefeitura Municipal em primeiro plano e o Antigo Palácio da República ao fundo.',
    archivalNote: 'Registro raro da morfologia urbana histórica de Piratini.',
    motif: 'conjunto',
    identificationStatus: 'identificada',
    imageSrc: '/photos/prefeitura_centro_aerea_antiga.jpg',
    imageAlt: 'Vista elevada histórica da Prefeitura Municipal e do Centro de Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
    relatedLandmarkId: 'prefeitura-piratini',
    relatedExplorerPointId: 'exp-prefeitura-piratini',
  },
  {
    id: 'plate-cadeia-atual',
    plateNumber: 'Prancha 16',
    title: 'Prédio da Antiga Cadeia Pública (1855)',
    category: 'arquitetura',
    tags: ['atuais', 'arquitetura', 'patrimonio', 'ruas-pracas'],
    categoryLabel: 'Arquitetura Colonial · Atual',
    location: 'Rua Comendador Freitas, nº 261 esq. Travessa Tiradentes',
    eraOrYear: 'Obras iniciadas em 1855 · Fotografia atual',
    caption:
      'Edificação térrea colonial erguida sobre plataforma de pedra, iniciada em julho de 1855 e nunca utilizada como prisão.',
    archivalNote: 'Placas viárias na esquina identificam a Rua Comendador Freitas e a Travessa Tiradentes.',
    motif: 'conjunto',
    identificationStatus: 'identificada',
    imageSrc: '/photos/cadeia_publica_atual.jpg',
    imageAlt: 'Prédio da Antiga Cadeia Pública na esquina da Rua Comendador Freitas com a Travessa Tiradentes',
    photoCredit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
    relatedLandmarkId: 'antiga-cadeia-publica',
    relatedExplorerPointId: 'exp-cadeia-publica',
    relatedComparisonId: 'comp-cadeia',
  },
  {
    id: 'plate-cadeia-antiga',
    plateNumber: 'Prancha 17',
    title: 'Antiga Cadeia Pública — Degraus e Embasamento de Pedra (Foto Antiga)',
    category: 'historicas',
    tags: ['historicas', 'arquitetura', 'patrimonio', 'ruas-pracas'],
    categoryLabel: 'Fotografia Histórica',
    location: 'Rua Comendador Freitas esq. Travessa Tiradentes',
    eraOrYear: 'Arquivo Histórico',
    caption:
      'Perspectiva antiga em preto e branco destacando o embasamento em pedra rústica e a continuidade do casario da esquina.',
    archivalNote: 'Fotografia histórica pertencente ao arquivo municipal.',
    motif: 'conjunto',
    identificationStatus: 'identificada',
    imageSrc: '/photos/cadeia_publica_antiga.jpg',
    imageAlt: 'Fotografia histórica dos degraus em pedra da Antiga Cadeia Pública de Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
    relatedLandmarkId: 'antiga-cadeia-publica',
    relatedExplorerPointId: 'exp-cadeia-publica',
    relatedComparisonId: 'comp-cadeia',
  },
  {
    id: 'plate-fabiao-atual',
    plateNumber: 'Prancha 18',
    title: 'Antiga Casa Fabião (1903) — Fachada Eclética',
    category: 'sobrados',
    tags: ['atuais', 'sobrados', 'arquitetura', 'patrimonio'],
    categoryLabel: 'Casarão Eclético · IPHAE',
    location: 'Praça da República / Rua Comendador Freitas, nº 22',
    eraOrYear: 'Construção: 1903 · Fotografia atual',
    caption:
      'Casarão eclético com capitéis coríntios, medalhões florais e bandeiras vazadas, vinculado historicamente à Associação Rural.',
    archivalNote: 'Fachada preservada e tombada pelo IPHAE-RS.',
    motif: 'conjunto',
    identificationStatus: 'identificada',
    imageSrc: '/photos/casa_fabiao_atual.jpg',
    imageAlt: 'Fachada eclética atual da Antiga Casa Fabião em Piratini',
    photoCredit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
    relatedLandmarkId: 'antiga-casa-fabiao',
    relatedExplorerPointId: 'exp-casa-fabiao',
    relatedComparisonId: 'comp-fabiao',
  },
  {
    id: 'plate-fabiao-frontao',
    plateNumber: 'Prancha 19',
    title: 'Frontão de Esquina "A.G. 1903" — Antiga Casa Fabião',
    category: 'arquitetura',
    tags: ['atuais', 'arquitetura', 'patrimonio'],
    categoryLabel: 'Detalhe Arquitetônico',
    location: 'Praça da República / Rua Comendador Freitas',
    eraOrYear: 'Data inscrita: 1903 · Fotografia noturna atual',
    caption:
      'Registro noturno do frontão chanfrado na esquina com a cartela datada de 1903 e bandeira quadrifólia.',
    archivalNote: 'Detalhe documental que atesta a datação da fachada.',
    motif: 'conjunto',
    identificationStatus: 'identificada',
    imageSrc: '/photos/casa_fabiao_frontao_1903.jpg',
    imageAlt: 'Frontão de esquina com inscrição 1903 na Antiga Casa Fabião em Piratini',
    photoCredit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
    relatedLandmarkId: 'antiga-casa-fabiao',
    relatedExplorerPointId: 'exp-casa-fabiao',
  },
  {
    id: 'plate-fabiao-antiga',
    plateNumber: 'Prancha 20',
    title: 'Antiga Casa Fabião — Registro Histórico da Fachada',
    category: 'historicas',
    tags: ['historicas', 'sobrados', 'arquitetura', 'patrimonio'],
    categoryLabel: 'Fotografia Histórica',
    location: 'Praça da República / Rua Comendador Freitas, nº 22',
    eraOrYear: 'Arquivo Histórico (Século XX)',
    caption:
      'Registro histórico em preto e branco evidenciando os mesmos ornamentos ecléticos, balaustrada e numeração da fachada.',
    archivalNote: 'Fotografia de arquivo usada para comparação direta com a edificação atual.',
    motif: 'conjunto',
    identificationStatus: 'identificada',
    imageSrc: '/photos/casa_fabiao_antiga.jpg',
    imageAlt: 'Fotografia histórica da Antiga Casa Fabião em Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
    relatedLandmarkId: 'antiga-casa-fabiao',
    relatedExplorerPointId: 'exp-casa-fabiao',
    relatedComparisonId: 'comp-fabiao',
  },
  {
    id: 'plate-praca-aerea',
    plateNumber: 'Prancha 21',
    title: 'Praça da República Rio-Grandense e Obelisco (Vista Elevada)',
    category: 'ruas-pracas',
    tags: ['historicas', 'ruas-pracas', 'patrimonio', 'paisagens'],
    categoryLabel: 'Praça Histórica · P&B',
    location: 'Praça da República Rio-Grandense · Centro',
    eraOrYear: 'Pós-1935 (Obelisco do Centenário Farroupilha)',
    caption:
      'Traçado ajardinado histórico da praça central com o Obelisco inaugurado no centenário da Revolução Farroupilha (1935).',
    archivalNote: 'Fotografia feita a partir da torre da Igreja Matriz.',
    motif: 'conjunto',
    identificationStatus: 'identificada',
    imageSrc: '/photos/praca_republica_aerea_antiga.jpg',
    imageAlt: 'Vista aérea histórica da Praça da República Rio-Grandense e do Obelisco em Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
    relatedLandmarkId: 'conjunto-iphan',
    relatedExplorerPointId: 'exp-praca-republica',
  },
  {
    id: 'plate-praca-obelisco',
    plateNumber: 'Prancha 22',
    title: 'Obelisco ao Centenário Farroupilha e Igreja Matriz ao Fundo',
    category: 'ruas-pracas',
    tags: ['historicas', 'ruas-pracas', 'patrimonio', 'igrejas'],
    categoryLabel: 'Praça e Monumento',
    location: 'Praça da República Rio-Grandense',
    eraOrYear: 'Pós-1935 · Arquivo Histórico',
    caption:
      'Retrato histórico junto ao pedestal do Obelisco ao Centenário Farroupilha (1935), tendo ao fundo a balaustrada da praça e a fachada da Igreja Matriz.',
    archivalNote: 'Registro de arquivo municipal.',
    motif: 'matriz',
    identificationStatus: 'identificada',
    imageSrc: '/photos/praca_republica_obelisco_antigo.jpg',
    imageAlt: 'Retrato antigo junto ao Obelisco ao Centenário Farroupilha na Praça da República com a Matriz ao fundo',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
    objectPosition: 'object-top',
    relatedLandmarkId: 'igreja-matriz',
    relatedExplorerPointId: 'exp-praca-republica',
  },
  {
    id: 'plate-centro-panoramica-antiga',
    plateNumber: 'Prancha 23',
    title: 'Panorâmica Histórica do Centro Histórico e Palácio ao Fundo',
    category: 'historicas',
    tags: ['historicas', 'paisagens', 'ruas-pracas', 'patrimonio'],
    categoryLabel: 'Panorama Histórico',
    location: 'Núcleo Urbano Antigo · Piratini, RS',
    eraOrYear: 'Arquivo Histórico (Século XX)',
    caption:
      'Vista ampla dos telhados coloniais, quintais murados e vias antigas, com o Antigo Palácio da República visível ao topo.',
    archivalNote: 'Fotografia panorâmica histórica em preto e branco.',
    motif: 'conjunto',
    identificationStatus: 'identificada',
    imageSrc: '/photos/centro_historico_panoramica_antiga.jpg',
    imageAlt: 'Vista panorâmica histórica do Centro Histórico de Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
    relatedLandmarkId: 'conjunto-iphan',
    relatedExplorerPointId: 'exp-conjunto-iphan',
  },
  {
    id: 'plate-rua-comendador-atual',
    plateNumber: 'Prancha 24',
    title: 'Rua Comendador Freitas (Lateral da Prefeitura) e Serra do Sudeste',
    category: 'ruas-pracas',
    tags: ['atuais', 'ruas-pracas', 'arquitetura', 'paisagens'],
    categoryLabel: 'Rua Histórica · Atual',
    location: 'Rua Comendador Freitas · Centro Histórico',
    eraOrYear: 'Fotografia atual',
    caption:
      'Perspectiva do calçamento em blocos intertravados junto à fachada lateral ocre da Prefeitura Municipal descendo em direção às coxilhas da Serra do Sudeste.',
    archivalNote: 'Fotografia oficial municipal demonstrando a integração entre arquitetura pública e relevo.',
    motif: 'conjunto',
    identificationStatus: 'identificada',
    imageSrc: '/photos/rua_comendador_freitas_atual.jpg',
    imageAlt: 'Perspectiva da Rua Comendador Freitas ao lado da Prefeitura de Piratini rumo às colinas',
    photoCredit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
    relatedLandmarkId: 'prefeitura-piratini',
    relatedExplorerPointId: 'exp-prefeitura-piratini',
  },
  {
    id: 'plate-panorama-serra-atual',
    plateNumber: 'Prancha 25',
    title: 'Panorama Contemporâneo de Piratini na Serra do Sudeste',
    category: 'paisagens',
    tags: ['atuais', 'paisagens', 'patrimonio'],
    categoryLabel: 'Paisagem Urbana e Natural',
    location: 'Piratini · Serra do Sudeste, RS',
    eraOrYear: 'Fotografia atual',
    caption:
      'Vista geral da cidade inserida entre matas e colinas da Serra do Sudeste, com a Igreja Matriz coroando o espigão central.',
    archivalNote: 'Registro panorâmico oficial do município.',
    motif: 'panorama',
    identificationStatus: 'identificada',
    imageSrc: '/photos/panorama_piratini_serra_atual.jpg',
    imageAlt: 'Panorama atual de Piratini sobre as colinas da Serra do Sudeste',
    photoCredit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
    relatedLandmarkId: 'conjunto-iphan',
    relatedExplorerPointId: 'exp-conjunto-iphan',
  },
  {
    id: 'plate-parque-bica',
    plateNumber: 'Prancha 26',
    title: 'Parque da Bica / Fonte dos Pinheiros ("A Bica")',
    category: 'paisagens',
    tags: ['atuais', 'paisagens', 'patrimonio'],
    categoryLabel: 'Fonte Histórica · Paisagem',
    location: 'Rua Fonte dos Pinheiros · Parque da Bica',
    eraOrYear: 'Origem no séc. XIX · Fotografia atual',
    caption:
      'Espelho d’água emoldurado por muros de pedra, pinheiros e encosta rochosa na fonte pública mais antiga da cidade.',
    archivalNote: 'Fotografia oficial da área histórica e de lazer municipal.',
    motif: 'coxilhas',
    identificationStatus: 'identificada',
    imageSrc: '/photos/parque_da_bica_atual.jpg',
    imageAlt: 'Parque da Bica e Fonte dos Pinheiros em Piratini',
    photoCredit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
    relatedLandmarkId: 'parque-da-bica',
    relatedExplorerPointId: 'exp-parque-bica',
  },
  {
    id: 'plate-coxilhas-antiga',
    plateNumber: 'Prancha 27',
    title: 'Coxilhas e Arredores Históricos de Piratini',
    category: 'paisagens',
    tags: ['historicas', 'paisagens'],
    categoryLabel: 'Paisagem Histórica',
    location: 'Entorno rural e núcleo urbano ao horizonte · Piratini, RS',
    eraOrYear: 'Arquivo Histórico',
    caption:
      'Campos ondulados nos arredores da vila antiga com as torres da Igreja Matriz visíveis sobre a linha do horizonte.',
    archivalNote: 'Registro antigo demonstrando a relação entre os campos pastoris e o núcleo urbano.',
    motif: 'coxilhas',
    identificationStatus: 'identificada',
    imageSrc: '/photos/coxilhas_piratini_antiga.jpg',
    imageAlt: 'Vista histórica dos campos ao redor de Piratini com a Matriz ao fundo',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
    relatedLandmarkId: 'conjunto-iphan',
    relatedExplorerPointId: 'exp-coxilhas-estancias',
  },
  {
    id: 'plate-entardecer-serra',
    plateNumber: 'Prancha 28',
    title: 'Entardecer na Serra do Sudeste em Piratini',
    category: 'paisagens',
    tags: ['atuais', 'paisagens'],
    categoryLabel: 'Paisagem · Serra do Sudeste',
    location: 'Horizonte da Serra do Sudeste · Piratini, RS',
    eraOrYear: 'Fotografia atual',
    caption:
      'Pôr do sol sobre a silhueta das serras e coxilhas que cercam a primeira capital farroupilha.',
    archivalNote: 'Fotografia atmosférica pertencente ao acervo municipal atual.',
    motif: 'coxilhas',
    identificationStatus: 'identificada',
    imageSrc: '/photos/serra_sudeste_entardecer.jpg',
    imageAlt: 'Entardecer sobre as colinas da Serra do Sudeste em Piratini',
    photoCredit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
    relatedExplorerPointId: 'exp-coxilhas-estancias',
  },
  {
    id: 'plate-cavaleiros-tradicao',
    plateNumber: 'Prancha 29',
    title: 'Cavaleiros Pilchados no Centro Histórico de Piratini',
    category: 'cultura',
    tags: ['historicas', 'cultura', 'ruas-pracas'],
    categoryLabel: 'Cultura e Tradições',
    location: 'Centro Histórico · Piratini, RS',
    eraOrYear: 'Arquivo Histórico',
    caption:
      'Três cavaleiros em indumentária gaúcha tradicional diante de casario oitocentista com janelas em guilhotina e arco abatido.',
    archivalNote: 'Testemunho histórico da continuidade da cultura campeira nas ruas centrais.',
    motif: 'tradicao',
    identificationStatus: 'identificada',
    imageSrc: '/photos/cavaleiros_tradicao_antiga.jpg',
    imageAlt: 'Cavaleiros gaúchos em frente a prédio histórico em Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
    relatedExplorerPointId: 'exp-semana-farroupilha',
  },
  {
    id: 'plate-condecoracoes-bento',
    plateNumber: 'Prancha 30',
    title: 'Condecorações Históricas de Bento Gonçalves da Silva',
    category: 'museus',
    tags: ['historicas', 'museus', 'patrimonio', 'cultura'],
    categoryLabel: 'Acervo Museológico',
    location: 'Acervo Museológico em Piratini, RS',
    eraOrYear: 'Século XIX (acervo catalogado nº 0153)',
    caption:
      'Duas condecorações metálicas expostas com identificação em relevo "Bento Gonçalves" no acervo histórico farroupilha.',
    archivalNote: 'Registro de catalogação museológica em Piratini.',
    motif: 'museu',
    identificationStatus: 'identificada',
    imageSrc: '/photos/acervo_condecoracoes_bento.jpg',
    imageAlt: 'Condecorações históricas pertencentes a Bento Gonçalves em Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini / Coleção Museológica',
    relatedLandmarkId: 'museu-farroupilha',
    relatedExplorerPointId: 'exp-museu-farroupilha',
  },
  {
    id: 'plate-tigela-republica',
    plateNumber: 'Prancha 31',
    title: 'Tigela Comemorativa da República Rio-Grandense (20 de Setembro)',
    category: 'museus',
    tags: ['historicas', 'museus', 'cultura'],
    categoryLabel: 'Acervo Museológico',
    location: 'Acervo Museológico em Piratini, RS',
    eraOrYear: 'Acervo catalogado nº 0157',
    caption:
      'Peça em porcelana ostentando as bandeiras e o dístico "República Rio-Grandense · 20 de Setembro de 1835 · Liberdade, Igualdade, Humanidade".',
    archivalNote: 'Peça de memória farroupilha preservada em coleção museológica local.',
    motif: 'museu',
    identificationStatus: 'identificada',
    imageSrc: '/photos/acervo_tigela_republica_1835.jpg',
    imageAlt: 'Tigela comemorativa da República Rio-Grandense no acervo de Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini / Coleção Museológica',
    relatedLandmarkId: 'museu-farroupilha',
    relatedExplorerPointId: 'exp-museu-farroupilha',
  },
  {
    id: 'plate-bandeira-farroupilha',
    plateNumber: 'Prancha 32',
    title: 'Bandeira Farroupilha — Museu Histórico Municipal Barbosa Lessa',
    category: 'museus',
    tags: ['atuais', 'museus', 'patrimonio', 'cultura'],
    categoryLabel: 'Acervo e Memória',
    location: 'Museu Municipal Barbosa Lessa · Av. Gomes Jardim, nº 104',
    eraOrYear: 'Fotografia atual do acervo',
    caption:
      'Exemplar da bandeira tricolor da República Rio-Grandense exposto no Antigo Palácio da República em Piratini.',
    archivalNote: 'Fotografia autêntica do acervo exposto no Museu Barbosa Lessa.',
    motif: 'tradicao',
    identificationStatus: 'identificada',
    imageSrc: '/photos/bandeira_farroupilha_piratini.jpg',
    imageAlt: 'Bandeira Farroupilha no Museu Histórico Municipal Barbosa Lessa em Piratini',
    photoCredit: 'Erasmo de Havilland / Wikimedia Commons (CC BY-SA 4.0)',
    relatedLandmarkId: 'palacio-republica',
    relatedExplorerPointId: 'exp-palacio-republica',
  },
  {
    id: 'plate-termo-bento-1837',
    plateNumber: 'Prancha 33',
    title: 'Termo de Juramento de Bento Gonçalves como Presidente (1837)',
    category: 'historicas',
    tags: ['historicas', 'patrimonio', 'museus'],
    categoryLabel: 'Documento Primário · 1837',
    location: 'Câmara Municipal de Piratini · 16 de dezembro de 1837',
    eraOrYear: '16 de dezembro de 1837',
    caption:
      'Ata manuscrita da posse de Bento Gonçalves da Silva na Câmara de Piratini, firmada com sua assinatura autógrafa.',
    archivalNote: 'Documento primário da instalação institucional da República Rio-Grandense em Piratini.',
    motif: 'palacio',
    identificationStatus: 'identificada',
    imageSrc: '/photos/termo_juramento_bento_1837.jpg',
    imageAlt: 'Manuscrito histórico do juramento de Bento Gonçalves em Piratini em 16 de dezembro de 1837',
    photoCredit: 'Acervo Histórico Municipal de Piratini · Domínio Público',
    relatedLandmarkId: 'palacio-republica',
    relatedExplorerPointId: 'exp-palacio-republica',
  },
  {
    id: 'plate-jornal-o-povo',
    plateNumber: 'Prancha 34',
    title: 'Jornal O Povo — 1ª Edição Impressa em Piratini (1838)',
    category: 'historicas',
    tags: ['historicas', 'patrimonio', 'museus'],
    categoryLabel: 'Imprensa Farroupilha · 1838',
    location: 'Casa de Garibaldi · Rua Bento Gonçalves, nº 182',
    eraOrYear: '1º de setembro de 1838',
    caption:
      'Primeira edição do periódico oficial da República Rio-Grandense, redigido por Luigi Rossetti e impresso em Piratini.',
    archivalNote: 'Documento histórico em domínio público referente à imprensa farroupilha.',
    motif: 'garibaldi',
    identificationStatus: 'identificada',
    imageSrc: '/photos/jornal_o_povo_piratini.jpg',
    imageAlt: 'Primeira edição do jornal O Povo impresso em Piratini em 1838',
    photoCredit: 'Registro Histórico · Jornal O Povo (1838) · Domínio Público',
    relatedLandmarkId: 'casa-garibaldi',
    relatedExplorerPointId: 'exp-casa-garibaldi',
  },
  {
    id: 'plate-general-neto',
    plateNumber: 'Prancha 35',
    title: 'General Antônio de Sousa Neto (Proclamador da República)',
    category: 'historicas',
    tags: ['historicas', 'cultura', 'museus'],
    categoryLabel: 'Iconografia Farroupilha',
    location: 'Museu Júlio de Castilhos (Referência à história de Piratini)',
    eraOrYear: 'Século XIX (Óleo de Azevedo Dutra)',
    caption:
      'Retrato histórico do proclamador da República Rio-Grandense após a Batalha do Seival, que residiu em Piratini.',
    archivalNote: 'Obra pictórica histórica em domínio público.',
    motif: 'tradicao',
    identificationStatus: 'identificada',
    imageSrc: '/photos/general_antonio_souza_neto.jpg',
    imageAlt: 'Retrato do General Antônio de Sousa Neto por Azevedo Dutra',
    photoCredit: 'Azevedo Dutra · Museu Júlio de Castilhos / Wikimedia Commons · Domínio Público',
    objectPosition: 'object-top',
  },
  {
    id: 'plate-alegoria-farroupilha',
    plateNumber: 'Prancha 36',
    title: 'Alegoria da República Rio-Grandense (Aquarela Histórica)',
    category: 'historicas',
    tags: ['historicas', 'cultura', 'museus'],
    categoryLabel: 'Iconografia Farroupilha',
    location: 'Museu Júlio de Castilhos (Memória de Piratini)',
    eraOrYear: 'Século XIX (Pe. Hildebrando de Freitas Pedroso)',
    caption:
      'Aquarela alegórica listando os feitos republicanos, o brasão de armas e o ingresso do governo em Piratini em novembro de 1836.',
    archivalNote: 'Documento iconográfico em domínio público; cita textualmente "Piratinim Novembro 6 de 36".',
    motif: 'tradicao',
    identificationStatus: 'identificada',
    imageSrc: '/photos/alegoria_farroupilha_aquarela.jpg',
    imageAlt: 'Aquarela histórica Alegoria Farroupilha por Padre Hildebrando de Freitas Pedroso',
    photoCredit: 'Pe. Hildebrando de Freitas Pedroso · Museu Júlio de Castilhos / Wikimedia Commons · Domínio Público',
  },
  {
    id: 'plate-rua-noturna-atual',
    plateNumber: 'Prancha 37',
    title: 'Gradil Colonial e Via Histórica à Noite',
    category: 'ruas-pracas',
    tags: ['atuais', 'ruas-pracas', 'arquitetura'],
    categoryLabel: 'Detalhe Urbano · Atual',
    location: 'Centro Histórico · Piratini, RS',
    eraOrYear: 'Fotografia atual',
    caption:
      'Detalhe de gradil de ferro trabalhado junto às fachadas do núcleo histórico iluminado à noite.',
    archivalNote: 'Fotografia atmosférica do Centro Histórico municipal.',
    motif: 'conjunto',
    identificationStatus: 'em-identificacao',
    imageSrc: '/photos/rua_historica_noturna_atual.jpg',
    imageAlt: 'Detalhe de gradil e rua do Centro Histórico de Piratini à noite',
    photoCredit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
    relatedLandmarkId: 'conjunto-iphan',
    relatedExplorerPointId: 'exp-conjunto-iphan',
  },
  {
    id: 'plate-sobrado-esquina-identificacao',
    plateNumber: 'Prancha 38',
    title: 'Sobrado Oitocentista de Esquina com Escadaria Lateral',
    category: 'sobrados',
    tags: ['historicas', 'sobrados', 'arquitetura'],
    categoryLabel: 'Sobrado · Em identificação',
    location: 'Centro Histórico · Piratini, RS (endereço específico em verificação)',
    eraOrYear: 'Arquivo Histórico (Ano e identificação do imóvel pendentes)',
    caption:
      'Sobrado histórico de dois pavimentos em esquina, com medalhão circular entre as janelas, bandeiras trabalhadas e escadaria lateral.',
    archivalNote:
      'Imagem autêntica de Piratini mantida com identificação do prédio pendente até confirmação em ficha cadastral do IPHAN/IPHAE.',
    motif: 'palacio',
    identificationStatus: 'em-identificacao',
    imageSrc: '/photos/sobrado_esquina_medalhao_antigo.jpg',
    imageAlt: 'Fotografia histórica de sobrado oitocentista de esquina em Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
    relatedLandmarkId: 'conjunto-iphan',
  },
  {
    id: 'plate-sobrado-acoteia-identificacao',
    plateNumber: 'Prancha 39',
    title: 'Sobrado Histórico com Açoteia e Gradil de Ferro',
    category: 'sobrados',
    tags: ['historicas', 'sobrados', 'arquitetura'],
    categoryLabel: 'Sobrado · Em identificação',
    location: 'Centro Histórico · Piratini, RS (endereço específico em verificação)',
    eraOrYear: 'Arquivo Histórico (Ano e identificação do imóvel pendentes)',
    caption:
      'Edificação sobradada com terraço em açoteia, pilares de alvenaria e calçamento antigo de lajes de pedra.',
    archivalNote:
      'Registro histórico autêntico sem legenda original; permanece em identificação documental.',
    motif: 'palacio',
    identificationStatus: 'em-identificacao',
    imageSrc: '/photos/sobrado_acoteia_historico.jpg',
    imageAlt: 'Fotografia histórica de sobrado com açoteia e gradil de ferro em Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
    relatedLandmarkId: 'conjunto-iphan',
  },
  {
    id: 'plate-casa-terrea-identificacao',
    plateNumber: 'Prancha 40',
    title: 'Casa Térrea Colonial de Seis Vãos',
    category: 'arquitetura',
    tags: ['historicas', 'arquitetura'],
    categoryLabel: 'Arquitetura · Em identificação',
    location: 'Piratini, RS (endereço específico em verificação)',
    eraOrYear: 'Arquivo Histórico (Datação e endereço pendentes)',
    caption:
      'Residência térrea luso-brasileira de portas centrais geminadas e telhado tradicional em telha cerâmica.',
    archivalNote:
      'Fotografia histórica autêntica de Piratini aguardando identificação cadastral do imóvel.',
    motif: 'garibaldi',
    identificationStatus: 'em-identificacao',
    imageSrc: '/photos/casa_terrea_colonial_antiga.jpg',
    imageAlt: 'Fotografia histórica de casa térrea colonial em Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
    relatedLandmarkId: 'conjunto-iphan',
  },
  {
    id: 'plate-grupo-escolar-identificacao',
    plateNumber: 'Prancha 41',
    title: 'Edifício Escolar Histórico de Piratini',
    category: 'historicas',
    tags: ['historicas', 'arquitetura', 'patrimonio'],
    categoryLabel: 'Edifício Público · Em identificação',
    location: 'Piratini, RS (identificação institucional em confirmação)',
    eraOrYear: 'Arquivo Histórico (Século XX)',
    caption:
      'Edifício escolar de dois pavimentos com pórtico neoclássico triangular e amplos conjuntos de janelas.',
    archivalNote:
      'Registro histórico autêntico do acervo municipal, mantido em identificação até confirmação do nome oficial da época.',
    motif: 'conjunto',
    identificationStatus: 'em-identificacao',
    imageSrc: '/photos/grupo_escolar_historico_piratini.jpg',
    imageAlt: 'Fotografia histórica de edifício escolar em Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
  },
  {
    id: 'plate-matriz-lateral-atual',
    plateNumber: 'Prancha 42',
    title: 'Igreja Matriz Nossa Senhora da Conceição (Perspectiva Lateral)',
    category: 'igrejas',
    tags: ['atuais', 'igrejas', 'arquitetura', 'patrimonio'],
    categoryLabel: 'Igreja · Atual',
    location: 'Praça da República Rio-Grandense · Centro Histórico',
    eraOrYear: 'Fotografia atual',
    caption:
      'Vista lateral contemporânea evidenciando a nave principal, o corpo da torre sineira e a implantação elevada sobre a praça.',
    archivalNote:
      'Fotografia oficial da Prefeitura Municipal de Piratini registrando o conjunto lateral da Matriz.',
    motif: 'matriz',
    identificationStatus: 'identificada',
    imageSrc: '/photos/igreja_matriz_lateral_atual.jpg',
    imageAlt: 'Perspectiva lateral atual da Igreja Matriz Nossa Senhora da Conceição em Piratini',
    photoCredit: 'Prefeitura Municipal de Piratini (Acervo Oficial)',
    relatedLandmarkId: 'igreja-matriz',
    relatedExplorerPointId: 'exp-igreja-matriz',
  },
];

export const CULTURAL_TRADITIONS: CulturalTradition[] = [
  {
    id: 'semana-farroupilha',
    index: '01',
    title: 'Semana Farroupilha e Tradição Campeira',
    origin: 'Memória Cívica · Setembro',
    description:
      'Reconhecida como Capital Símbolo do Rio Grande do Sul em datas magnas como o 20 de Setembro, Piratini vivencia cavalgadas, desfiles, tertúlias e apresentações tradicionais que renovam o vínculo com a história farroupilha.',
    highlights: [
      'Cavalgadas e desfiles tradicionalistas pelo centro histórico',
      'Tertúlias, chula, música regional e cultos à memória farrapa',
      'Mobilização de piquetes, CTGs e comunidade local',
    ],
    motif: 'tradicao',
    imageSrc: '/photos/cavaleiros_tradicao_antiga.jpg',
    imageAlt:
      'Cavaleiros gaúchos pilchados diante de casario histórico em Piratini, RS',
    photoCredit:
      'Acervo Histórico Municipal de Piratini · Tradição campeira no Centro Histórico',
  },
  {
    id: 'festa-do-divino',
    index: '02',
    title: 'Festa do Divino Espírito Santo',
    origin: 'Herança Luso-Açoriana · Calendário Religioso',
    description:
      'Uma das expressões mais antigas e significativas da religiosidade popular piratiniense, preservando rituais, novenas, procissões e encontros comunitários trazidos pelos primeiros povoadores açorianos.',
    highlights: [
      'Tradição secular ligada aos colonizadores das Ilhas dos Açores',
      'Novenas, procissões e celebrações na Igreja Matriz',
      'Integração entre gerações e hospitalidade comunitária',
    ],
    motif: 'matriz',
    imageSrc: '/photos/igreja_matriz_noturna_paisagem.jpg',
    imageAlt:
      'Igreja Matriz Nossa Senhora da Conceição iluminada à noite sobre Piratini, palco das celebrações do Divino',
    photoCredit:
      'Igreja Matriz · Foto: Prefeitura Municipal de Piratini (Acervo Oficial)',
  },
  {
    id: 'campo-gastronomia',
    index: '03',
    title: 'Vida Rural, Culinária e Artesanato',
    origin: 'Serra do Sudeste · Saberes Locais',
    description:
      'Nas estâncias e propriedades rurais do município, o cotidiano campeiro preserva a culinária típica — como o churrasco de chão e pratos tradicionais do campo — além do trabalho artesanal em lã e couro.',
    highlights: [
      'Culinária campeira enraizada nas estâncias da região',
      'Artesanato tradicional em lã ovina e couro',
      'Paisagem característica das coxilhas da Serra do Sudeste',
    ],
    motif: 'coxilhas',
    imageSrc: '/photos/serra_sudeste_entardecer.jpg',
    imageAlt:
      'Entardecer sobre as colinas e coxilhas da Serra do Sudeste em Piratini',
    photoCredit:
      'Serra do Sudeste · Foto: Prefeitura Municipal de Piratini (Acervo Oficial)',
  },
];

export const WALKING_ITINERARY: ItineraryStop[] = [
  {
    step: '01',
    title: 'Praça da República Rio-Grandense, Prefeitura e Igreja Matriz',
    context: 'Ponto de partida no coração histórico',
    focus: 'Contexto do povoamento inicial, celebração do primeiro Te Deum da República e antiga Casa da Câmara (1858).',
  },
  {
    step: '02',
    title: 'Antigo Palácio da República Rio-Grandense',
    context: 'Av. Gomes Jardim, nº 104 · Sobrado de 1826',
    focus: 'Sede do governo farroupilha entre 1836 e 1842 e atual Museu Municipal Barbosa Lessa.',
  },
  {
    step: '03',
    title: 'Casa de Garibaldi e Sobrado da Dorada',
    context: 'Ruas Bento Gonçalves e General Neto',
    focus: 'Imprensa revolucionária d’O Povo (1838) e fachada oitocentista com azulejos portugueses (1830).',
  },
  {
    step: '04',
    title: 'Museu Histórico Farroupilha e Parque da Bica',
    context: 'Rua Coronel Manoel Pedroso, nº 77 e Rua Fonte dos Pinheiros',
    focus: 'Antigo Ministério da Guerra (1819) com acervo gratuito da Sedac-RS e a fonte histórica da Bica.',
  },
];

// =============================================================================
// ETAPA 2 — PIRATINI ALÉM DO TEMPO (LINHA DO TEMPO INTERATIVA)
// =============================================================================

export const TIMELINE_PERIODS: TimelinePeriod[] = [
  {
    id: 'periodo-1789',
    yearLabel: '1789',
    eraTitle: 'Fundação Luso-Açoriana',
    context:
      'Concessão de terras a casais oriundos das Ilhas dos Açores na Serra do Sudeste, lançando as bases urbanas, religiosas e rurais de Piratini.',
    events: [
      'Assentamento inicial de famílias luso-açorianas em 1789.',
      'Estruturação das primeiras estâncias e do núcleo devocional ao redor da capela original.',
    ],
    characters: [
      {
        id: 'casais-acorianos',
        name: 'Casais Povoadores dos Açores',
        role: 'Primeiros colonizadores documentados',
        connectionToPiratini:
          'Introduziram tradições religiosas como a Festa do Divino Espírito Santo e a arquitetura luso-brasileira.',
      },
    ],
    relatedLandmarkIds: ['igreja-matriz', 'parque-da-bica', 'conjunto-iphan'],
    stories:
      'A partir de 1789, a convivência entre a herança açoriana e a economia pastoril das coxilhas moldou os costumes e o traçado que sobrevivem no centro antigo.',
    frameMotif: 'panorama',
    frameCaption: 'Campos históricos e horizonte da vila antiga de Piratini com a Matriz ao fundo.',
    imageSrc: '/photos/coxilhas_piratini_antiga.jpg',
    imageAlt: 'Vista histórica dos campos e coxilhas ao redor de Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
  },
  {
    id: 'periodo-1811-1830',
    yearLabel: '1811 — 1830',
    eraTitle: 'Consolidação Urbana e Emancipação',
    context:
      'Construção dos edifícios-chave que definiriam a cidade — Igreja Matriz (1811–1814), Solar dos Meirelles (1819), Sobrado do Governo (1826) e Sobrado da Dorada (1830) — culminando na criação do município em 15 de dezembro de 1830.',
    events: [
      '1811–1814: Edificação da Igreja Matriz Nossa Senhora da Conceição na praça central.',
      '1819: Construção do sobrado do Cap. Manuel Gonçalves Meirelles na Rua Coronel Manoel Pedroso, nº 77.',
      '1826: Construção do sobrado de Manuel Jacinto Dias (futuro Palácio da República).',
      '1830: Construção do Sobrado da Dorada e emancipação da vila em 15 de dezembro de 1830.',
    ],
    characters: [
      {
        id: 'vicente-lucas-oliveira',
        name: 'Vicente Lucas de Oliveira',
        role: 'Primeiro Presidente da Câmara de Piratini (1832–1840)',
        connectionToPiratini:
          'Presidiu a Câmara que formalizou a emancipação administrativa e a adesão institucional à República Rio-Grandense.',
      },
    ],
    relatedLandmarkIds: ['igreja-matriz', 'museu-farroupilha', 'palacio-republica', 'sobrado-dorada'],
    stories:
      'Quando Piratini alcançou autonomia municipal em dezembro de 1830, já possuía sobrados e templos que se tornariam palco de acontecimentos decisivos do sul do Brasil.',
    frameMotif: 'matriz',
    frameCaption: 'Registro histórico em preto e branco da Igreja Matriz Nossa Senhora da Conceição.',
    imageSrc: '/photos/igreja_matriz_antiga.jpg',
    imageAlt: 'Fotografia histórica da Igreja Matriz Nossa Senhora da Conceição em Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
  },
  {
    id: 'periodo-1836-1842',
    yearLabel: '1836 — 1842',
    eraTitle: 'Primeira Capital da República Rio-Grandense',
    context:
      'Após a Batalha do Seival e a proclamação republicana em setembro de 1836, Piratini assume o comando político, militar e ministerial do movimento farroupilha até julho de 1842.',
    events: [
      'Setembro e novembro de 1836: Instalação oficial da primeira capital da República Rio-Grandense em Piratini.',
      '16 de dezembro de 1837: Bento Gonçalves presta juramento na Câmara de Piratini como Presidente da República.',
      'Celebração do primeiro Te Deum na Igreja Matriz e despacho presidencial no Palácio da República (sobrado de 1826).',
    ],
    characters: [
      {
        id: 'bento-goncalves',
        name: 'Bento Gonçalves da Silva',
        role: 'Presidente da República Rio-Grandense',
        connectionToPiratini:
          'Despachou no Antigo Palácio da República em Piratini, conduzindo a administração e a estratégia farroupilha.',
        imageSrc: '/photos/bento_goncalves_litran.jpg',
        imageAlt: 'Retrato histórico de Bento Gonçalves da Silva por Guilherme Litran',
        photoCredit: 'Guilherme Litran · Museu Júlio de Castilhos · Domínio Público',
      },
      {
        id: 'antonio-souza-neto',
        name: 'General Antônio de Sousa Neto',
        role: 'Proclamador da República Rio-Grandense',
        connectionToPiratini:
          'Comandante em chefe no Seival que proclamou a República e manteve residência na Rua Bento Gonçalves / Av. Gomes Jardim em Piratini.',
        imageSrc: '/photos/general_antonio_souza_neto.jpg',
        imageAlt: 'Retrato histórico do General Antônio de Sousa Neto por Azevedo Dutra',
        photoCredit: 'Azevedo Dutra · Museu Júlio de Castilhos · Domínio Público',
      },
      {
        id: 'caetana-garcia',
        name: 'Caetana Francisca Garcia',
        role: 'Esposa de Bento Gonçalves',
        connectionToPiratini:
          'Objetos pessoais e livros de oração de Caetana integram hoje o acervo preservado no Museu Histórico Farroupilha.',
      },
    ],
    relatedLandmarkIds: ['palacio-republica', 'museu-farroupilha', 'igreja-matriz'],
    stories:
      'Durante quase seis anos, uma vila serrana tornou-se a sede da única experiência republicana implantada no Brasil antes de 1889.',
    frameMotif: 'palacio',
    frameCaption:
      'Obra histórica “Proclamação da República Piratini”, de Antônio Parreiras (1915) — pintura de acervo histórico.',
    imageSrc: '/photos/proclamacao_republica_piratini_1915.jpg',
    imageAlt: 'Pintura histórica Proclamação da República Piratini, de Antônio Parreiras (1915)',
    photoCredit: 'Antônio Parreiras (1915) · Acervo histórico · Domínio Público',
  },
  {
    id: 'periodo-1838',
    yearLabel: '1838',
    eraTitle: 'A Imprensa Republicana d’O Povo',
    context:
      'Em 1º de setembro de 1838 passa a circular em Piratini o periódico oficial O Povo, impresso na Tipografia Republicana Rio-Grandense.',
    events: [
      '1º de setembro de 1838: Lançamento do primeiro número do jornal O Povo em Piratini.',
      'Instalação da redação e das oficinas tipográficas na atual Casa de Garibaldi, na Rua Bento Gonçalves.',
    ],
    characters: [
      {
        id: 'luigi-rossetti',
        name: 'Luigi Rossetti',
        role: 'Primeiro redator do jornal O Povo',
        connectionToPiratini:
          'Intelectual italiano ligado aos ideais da Jovem Itália, residiu com Giuseppe Garibaldi em Piratini.',
      },
      {
        id: 'giuseppe-garibaldi',
        name: 'Giuseppe Garibaldi',
        role: 'Revolucionário e combatente farroupilha',
        connectionToPiratini:
          'Morou na edificação hoje tombada como Casa de Garibaldi, na Rua Bento Gonçalves, nº 182.',
      },
      {
        id: 'domingos-almeida',
        name: 'Domingos José de Almeida',
        role: 'Ministro da Fazenda da República Rio-Grandense',
        connectionToPiratini:
          'Viabilizou financeiramente a aquisição da tipografia em Montevidéu para a imprensa republicana em Piratini.',
      },
    ],
    relatedLandmarkIds: ['casa-garibaldi', 'museu-farroupilha'],
    stories:
      'De uma singela casa térrea colonial partiram os exemplares impressos que difundiram os decretos, debates políticos e textos literários dos farroupilhas.',
    frameMotif: 'garibaldi',
    frameCaption: 'Cópia da 1ª edição do jornal O Povo, impresso em Piratini em 1º de setembro de 1838.',
    imageSrc: '/photos/jornal_o_povo_piratini.jpg',
    imageAlt: 'Cópia da primeira edição do jornal O Povo impresso em Piratini em 1838',
    photoCredit: 'Registro histórico · Jornal O Povo (1838) · Domínio Público',
  },
  {
    id: 'periodo-1941-1953',
    yearLabel: '1941 — 1986',
    eraTitle: 'Tombamentos e Salvaguarda Patrimonial',
    context:
      'Consolidação institucional da preservação histórica: tombamento da Casa de Garibaldi pelo IPHAN (1941), criação do Museu Histórico Farroupilha (1953) e tombamentos estaduais do IPHAE (1984–1986).',
    events: [
      '1941: Inscrição nº 179 da Casa de Garibaldi no Livro do Tombo Histórico do IPHAN.',
      '11 de fevereiro de 1953: Decreto nº 3.858 cria o Museu Histórico Farroupilha na Rua Coronel Manoel Pedroso, nº 77.',
      '1984–1986: IPHAE tomba a Ponte do Império, o Sobrado da Dorada, o Teatro Sete de Abril e a Moradia de Egydio Rosa.',
    ],
    characters: [
      {
        id: 'barbosa-lessa',
        name: 'Luiz Carlos Barbosa Lessa (1929–2002)',
        role: 'Escritor, folclorista e historiador piratiniense',
        connectionToPiratini:
          'Nascido em Piratini e coidealizador do Movimento Tradicionalista Gaúcho (MTG), dá nome ao Museu Histórico Municipal.',
      },
    ],
    relatedLandmarkIds: ['museu-farroupilha', 'casa-garibaldi', 'palacio-republica', 'sobrado-dorada', 'ponte-do-imperio'],
    stories:
      'O século XX transformou os antigos edifícios do governo farroupilha e do período imperial em patrimônio protegido e museus abertos à comunidade.',
    frameMotif: 'garibaldi',
    frameCaption: 'Casa de Garibaldi — primeiro bem individual tombado pelo IPHAN em Piratini (1941).',
    imageSrc: '/photos/casa_garibaldi_antiga.jpg',
    imageAlt: 'Fotografia histórica da Casa de Garibaldi em Piratini, tombada pelo IPHAN em 1941',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
  },
  {
    id: 'periodo-atualidade',
    yearLabel: 'Atualidade',
    eraTitle: 'Capital Símbolo do Rio Grande do Sul',
    context:
      'Conjunto histórico e urbanístico tombado pelo IPHAN e consagração legal de Piratini como Capital Símbolo do Estado em todo 20 de setembro (Lei Estadual nº 16.290, de maio de 2025).',
    events: [
      'Maio de 2025: Sancionada a Lei Estadual nº 16.290 oficializando Piratini como Capital Símbolo do RS no Dia do Gaúcho (20 de setembro).',
      'Preservação contínua do núcleo urbano histórico (1,72 km²) e fortalecimento do turismo cultural e rural.',
    ],
    characters: [
      {
        id: 'comunidade-piratiniense',
        name: 'Comunidade, Pesquisadores e Tradicionalistas',
        role: 'Guardiões contemporâneos da memória',
        connectionToPiratini:
          'Mantêm vivas a Semana Farroupilha, a Festa do Divino Espírito Santo e a preservação do patrimônio material.',
      },
    ],
    relatedLandmarkIds: ['conjunto-iphan', 'palacio-republica', 'prefeitura-piratini', 'igreja-matriz'],
    stories:
      'A cidade mantém viva a memória oitocentista sem perder sua identidade acolhedora, unindo pesquisa histórica, cultura campeira e preservação patrimonial.',
    frameMotif: 'conjunto',
    frameCaption: 'Bandeira Farroupilha preservada no Museu Histórico Municipal Barbosa Lessa, em Piratini.',
    imageSrc: '/photos/bandeira_farroupilha_piratini.jpg',
    imageAlt: 'Bandeira Farroupilha no Museu Histórico Municipal Barbosa Lessa em Piratini',
    photoCredit: 'Erasmo de Havilland / Wikimedia Commons (CC BY-SA 4.0)',
  },
];

// =============================================================================
// ETAPA 2 & COMPLEMENTO — PIRATINI: ONTEM E HOJE (COMPARADOR DESLIZANTE)
// =============================================================================

export const ONTEM_HOJE_COMPARISONS: OntemHojeComparison[] = [
  {
    id: 'comp-palacio',
    landmarkId: 'palacio-republica',
    title: 'Antigo Palácio da República Rio-Grandense',
    location: 'Av. Gomes Jardim, nº 104 — Centro Histórico, Piratini — RS',
    yesterdayYear: 'Construção: 1826 · Arquivo Histórico Municipal',
    yesterdayContext:
      'Sobrado oitocentista erguido por Manuel Jacinto Dias, registrado em fotografia antiga antes da urbanização contemporânea do entorno.',
    yesterdayImageSrc: '/photos/palacio_republica_antigo.jpg',
    yesterdayImageAlt:
      'Fotografia histórica em preto e branco da fachada externa do Antigo Palácio da República em Piratini',
    yesterdayPhotoCredit: 'Ontem · Acervo Histórico Municipal de Piratini',
    todayYear: 'Atualidade · Museu Histórico Municipal Barbosa Lessa',
    todayContext:
      'Mesma esquina da Av. Gomes Jardim com a Rua 24 de Maio preservada no conjunto urbano tombado pelo IPHAN, com iluminação monumental.',
    todayImageSrc: '/photos/palacio_republica_atual_noturno.jpg',
    todayImageAlt:
      'Fachada externa atual iluminada do Antigo Palácio da República Rio-Grandense em Piratini',
    todayPhotoCredit: 'Hoje · Prefeitura Municipal de Piratini (Acervo Oficial)',
    motif: 'palacio',
    archivalStatusNote:
      'Comparação direta de fachada externa no mesmo ângulo entre fotografia antiga de arquivo e registro atual oficial.',
  },
  {
    id: 'comp-matriz',
    landmarkId: 'igreja-matriz',
    title: 'Igreja Matriz Nossa Senhora da Conceição',
    location: 'Praça da República Rio-Grandense — Centro, Piratini — RS',
    yesterdayYear: 'Raízes em 1811–1814 · Arquivo Histórico',
    yesterdayContext:
      'Templo da antiga Praça das Alegrias onde se celebrou o primeiro Te Deum pela República Rio-Grandense, em chapa antiga em preto e branco.',
    yesterdayImageSrc: '/photos/igreja_matriz_antiga.jpg',
    yesterdayImageAlt:
      'Fotografia histórica em preto e branco da fachada da Igreja Matriz Nossa Senhora da Conceição em Piratini',
    yesterdayPhotoCredit: 'Ontem · Acervo Histórico Municipal de Piratini',
    todayYear: 'Atualidade · Praça da República Rio-Grandense',
    todayContext:
      'Marco central da religiosidade açoriana e da paisagem urbana histórica, mantendo torres, óculo e escadaria intactos.',
    todayImageSrc: '/photos/igreja_matriz_piratini.jpg',
    todayImageAlt:
      'Fachada atual da Igreja Matriz Nossa Senhora da Conceição em Piratini, RS',
    todayPhotoCredit:
      'Hoje · Foto: Douglas Dutra / Wikimedia Commons (CC BY-SA 3.0)',
    motif: 'matriz',
    archivalStatusNote:
      'Pareamento fotográfico verificado entre chapa histórica municipal e fotografia contemporânea no mesmo ângulo frontal-esquerdo.',
  },
  {
    id: 'comp-prefeitura',
    landmarkId: 'prefeitura-piratini',
    title: 'Prefeitura Municipal de Piratini (Casa da Câmara)',
    location: 'Rua Comendador Freitas, nº 255 — Centro, Piratini — RS',
    yesterdayYear: 'Casa da Câmara (1858) · Remodelação de 1934',
    yesterdayContext:
      'Registro histórico em preto e branco da Rua Comendador Freitas ainda em piso natural, logo após a remodelação eclética de 1934.',
    yesterdayImageSrc: '/photos/prefeitura_piratini_antiga.jpg',
    yesterdayImageAlt:
      'Fotografia histórica em preto e branco da Prefeitura Municipal de Piratini',
    yesterdayPhotoCredit: 'Ontem · Acervo Histórico Municipal de Piratini',
    todayYear: 'Atualidade · Sede do Executivo Municipal',
    todayContext:
      'Esquina da Rua Comendador Freitas com a Rua 3 de Outubro restaurada, mantendo frontão, relevos e calçamento em paralelepípedos.',
    todayImageSrc: '/photos/prefeitura_piratini_atual.jpg',
    todayImageAlt:
      'Fachada atual da Prefeitura Municipal de Piratini',
    todayPhotoCredit: 'Hoje · Prefeitura Municipal de Piratini (Acervo Oficial)',
    motif: 'conjunto',
    archivalStatusNote:
      'Comparação fiel no mesmo ângulo da Rua Comendador Freitas com a Rua 3 de Outubro.',
  },
  {
    id: 'comp-dorada',
    landmarkId: 'sobrado-dorada',
    title: 'Sobrado da Dorada (1830)',
    location: 'Rua General Neto, nº 238 — Piratini — RS',
    yesterdayYear: 'Construído em 1830 · Registro Histórico',
    yesterdayContext:
      'Sobrado residencial de D. Florinda Moreira e do Dr. Afonso Gassier registrado em fotografia antiga com moradores junto à porta.',
    yesterdayImageSrc: '/photos/sobrado_dorada_historico.jpg',
    yesterdayImageAlt:
      'Fotografia histórica do Sobrado da Dorada em Piratini',
    yesterdayPhotoCredit: 'Ontem · Acervo Histórico Municipal de Piratini',
    todayYear: 'Atualidade · Tombamento Estadual IPHAE',
    todayContext:
      'Corpo central de dois pavimentos com pilastras e frisos de azulejos portugueses preservados pela Portaria IPHAE nº 35/86.',
    todayImageSrc: '/photos/sobrado_dorada_atual.jpg',
    todayImageAlt:
      'Fachada atual do Sobrado da Dorada em Piratini',
    todayPhotoCredit: 'Hoje · Prefeitura Municipal de Piratini (Acervo Oficial)',
    motif: 'palacio',
    archivalStatusNote:
      'Pareamento autêntico entre fotografia antiga de arquivo e registro contemporâneo da fachada na Rua General Neto.',
  },
  {
    id: 'comp-cadeia',
    landmarkId: 'antiga-cadeia-publica',
    title: 'Prédio da Antiga Cadeia Pública (1855)',
    location: 'Rua Comendador Freitas, nº 261 esq. Travessa Tiradentes',
    yesterdayYear: 'Obras iniciadas em 1855 · Arquivo Histórico',
    yesterdayContext:
      'Registro histórico em preto e branco destacando o embasamento em pedra rústica na esquina da Travessa Tiradentes.',
    yesterdayImageSrc: '/photos/cadeia_publica_antiga.jpg',
    yesterdayImageAlt:
      'Fotografia histórica da Antiga Cadeia Pública de Piratini',
    yesterdayPhotoCredit: 'Ontem · Acervo Histórico Municipal de Piratini',
    todayYear: 'Atualidade · Patrimônio Residencial Preservado',
    todayContext:
      'Edificação colonial preservada com esquadrias azuis e base de pedra contínua sobre a calçada de pedra.',
    todayImageSrc: '/photos/cadeia_publica_atual.jpg',
    todayImageAlt:
      'Fachada atual do Prédio da Antiga Cadeia Pública em Piratini',
    todayPhotoCredit: 'Hoje · Prefeitura Municipal de Piratini (Acervo Oficial)',
    motif: 'conjunto',
    archivalStatusNote:
      'Contraste histórico e atual da mesma esquina no Centro Histórico de Piratini.',
  },
  {
    id: 'comp-fabiao',
    landmarkId: 'antiga-casa-fabiao',
    title: 'Antiga Casa Fabião (1903)',
    location: 'Praça da República / Rua Comendador Freitas, nº 22',
    yesterdayYear: 'Construída em 1903 · Arquivo Histórico',
    yesterdayContext:
      'Fachada eclética em fotografia antiga em preto e branco exibindo pilastras coríntias, bandeiras vazadas e balaustrada.',
    yesterdayImageSrc: '/photos/casa_fabiao_antiga.jpg',
    yesterdayImageAlt:
      'Fotografia histórica da Antiga Casa Fabião em Piratini',
    yesterdayPhotoCredit: 'Ontem · Acervo Histórico Municipal de Piratini',
    todayYear: 'Atualidade · Associação Rural de Piratini (IPHAE)',
    todayContext:
      'Fachada restaurada conservando fielmente todos os ornatos em estuque, gradis e esquadrias originais.',
    todayImageSrc: '/photos/casa_fabiao_atual.jpg',
    todayImageAlt:
      'Fachada atual da Antiga Casa Fabião em Piratini',
    todayPhotoCredit: 'Hoje · Prefeitura Municipal de Piratini (Acervo Oficial)',
    motif: 'conjunto',
    archivalStatusNote:
      'Pareamento direto entre fotografia histórica e fotografia contemporânea da mesma fachada frontal.',
  },
  {
    id: 'comp-garibaldi',
    landmarkId: 'casa-garibaldi',
    title: 'Casa de Garibaldi e Tipografia d’O Povo',
    location: 'Rua Bento Gonçalves, nº 182 — Centro Histórico, Piratini — RS',
    yesterdayYear: 'Tombamento IPHAN: 1941 · Arquivo Histórico',
    yesterdayContext:
      'Morada de Giuseppe Garibaldi e Luigi Rossetti e oficina do jornal O Povo (1838), registrada em fotografia histórica em preto e branco.',
    yesterdayImageSrc: '/photos/casa_garibaldi_antiga.jpg',
    yesterdayImageAlt:
      'Fotografia histórica em preto e branco da Casa de Garibaldi em Piratini',
    yesterdayPhotoCredit: 'Ontem · Acervo Histórico Municipal de Piratini',
    todayYear: 'Atualidade · Patrimônio Federal IPHAN',
    todayContext:
      'Imóvel térreo colonial preservado pelo tombamento de 1941 (Inscrição nº 179), integrado ao circuito histórico de Piratini.',
    motif: 'garibaldi',
    archivalStatusNote:
      'O lado "Ontem" exibe fotografia histórica autêntica da Casa de Garibaldi; o lado "Hoje" aguarda fotografia contemporânea no mesmo ângulo.',
  },
];

// =============================================================================
// ETAPA 2 — VOCÊ SABIA? SEGREDOS DE PIRATINI
// =============================================================================

export const PIRATINI_SECRETS: PiratiniSecret[] = [
  {
    id: 'segredo-palacio-poa',
    code: 'REGISTRO 01',
    status: 'documentado',
    category: 'História Institucional',
    question: 'Por que a sede do governo em Porto Alegre se chama Palácio Piratini?',
    teaser: 'Uma homenagem sugerida na década de 1950 conecta as duas capitais.',
    revealText:
      'O Palácio Piratini, sede atual do governo do Rio Grande do Sul em Porto Alegre, recebeu esse nome na década de 1950 por sugestão do Instituto Histórico e Geográfico do Rio Grande do Sul, justamente em homenagem a Piratini — a primeira capital da República Rio-Grandense.',
    sourceNote: 'Documentado · Instituto do Patrimônio Histórico e Artístico do Estado (IPHAE)',
    relatedLandmarkId: 'palacio-republica',
  },
  {
    id: 'segredo-o-povo',
    code: 'REGISTRO 02',
    status: 'documentado',
    category: 'Imprensa e Revolução',
    question: 'Como foi viabilizada a compra da tipografia do jornal O Povo em 1838?',
    teaser: 'Um registro histórico pouco conhecido sobre a origem da imprensa farroupilha.',
    revealText:
      'O jornal O Povo começou a circular em Piratini em 1º de setembro de 1838 com redação de Luigi Rossetti. A Tipografia Republicana Rio-Grandense foi adquirida em Montevidéu pelo ministro da Fazenda Domingos José de Almeida com recursos obtidos pela venda de dezessete de seus próprios escravos.',
    sourceNote: 'Documentado · Registros da imprensa farroupilha e Museu da Comunicação',
    relatedLandmarkId: 'casa-garibaldi',
  },
  {
    id: 'segredo-cadeia-nunca-usada',
    code: 'REGISTRO 03',
    status: 'documentado',
    category: 'Arquitetura e História Urbana',
    question: 'Por que a Antiga Cadeia Pública de 1855 jamais recebeu um único preso?',
    teaser: 'Um prédio erguido sobre maciça base de pedra teve destino bem diferente do previsto.',
    revealText:
      'Iniciada em julho de 1855 em terreno doado por Vicente Caetano da Silva na esquina da Rua Comendador Freitas com a Travessa Tiradentes, a obra sofreu atrasos provinciais e esbarrou na proximidade com templos e residências do centro. Adaptada posteriormente, nunca funcionou como prisão, sendo preservada como residência particular.',
    sourceNote: 'Documentado · Turismo RS e IPHAE-RS',
    relatedLandmarkId: 'antiga-cadeia-publica',
  },
  {
    id: 'segredo-caetana-acervo',
    code: 'REGISTRO 04',
    status: 'documentado',
    category: 'Acervo e Memória',
    question: 'O que o Museu Histórico Farroupilha guarda sobre a vida pessoal de Bento Gonçalves?',
    teaser: 'Além de armas e decretos, há relíquias familiares preservadas na cidade.',
    revealText:
      'Criado em 11 de fevereiro de 1953 no antigo prédio do Ministério da Guerra (1819), o Museu Histórico Farroupilha preserva objetos pessoais de Bento Gonçalves e também pertences íntimos de sua esposa, Caetana Francisca Garcia, incluindo livros de oração e documentos familiares.',
    sourceNote: 'Documentado · Secretaria de Estado da Cultura do RS (Sedac-RS)',
    relatedLandmarkId: 'museu-farroupilha',
  },
  {
    id: 'segredo-capital-simbolo',
    code: 'REGISTRO 05',
    status: 'documentado',
    category: 'Reconhecimento Oficial',
    question: 'Desde quando Piratini é oficialmente Capital Símbolo do Rio Grande do Sul em 20 de setembro?',
    teaser: 'Uma lei estadual recente consolidou essa distinção simbólica.',
    revealText:
      'Por meio da Lei Estadual nº 16.290, sancionada em maio de 2025, Piratini foi oficialmente consagrada como Capital Símbolo do Estado do Rio Grande do Sul em todo dia 20 de setembro (Dia do Gaúcho), resgatando formalmente seu protagonismo na formação política gaúcha.',
    sourceNote: 'Documentado · Lei Estadual nº 16.290 (maio de 2025)',
    relatedLandmarkId: 'conjunto-iphan',
  },
  {
    id: 'curadoria-passagens',
    code: 'CURADORIA 01',
    status: 'curadoria',
    category: 'Tradição Oral e Arquitetura',
    question: 'Relatos locais sobre antigas comunicações internas e vestígios construtivos no centro',
    teaser: 'Item em pesquisa documental — verificação arqueológica e arquitetônica necessária.',
    revealText:
      'Este espaço está reservado para investigação documental e arquitetônica junto aos órgãos de patrimônio (IPHAN e acervos municipais). Como o portal não publica boatos ou tradições orais sem comprovação técnica, eventuais relatos sobre estruturas ocultas permanecem separados em curadoria até confirmação em laudo ou fonte primária.',
    sourceNote: 'Em curadoria · Aguarda verificação documental em fonte primária',
  },
  {
    id: 'curadoria-acervo-fotografico',
    code: 'CURADORIA 02',
    status: 'curadoria',
    category: 'Iconografia Histórica',
    question: 'Identificação de sobrados, casas térreas e retratos comunitários sem legenda de arquivo',
    teaser: 'Fotografias históricas autênticas de Piratini permanecem em catalogação cadastral.',
    revealText:
      'Diversas chapas antigas autênticas pertencentes ao acervo municipal — como o sobrado com açoteia, o sobrado de esquina com medalhão e o antigo grupo escolar — são exibidas na Galeria com a indicação explícita de "Em identificação documental" até a confirmação oficial do endereço e da datação em inventários do IPHAN e do IPHAE.',
    sourceNote: 'Em curadoria · Catalogação fotográfica e comprovação de endereço',
  },
];

// =============================================================================
// ETAPA 3 & COMPLEMENTO — EXPLORADOR DE PIRATINI (MAPA GPS, FILTROS E ROTEIROS)
// =============================================================================

export const PIRATINI_MAP_CENTER: [number, number] = [-31.4488, -53.1041];

export const EXPLORER_FILTERS: { id: ExplorerCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'patrimonio', label: 'Patrimônio histórico' },
  { id: 'museus', label: 'Museus e memória' },
  { id: 'arquitetura', label: 'Arquitetura' },
  { id: 'cultura', label: 'Cultura e tradições' },
  { id: 'paisagens', label: 'Paisagens' },
  { id: 'turismo', label: 'Turismo' },
];

export const EXPLORER_POINTS: ExplorerPoint[] = [
  {
    id: 'exp-palacio-republica',
    landmarkId: 'palacio-republica',
    galleryPlateId: 'plate-palacio-atual',
    name: 'Antigo Palácio da República Rio-Grandense',
    addressOrArea: 'Av. Gomes Jardim, nº 104 (esq. Rua 24 de Maio) — Centro, Piratini — RS',
    description:
      'Sobrado de 1826 que abrigou a sede do poder executivo farroupilha e hoje recebe o Museu Histórico Municipal Barbosa Lessa.',
    historicalContext:
      'Sede do governo da República Rio-Grandense entre 1836 e 1842, onde despachava o presidente Bento Gonçalves.',
    categories: ['patrimonio', 'museus', 'arquitetura', 'turismo'],
    primaryCategoryLabel: 'Patrimônio histórico · Museu',
    motif: 'palacio',
    coordinateStatus: 'confirmada',
    coordinates: {
      lat: -31.446143,
      lng: -53.102097,
      source: 'OpenStreetMap Nominatim (Av. Gomes Jardim, 104)',
    },
    imageSrc: '/photos/palacio_republica_atual_noturno.jpg',
    imageAlt:
      'Fachada iluminada do Antigo Palácio da República Rio-Grandense em Piratini, RS',
    photoCredit:
      'Foto: Prefeitura Municipal de Piratini (Acervo Oficial)',
  },
  {
    id: 'exp-museu-farroupilha',
    landmarkId: 'museu-farroupilha',
    galleryPlateId: 'plate-condecoracoes-bento',
    name: 'Museu Histórico Farroupilha',
    addressOrArea: 'Rua Coronel Manoel Pedroso, nº 77 — Centro, Piratini — RS',
    description:
      'Antigo Solar dos Meirelles (1819) e Ministério da Guerra e do Interior, instituição da Sedac-RS com visitação gratuita.',
    historicalContext:
      'Criado pelo Decreto nº 3.858 em 11 de fevereiro de 1953, preserva objetos pessoais de Bento Gonçalves, Caetana e acervos do decênio farroupilha.',
    categories: ['patrimonio', 'museus', 'arquitetura', 'turismo'],
    primaryCategoryLabel: 'Museus e memória',
    motif: 'museu',
    coordinateStatus: 'confirmada',
    coordinates: {
      lat: -31.448808,
      lng: -53.105692,
      source: 'OpenStreetMap Nominatim (Museu Histórico Farroupilha, nº 77)',
    },
    imageSrc: '/photos/acervo_condecoracoes_bento.jpg',
    imageAlt:
      'Peça do acervo farroupilha em Piratini: condecorações associadas a Bento Gonçalves',
    photoCredit:
      'Acervo museológico em Piratini · Prefeitura / Museu Histórico',
  },
  {
    id: 'exp-casa-garibaldi',
    landmarkId: 'casa-garibaldi',
    galleryPlateId: 'plate-garibaldi-antiga',
    name: 'Casa de Garibaldi',
    addressOrArea: 'Rua Bento Gonçalves, nº 182 — Centro Histórico, Piratini — RS',
    description:
      'Edificação térrea colonial tombada pelo IPHAN (1941), ligada à imprensa revolucionária do jornal O Povo.',
    historicalContext:
      'Morada de Giuseppe Garibaldi e do redator Luigi Rossetti durante a permanência do governo farroupilha em Piratini.',
    categories: ['patrimonio', 'arquitetura', 'turismo'],
    primaryCategoryLabel: 'Arquitetura · Patrimônio IPHAN',
    motif: 'garibaldi',
    coordinateStatus: 'confirmada',
    coordinates: {
      lat: -31.448712,
      lng: -53.105035,
      source: 'SICG-IPHAN / Registro de Sítio Histórico',
    },
    imageSrc: '/photos/casa_garibaldi_antiga.jpg',
    imageAlt:
      'Fotografia histórica da Casa de Garibaldi na Rua Bento Gonçalves em Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
  },
  {
    id: 'exp-igreja-matriz',
    landmarkId: 'igreja-matriz',
    galleryPlateId: 'plate-matriz-atual',
    name: 'Igreja Matriz Nossa Senhora da Conceição',
    addressOrArea: 'Praça da República Rio-Grandense — Centro, Piratini — RS',
    description:
      'Templo matriz erguido a partir de 1811–1814 na praça principal, marco arquitetônico e religioso da cidade.',
    historicalContext:
      'Palco do primeiro Te Deum em ação de graças pela República Rio-Grandense e centro das celebrações da Festa do Divino.',
    categories: ['patrimonio', 'arquitetura', 'cultura', 'turismo'],
    primaryCategoryLabel: 'Arquitetura · Cultura e fé',
    motif: 'matriz',
    coordinateStatus: 'confirmada',
    coordinates: {
      lat: -31.449035,
      lng: -53.103734,
      source: 'OpenStreetMap Nominatim (Igreja Matriz de Piratini)',
    },
    imageSrc: '/photos/igreja_matriz_piratini.jpg',
    imageAlt:
      'Igreja Matriz Nossa Senhora da Conceição em Piratini, RS',
    photoCredit:
      'Foto: Douglas Dutra / Wikimedia Commons (CC BY-SA 3.0)',
  },
  {
    id: 'exp-praca-republica',
    landmarkId: 'conjunto-iphan',
    galleryPlateId: 'plate-praca-aerea',
    name: 'Praça da República Rio-Grandense (Obelisco)',
    addressOrArea: 'Centro Histórico — Piratini — RS',
    description:
      'Antiga Praça das Alegrias ou Praça da Matriz, espaço cívico central onde se ergue o Obelisco ao Centenário Farroupilha (1935).',
    historicalContext:
      'Núcleo de encontro comunitário desde o século XIX, cercado pela Igreja Matriz, Prefeitura Municipal e casarões tombados.',
    categories: ['patrimonio', 'cultura', 'paisagens', 'turismo'],
    primaryCategoryLabel: 'Praça Histórica · Marco Cívico',
    motif: 'conjunto',
    coordinateStatus: 'confirmada',
    coordinates: {
      lat: -31.44852,
      lng: -53.103953,
      source: 'OpenStreetMap Nominatim (Praça da República Rio-Grandense)',
    },
    imageSrc: '/photos/praca_republica_aerea_antiga.jpg',
    imageAlt:
      'Vista elevada histórica da Praça da República Rio-Grandense e do Obelisco em Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
  },
  {
    id: 'exp-prefeitura-piratini',
    landmarkId: 'prefeitura-piratini',
    galleryPlateId: 'plate-prefeitura-atual',
    name: 'Prefeitura Municipal de Piratini (Casa da Câmara)',
    addressOrArea: 'Rua Comendador Freitas, nº 255 (esq. Rua 3 de Outubro) — Centro',
    description:
      'Antiga Casa da Câmara construída em 1858 por Manuel José Gomes de Freitas e remodelada em 1934.',
    historicalContext:
      'Sede administrativa municipal voltada à Praça da República, abrigando mural farroupilha de Hélios Seelinger.',
    categories: ['patrimonio', 'arquitetura', 'turismo'],
    primaryCategoryLabel: 'Arquitetura · Edifício Público',
    motif: 'conjunto',
    coordinateStatus: 'confirmada',
    coordinates: {
      lat: -31.448794,
      lng: -53.104326,
      source: 'OpenStreetMap Nominatim (Prefeitura Municipal, nº 255)',
    },
    imageSrc: '/photos/prefeitura_piratini_atual.jpg',
    imageAlt: 'Prefeitura Municipal de Piratini na Rua Comendador Freitas',
    photoCredit: 'Foto: Prefeitura Municipal de Piratini (Acervo Oficial)',
  },
  {
    id: 'exp-sobrado-dorada',
    landmarkId: 'sobrado-dorada',
    galleryPlateId: 'plate-sobrado-dorada-atual',
    name: 'Sobrado da Dorada',
    addressOrArea: 'Rua General Neto, nº 238 — Piratini — RS',
    description:
      'Sobrado histórico de 1830 com mirante central revestido por pilastras e frisos de azulejos portugueses.',
    historicalContext:
      'Pertenceu a D. Florinda Moreira ("a Dorada") e ao médico francês Dr. Afonso Gassier; tombado pelo IPHAE pela Portaria nº 35/86.',
    categories: ['patrimonio', 'arquitetura', 'turismo'],
    primaryCategoryLabel: 'Sobrado · Patrimônio IPHAE',
    motif: 'palacio',
    coordinateStatus: 'confirmada',
    coordinates: {
      lat: -31.4525,
      lng: -53.105,
      source: 'IPHAE-RS / Registro Geográfico Tombado (31°27′09″S, 53°06′18″O)',
    },
    imageSrc: '/photos/sobrado_dorada_atual.jpg',
    imageAlt: 'Fachada atual do Sobrado da Dorada na Rua General Neto nº 238 em Piratini',
    photoCredit: 'Foto: Prefeitura Municipal de Piratini (Acervo Oficial)',
  },
  {
    id: 'exp-parque-bica',
    landmarkId: 'parque-da-bica',
    galleryPlateId: 'plate-parque-bica',
    name: 'Parque da Bica / Fonte dos Pinheiros',
    addressOrArea: 'Rua Fonte dos Pinheiros — Parque da Bica, Piratini — RS',
    description:
      'Antiga fonte pública de água do início do século XIX cercada por muros de pedra, espelho d’água e área verde.',
    historicalContext:
      'Reconhecida historicamente como o mais antigo ponto público de abastecimento hídrico estruturado da vila de Piratini.',
    categories: ['paisagens', 'patrimonio', 'turismo'],
    primaryCategoryLabel: 'Paisagens · Fonte Histórica',
    motif: 'coxilhas',
    coordinateStatus: 'confirmada',
    coordinates: {
      lat: -31.449888,
      lng: -53.107766,
      source: 'OpenStreetMap Nominatim (Rua Fonte dos Pinheiros, Parque da Bica)',
    },
    imageSrc: '/photos/parque_da_bica_atual.jpg',
    imageAlt: 'Parque da Bica e Fonte dos Pinheiros em Piratini, RS',
    photoCredit: 'Foto: Prefeitura Municipal de Piratini (Acervo Oficial)',
  },
  {
    id: 'exp-egydio-rosa',
    landmarkId: 'moradia-egydio-rosa',
    name: 'Antiga Moradia de Egydio Rosa',
    addressOrArea: 'Avenida Maurício Cardoso, nº 89 — Piratini — RS',
    description:
      'Prédio eclético com influências neoclássicas tombado em nível estadual pelo IPHAE (Portaria nº 33/86).',
    historicalContext:
      'Integrado ao conjunto de bens tombados pelo Rio Grande do Sul em 1986 para salvaguarda da memória arquitetônica piratiniense.',
    categories: ['patrimonio', 'arquitetura'],
    primaryCategoryLabel: 'Patrimônio Estadual · IPHAE',
    motif: 'conjunto',
    coordinateStatus: 'confirmada',
    coordinates: {
      lat: -31.444722,
      lng: -53.101111,
      source: 'IPHAE-RS / Registro Geográfico Tombado (31°26′41″S, 53°06′04″O)',
    },
  },
  {
    id: 'exp-ponte-imperio',
    landmarkId: 'ponte-do-imperio',
    name: 'Ponte do Império (Passo do Acampamento)',
    addressOrArea: 'Quinto Distrito — Rio Piratini (divisa Piratini / Cerrito) — RS',
    description:
      'Ponte histórica construída entre 1868 e 1870 por Hygino Corrêa Durão sobre o Rio Piratini, tombada pelo IPHAE.',
    historicalContext:
      'Vital para o trânsito de tropas e carretas no Segundo Reinado; protegida pela Portaria IPHAE nº 09/84.',
    categories: ['patrimonio', 'arquitetura', 'paisagens', 'turismo'],
    primaryCategoryLabel: 'Patrimônio Rural · IPHAE',
    motif: 'coxilhas',
    coordinateStatus: 'confirmada',
    coordinates: {
      lat: -31.719066,
      lng: -52.901251,
      source: 'OpenStreetMap Nominatim / IPHAE-RS (31°43′09″S, 52°54′03,4″O)',
    },
  },
  {
    id: 'exp-cadeia-publica',
    landmarkId: 'antiga-cadeia-publica',
    galleryPlateId: 'plate-cadeia-atual',
    name: 'Prédio da Antiga Cadeia Pública (1855)',
    addressOrArea: 'Rua Comendador Freitas, nº 261 (esq. Travessa Tiradentes) — Centro',
    description:
      'Edificação colonial iniciada em 1855 sobre maciço embasamento de pedra que nunca chegou a funcionar como presídio.',
    historicalContext:
      'Erguida em terreno doado por Vicente Caetano da Silva e preservada como residência particular no Centro Histórico.',
    categories: ['patrimonio', 'arquitetura'],
    primaryCategoryLabel: 'Arquitetura Colonial',
    motif: 'conjunto',
    coordinateStatus: 'pendente',
    pendingReason:
      'Embora a esquina da Rua Comendador Freitas com a Travessa Tiradentes seja conhecida, o pino exato do lote nº 261 aguarda medição pontual em cadastro oficial.',
    imageSrc: '/photos/cadeia_publica_atual.jpg',
    imageAlt: 'Prédio da Antiga Cadeia Pública na Rua Comendador Freitas nº 261 em Piratini',
    photoCredit: 'Foto: Prefeitura Municipal de Piratini (Acervo Oficial)',
  },
  {
    id: 'exp-casa-fabiao',
    landmarkId: 'antiga-casa-fabiao',
    galleryPlateId: 'plate-fabiao-atual',
    name: 'Antiga Casa Fabião (1903)',
    addressOrArea: 'Praça da República / Rua Comendador Freitas, nº 22 — Centro',
    description:
      'Casarão eclético de 1903 tombado pelo IPHAE, ostentando frontão "A.G. 1903" e vinculado à Associação Rural de Piratini.',
    historicalContext:
      'Testemunha o ciclo arquitetônico eclético na transição do século XIX para o XX junto à praça principal.',
    categories: ['patrimonio', 'arquitetura', 'turismo'],
    primaryCategoryLabel: 'Casarão Eclético · IPHAE',
    motif: 'conjunto',
    coordinateStatus: 'pendente',
    pendingReason:
      'Coordenada específica isolada do lote nº 22 junto à Praça da República aguarda aferição pontual em base cartográfica.',
    imageSrc: '/photos/casa_fabiao_atual.jpg',
    imageAlt: 'Fachada da Antiga Casa Fabião em Piratini',
    photoCredit: 'Foto: Prefeitura Municipal de Piratini (Acervo Oficial)',
  },
  {
    id: 'exp-teatro-sete-abril',
    landmarkId: 'teatro-sete-de-abril',
    name: 'Antigo Teatro Municipal Sete de Abril',
    addressOrArea: 'Largo Padre Reinaldo Wist esq. Rua Comendador Freitas — Centro',
    description:
      'Espaço cultural histórico da década de 1930 protegido pela Portaria Estadual IPHAE nº 30/86.',
    historicalContext:
      'Sede de apresentações cênicas e manifestações artísticas da comunidade piratiniense.',
    categories: ['patrimonio', 'cultura', 'arquitetura'],
    primaryCategoryLabel: 'Cultura · Patrimônio IPHAE',
    motif: 'conjunto',
    coordinateStatus: 'pendente',
    pendingReason:
      'O Largo Padre Reinaldo Wist não possui polígono ou pino individual indexado no OpenStreetMap até o momento.',
  },
  {
    id: 'exp-conjunto-iphan',
    landmarkId: 'conjunto-iphan',
    galleryPlateId: 'plate-panorama-serra-atual',
    name: 'Conjunto Histórico e Urbanístico de Piratini',
    addressOrArea: 'Núcleo Urbano Antigo (1,72 km²) — Piratini — RS',
    description:
      'Traçado urbano tradicional e casario luso-brasileiro dos séculos XVIII e XIX protegidos em nível federal pelo IPHAN.',
    historicalContext:
      'Representa a ambiência urbanística da primeira capital farroupilha e da ocupação luso-açoriana iniciada em 1789.',
    categories: ['patrimonio', 'arquitetura', 'paisagens', 'turismo'],
    primaryCategoryLabel: 'Patrimônio urbano IPHAN',
    motif: 'conjunto',
    coordinateStatus: 'pendente',
    pendingReason:
      'Abrange poligonal urbana de 1,72 km² com múltiplas vias históricas; sem marcador pontual único para evitar imprecisão.',
    imageSrc: '/photos/centro_historico_panoramica_antiga.jpg',
    imageAlt: 'Vista panorâmica histórica do núcleo urbano tombado de Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
  },
  {
    id: 'exp-semana-farroupilha',
    galleryPlateId: 'plate-cavaleiros-tradicao',
    sectionAnchor: '#cultura',
    name: 'Circuito Cívico da Semana Farroupilha',
    addressOrArea: 'Centro Histórico e piquetes tradicionalistas — Piratini — RS',
    description:
      'Espaços e trajetos tradicionais onde ocorrem cavalgadas, desfiles e tertúlias em torno do 20 de Setembro.',
    historicalContext:
      'Celebra o título de Capital Símbolo do Rio Grande do Sul (Lei Estadual nº 16.290/2025) na memória da Revolução Farroupilha.',
    categories: ['cultura', 'turismo'],
    primaryCategoryLabel: 'Cultura e tradições',
    motif: 'tradicao',
    coordinateStatus: 'pendente',
    pendingReason:
      'Os pontos específicos de concentração e piquetes variam conforme a programação anual; coordenadas pontuais pendentes.',
    imageSrc: '/photos/cavaleiros_tradicao_antiga.jpg',
    imageAlt: 'Cavaleiros gaúchos no Centro Histórico de Piratini',
    photoCredit: 'Acervo Histórico Municipal de Piratini',
  },
  {
    id: 'exp-festa-divino',
    landmarkId: 'igreja-matriz',
    galleryPlateId: 'plate-matriz-torres',
    sectionAnchor: '#cultura',
    name: 'Percurso da Festa do Divino Espírito Santo',
    addressOrArea: 'Praça da República Rio-Grandense e vias centrais — Piratini — RS',
    description:
      'Manifestação religiosa secular de herança açoriana com novenas, procissões e encontros comunitários.',
    historicalContext:
      'Trazida pelos casais açorianos a partir do final do século XVIII, mantém vínculos diretos com a Igreja Matriz.',
    categories: ['cultura', 'patrimonio'],
    primaryCategoryLabel: 'Cultura e tradições',
    motif: 'matriz',
    coordinateStatus: 'pendente',
    pendingReason:
      'O trajeto das procissões varia por edição; utilize a Igreja Matriz no mapa como referência central confirmada.',
    imageSrc: '/photos/igreja_matriz_torres_atual.jpg',
    imageAlt:
      'Torres sineiras e nicho da Igreja Matriz Nossa Senhora da Conceição em Piratini',
    photoCredit:
      'Prefeitura Municipal de Piratini (Acervo Oficial)',
  },
  {
    id: 'exp-coxilhas-estancias',
    galleryPlateId: 'plate-entardecer-serra',
    sectionAnchor: '#turismo',
    name: 'Coxilhas e Estâncias da Serra do Sudeste',
    addressOrArea: 'Zona Rural — Município de Piratini — RS',
    description:
      'Paisagens de campos ondulados, propriedades rurais históricas, culinária campeira e artesanato em lã e couro.',
    historicalContext:
      'Base da pecuária extensiva que sustentou o desenvolvimento da região desde a concessão das sesmarias em 1789.',
    categories: ['paisagens', 'turismo', 'cultura'],
    primaryCategoryLabel: 'Paisagens · Turismo rural',
    motif: 'coxilhas',
    coordinateStatus: 'pendente',
    pendingReason:
      'Área rural extensa com propriedades particulares; coordenadas pontuais de acesso turístico dependem de cadastro oficial.',
    imageSrc: '/photos/serra_sudeste_entardecer.jpg',
    imageAlt: 'Entardecer sobre as colinas da Serra do Sudeste em Piratini',
    photoCredit: 'Foto: Prefeitura Municipal de Piratini (Acervo Oficial)',
  },
];

export const EXPLORER_ROUTES: ExplorerRoute[] = [
  {
    id: 'roteiro-centro',
    title: 'Caminhos do Centro Histórico',
    categoryLabel: 'Roteiro Urbano Principal',
    summary:
      'Interliga a Praça da República, a Prefeitura, a Igreja Matriz, o Antigo Palácio, a Casa de Garibaldi, o Sobrado da Dorada e o Museu Farroupilha.',
    pointIds: [
      'exp-praca-republica',
      'exp-prefeitura-piratini',
      'exp-igreja-matriz',
      'exp-palacio-republica',
      'exp-casa-garibaldi',
      'exp-museu-farroupilha',
      'exp-sobrado-dorada',
      'exp-parque-bica',
    ],
    verificationNote:
      'Todos os oito pontos deste percurso possuem coordenadas confirmadas no mapa. Distância exata e duração estimada não exibidas por ausência de medição oficial auditada.',
  },
  {
    id: 'roteiro-farroupilha',
    title: 'Patrimônio e Memória Farroupilha',
    categoryLabel: 'República Rio-Grandense (1836–1842)',
    summary:
      'Reúne os edifícios que sediaram o governo executivo, os ministérios, os atos cívicos e a imprensa republicana de Piratini.',
    pointIds: [
      'exp-palacio-republica',
      'exp-museu-farroupilha',
      'exp-casa-garibaldi',
      'exp-igreja-matriz',
      'exp-praca-republica',
    ],
    verificationNote:
      'Todos os cinco marcos possuem coordenadas confirmadas no mapa. Visitação livre conforme horários locais.',
  },
  {
    id: 'roteiro-arquitetura',
    title: 'Sobrados e Arquitetura Histórica',
    categoryLabel: 'Séculos XIX e Início do XX',
    summary:
      'Destaca sobrados com azulejos portugueses, casarões ecléticos de 1903, a Antiga Cadeia de 1855, a Moradia de Egydio Rosa e a Ponte do Império.',
    pointIds: [
      'exp-sobrado-dorada',
      'exp-palacio-republica',
      'exp-prefeitura-piratini',
      'exp-egydio-rosa',
      'exp-ponte-imperio',
      'exp-cadeia-publica',
      'exp-casa-fabiao',
    ],
    verificationNote:
      'Cinco edificações possuem GPS confirmado (incluindo a Ponte do Império no 5º Distrito) e duas aguardam aferição exata do lote.',
  },
  {
    id: 'roteiro-cultura',
    title: 'Cultura e Tradições',
    categoryLabel: 'Identidade Açoriana e Campeira',
    summary:
      'Conecta a Igreja Matriz e a Praça da República às celebrações da Festa do Divino Espírito Santo e da Semana Farroupilha.',
    pointIds: [
      'exp-igreja-matriz',
      'exp-praca-republica',
      'exp-festa-divino',
      'exp-semana-farroupilha',
    ],
    verificationNote:
      'A Matriz e a Praça da República contam com coordenadas confirmadas; os circuitos festivos sazonais constam como pendentes de georreferenciamento fixo.',
  },
  {
    id: 'roteiro-paisagens',
    title: 'Paisagens e Águas de Piratini',
    categoryLabel: 'Núcleo Urbano, Parque da Bica e Serra do Sudeste',
    summary:
      'Conecta o Parque da Bica (Fonte dos Pinheiros) e a Ponte do Império sobre o Rio Piratini às coxilhas da Serra do Sudeste.',
    pointIds: ['exp-parque-bica', 'exp-ponte-imperio', 'exp-conjunto-iphan', 'exp-coxilhas-estancias'],
    verificationNote:
      'O Parque da Bica e a Ponte do Império possuem GPS confirmado; áreas extensas permanecem como pendentes de ponto único.',
  },
];
