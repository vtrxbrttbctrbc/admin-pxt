import { c, m, l, q } from './helpers.js';

const BIB_DUB = [
  'Machado, I. A. Tradução e Dublagem: um estudo sobre sincronização. Brasília: Editora da UnB.',
  'Agost Canós, R. "Dubbing". In: ENTI – Encyclopedia of Translation and Interpretation. AIETI, 2022.',
  'Bordwell, D. & Thompson, K. Film Art: An Introduction. 12ª ed. McGraw-Hill.',
  'Rabiger, M. Directing the Documentary. 7ª ed. Focal Press.',
  'Owens, J. & Millerson, G. The Technique of Sound Recording and Reproduction. Focal Press.'
];

export default [
  c('fundamentos-da-dublagem', 'Fundamentos da Dublagem', 'Profissionalizante', 380,
    'Formação integrada em dublagem: história, interpretação, voz, dicção, fonética, sincronização, personagens, direção e estúdio.',
    'Este curso percorre o processo completo da dublagem profissional, da história da atividade e do estudo da tradução audiovisual ao trabalho interpretativo em cabine. A sequência articula preparação vocal, dicção e fonética, leitura interpretativa, sincronização labial e cinética, construção de personagens, atuação em gêneros diversos, direção, captação e edição de diálogos, culminando em práticas supervisionadas.',
    'A dublagem é uma disciplina híbrida que exige sensibilidade dramática, precisão técnica e respeito à imagem original. O curso forma repertório e método para que o estudante compreenda cada etapa do ofício e produza trabalho verificável em estúdio.',
    ['Compreender a história e o sistema de restrições da dublagem', 'Controlar respiração, projeção, dicção e articulação', 'Realizar leitura interpretativa com intenção e subtexto', 'Executar sincronização labial, silábica e cinética', 'Construir personagens e atuar em gêneros audiovisuais', 'Aplicar fundamentos de direção, captação e edição de diálogos'],
    'Aspirantes a dubladores, atores de voz, profissionais de tradução audiovisual e interessados na cadeia técnica de estúdio.',
    ['Atuação vocal com intenção', 'Precisão de sincronização', 'Leitura e adaptação de texto', 'Disciplina de estúdio e escuta crítica'],
    'Nenhum pré-requisito formal; recomenda-se leitura em voz alta e disposição para prática vocal diária.',
    'Sessão de dublagem supervisionada: adaptação e cronometragem de uma cena de 60 segundos, ficha de personagem, marcação de intenção, gravação de duas tomadas, edição de diálogos e relatório de autoanálise técnica e interpretativa.',
    BIB_DUB,
    [
      m('História, função e cadeia da dublagem', 'Situa a atividade no campo da tradução audiovisual e descreve seu fluxo de trabalho.', [
        l('Origem e evolução histórica da dublagem', 35, 'A dublagem consolidou-se no século XX com o cinema sonoro e expandiu-se com a televisão, o vídeo e o streaming, tornando-se modalidade específica de tradução audiovisual com normas próprias.'),
        l('Dublagem, legendagem e audiodescrição', 30, 'Cada modalidade negocia de modo diferente o acesso do público ao conteúdo: a dublagem substitui a trilha de diálogo, a legendagem acrescenta texto e a audiodescrição narra elementos visuais.'),
        l('Funções e papéis na cadeia de produção', 35, 'Tradutor-adaptador, cronometrista, diretor, dublador, técnico de gravação, editor e mixer participam de etapas interdependentes, cujas decisões afetam o resultado final.'),
        l('Tipos de sincronia e o sistema de restrições', 40, 'Isocronia, sincronia labial, sincronia cinética, isocronia silábica e caracterização vocal formam um conjunto de exigências simultâneas, priorizadas conforme plano e gênero.'),
        l('Ética, fidelidade e trabalho em equipe', 30, 'Adaptar não é trair o original: exige preservar intenção, relação e ritmo, respeitando o elenco, a direção e os limites técnicos da produção.')
      ]),
      m('Instrumento vocal: respiração, dicção e fonética', 'Prepara o corpo e a voz para exigências de estúdio.', [
        l('Anatomia fonoarticulatória e postura', 40, 'Pulmões, laringe, faringe, cavidade oral e nasal produzem e moldam o som; alinhamento corporal e mandíbula solta reduzem tensão e aumentam a durabilidade da sessão.'),
        l('Respiração diafragmática e apoio de ar', 45, 'O controle da pressão subglótica sustenta frases longas e variações de intensidade sem pressionar a garganta, permitindo pausas planejadas e recuperação entre tomadas.'),
        l('Aquecimento, hidratação e higiene vocal', 35, 'Aquecimento progressivo com sirenes, ressonância e leitura em volume moderado prepara as pregas vocais; hidratação e descanso previnem fadiga em gravações extensas.'),
        l('Dicção, articulação e inteligibilidade', 45, 'Lábios, língua e mandíbula articulam vogais e consoantes com precisão econômica, evitando tanto a mudez quanto a superarticulação artificial diante do microfone.'),
        l('Fonética e fonologia do português', 45, 'Vogais orais e nasais, timbre das consoantes, síncope, epêntese e acentuação determinam como o texto adaptado soa e quantas sílabas cabem no tempo disponível.'),
        l('Projeção, ressonância e registro vocal', 40, 'Em estúdio, projeção não é volume alto, mas presença e clareza com apoio adequado; ressonância e registro ajustam o timbre à idade, ao físico e ao temperamento do personagem.')
      ]),
      m('Leitura interpretativa e construção de personagem', 'Transforma o texto adaptado em atuação com direção.', [
        l('Análise de texto, circunstância e objetivo', 45, 'Antes de falar, o dublador identifica quem fala, para quem, o que quer e o que muda na cena, distinguindo o dito do subtexto e a intenção do efeito.'),
        l('Leitura interpretativa e marcação de partitura', 45, 'Marcar pausas, acentos, elipses, respirações e mudanças de ritmo converte a análise em uma partitura executável, sem engessar a espontaneidade da tomada.'),
        l('Expressão vocal e gama emocional', 45, 'Ritmo, altura, intensidade, timbre e pausa combinam-se para comunicar emoção; a variação controlada é mais convincente do que a enfase constante.'),
        l('Construção de personagem: ficha e voz', 50, 'Idade aproximada, constituição, histórico, status social erelação com os demais orientam escolhas de timbre, colocação, ritmo e energia vocal.'),
        l('Atuação em animação, drama, comédia e documentário', 50, 'Cada gênero exige contrato de verossimilhança distinto: caricatura e exagero controlado na animação, contenção no drama, timing na comédia e naturalidade no documentário.'),
        l('Expressão corporal em cabine', 35, 'Mesmo sem câmera, postura, gestos e direção do olhar influenciam a respiração e ressonância, tornando a a performance mais presente e coerente com a imagem.')
      ]),
      m('Sincronização e adaptação', 'Articula o texto português aos movimentos e ao tempo da imagem.', [
        l('Sincronização labial e movimentos bilabiais', 50, 'Aberturas e fechamentos de boca visíveis em primeiro plano exigem palavras com vogais e consoantes compatíveis, priorizando bilabiais (p, b, m) quando o quadro as evidencia.'),
        l('Isocronia e cronometragem de fala', 50, 'O texto adaptado deve iniciar e terminar no mesmo instante do original, respeitando pausas e duração total para evitar que o personagem "bata boca" ou fale fora de tempo.'),
        l('Sincronia silábica e núcleos tônicos', 45, 'A entrada e a saída de fala e a coincidência de sílabas tônicas com gestos e movimentos de cabeça sustentam a ilusão de que a fala nasce da imagem.'),
        l('Sincronia cinética e de caracterização', 45, 'A energia vocal deve acompanhar esforço físico e deslocamento em tela, e o timbre precisa manter compatibilidade com a atuação do ator original.'),
        l('Adaptação de diálogos sob restrição', 50, 'Reescrever para caber no tempo e nos movimentos preservando sentido, registro, gírias e relação entre personagens é o núcleo do ofício de adaptação.'),
        l('Estratégias para cenas difíceis e efeitos', 40, 'Gritos, risadas, choros, sussurros, sobreposição de falas e efeitos exigem soluções ensaiadas com atenção à segurança vocal e à clareza da mixagem.')
      ]),
      m('Direção, estúdio e edição', 'Leva a atuação à captação e à entrega técnica.', [
        l('Papel do diretor de dublagem e elenco', 45, 'O diretor define a interpretação, distribui papéis, conduz a leitura e dá notas objetivas em cabine, equilibrando fidelidade à imagem e coerência do elenco.'),
        l('Direção de atuação e notas em cabine', 40, 'Notas eficazes apontam intenção, ritmo ou relação ("mais contido", "pense que ele está mentindo"), não imitações mecânicas de tom.'),
        l('Ambiente de estúdio, microfone e técnica de captação', 45, 'Distância do microfone, ângulo, spray pop, ganho e monitoramento com fones fechados garantem captação limpa, sem plosivas e sem distorção.'),
        l('Gravação em tomadas, retomadas e continuidade', 40, 'Identificar tomadas, manter consistência de energia e respeitar o tempo de respiração entre frases permitem editar o diálogo sem costuras perceptíveis.'),
        l('Edição de diálogos, cortes e room tone', 45, 'Alinhar falas à imagem, remover ruídos e respirções excessivas e preencher silêncios com ambiente consistente preserva a naturalidade da cena.'),
        l('Prática supervisionada e autoavaliação', 50, 'Gravar, ouvir criticamente e comparar com a referência usando checklist de sincronia, dicção, intenção e nível transforma prática em progresso mensurável.')
      ])
    ],
    [
      q('Qual combinação define o sistema de restrições da dublagem?', ['Apenas tradução literal e velocidade', 'Isocronia, sincronia labial, cinética e caracterização vocal', 'Somente timbre e volume', 'Apenas legendagem e duração'], 1, 'A dublagem negocia simultaneamente tempo, boca, corpo e identidade vocal do personagem.'),
      q('Na sincronização labial, por que os bilabiais recebem atenção prioritária em primeiros planos?', ['Porque são mais fáceis de traduzir', 'Porque o fechamento dos lábios é visualmente evidente e qualquer descompasso é percebido', 'Porque não têm som', 'Porque ocorrem em todas as sílabas'], 1, 'Movimentos bilabiais (p, b, m) produzem fechamento visível cuja correspondência o público detecta imediatamente.'),
      q('A isocronia refere-se a:', ['Igualdade de timbre entre atores', 'Coincidência da duração da fala adaptada com a fala original', 'Uso do mesmo idioma', 'Sincronia da trilha musical'], 1, 'O texto deve começar e terminar nos mesmos instantes do original para não gerar "bater boca".'),
      q('Em estúdio, a "projeção" adequada significa principalmente:', ['Falar o mais alto possível', 'Presença e clareza vocal com apoio de ar e sem tensão, calibradas ao microfone', 'Afastar-se do microfone', 'Articular excessivamente'], 1, 'O microfone capta proximidade; projeção é energia e intenção controladas, não volume bruto.')
    ], 1),

  c('interpretacao-para-dublagem', 'Interpretação para Dublagem', 'Intermediário', 100,
    'Atuação vocal diante da imagem: subtexto, relação, intenção, tempo e coerência com o ator em tela.',
    'O curso aprofunda a dimensão dramática da dublagem: análise do personagem em cena, leitura do subtexto, construção de objetivo e obstáculo, ritmo e pausa, e adaptação da energia interpretativa a diferentes planos e gêneros.',
    'A técnica vocal só ganha sentido quando subordinada a uma intenção; este curso desenvolve o julgamento interpretativo que distingue leitura correta de atuação convincente.',
    ['Analisar cena, objetivo e relação entre personagens', 'Traduzir subtexto em escolhas vocais', 'Manter coerência com a atuação do ator original', 'Construir arco dramático em falas curtas'],
    'Dubladores em formação e atores interessados em atuação para microfone.',
    ['Análise dramática', 'Atuação com intenção', 'Escuta e reação', 'Coerência com a imagem'],
    'Fundamentos da Dublagem ou experiência em atuação teatral.',
    'Sessão interpretativa: três cenas de gêneros distintos com ficha de análise, partitura de fala, duas tomadas por cena e justificativa das escolhas vocais.',
    BIB_DUB,
    [
      m('Análise dramática da cena', 'Extrai da imagem e do texto o que o personagem realmente faz.', [
        l('Objetivo, obstáculo e mudança de estado', 35, 'Toda fala é uma ação: o personagem quer algo de alguém, encontra resistência e termina a cena de modo diferente do que começou.'),
        l('Relação de poder e proximidade', 35, 'Hierarquia, intimidade e confiança entre interlocutores moldam altura, ritmo, volume e grau de contenção da fala.'),
        l('Circunstância e tempo da cena', 30, 'Urgência, cansaço, frio, medo ou presença de terceiros alteram a energia vocal mesmo quando o texto permanece idêntico.'),
        l('Leitura do silêncio e do não dito', 35, 'Pausas, desvios de olhar e mudanças de postura carregam subtexto que a voz deve sustentar sem explicar excessivamente.')
      ]),
      m('Ferramentas da atuação vocal', 'Converte análise em partitura interpretativa.', [
        l('Partitura: acentos, pausas e elipses', 40, 'Marcar onde a intenção muda, qual palavra carrega o peso da frase e onde a respiração ocorre organiza a execução sem eliminar a vida da tomada.'),
        l('Ritmo, andamento e contraste', 40, 'Acelerar, frear e contrastar andamentos internaliza estado emocional; a monotonia é mais frequentemente um problema de ritmo do que de timbre.'),
        l('Variação de intensidade e contenção', 35, 'Em cena dramática, falar menos pode comunicar mais: a contenção cria tensão e preserva margem para o clímax.'),
        l('Escuta e reação ao interlocutor', 35, 'A fala é resposta: ouvir de verdade o parceiro na gravação produces timing e verdade interpretativa que a declamação não alcança.')
      ]),
      m('Coerência com a imagem', 'Subordina a atuação ao que se vê.', [
        l('Leitura do corpo e do rosto do ator', 40, 'A respiração visível, o esforço de fala e a tensão muscular do ator em tela fornecem pistas diretas para a energia e o apoio da voz.'),
        l('Interpretação em diferentes planos', 35, 'Em close, excessos ficam evidentes e exigem economia; em plano aberto, a energia pode ser um pouco mais ampla sem perder naturalidade.'),
        l('Atuação em cenas de ação e esforço', 40, 'A voz deve refletir dispêndio físico sem lesionar as pregas vocais, coordenando apoio e respiração com o movimento em tela.'),
        l('Continuidade emocional entre tomadas', 35, 'Manter o mesmo estado de espírito entre gravações fragmentadas exige memória sensorial e registro consistente de energia.')
      ]),
      m('Gêneros e direção', 'Adapta a interpretação ao contrato de cada obra.', [
        l('Drama, comédia e timing', 40, 'Na comédia, o rigor do tempo e da surpresa é tão decisivo quanto o texto; no drama, a verdade da contenção e do silêncio sustenta a emoção.'),
        l('Animação e amplificação controlada', 35, 'Personagens animados permitem maior amplitude vocal, mas exigem lógica interna e coerência com o desenho de movimento.'),
        l('Documentário, publicidade e locução', 35, 'A naturalidade informativa e a credibilidade variam conforme a função do texto, sem cair em declamação publicitária artificial.'),
        l('Receber e integrar notas de direção', 30, 'Traduzir uma nota abstrata em ajuste concreto de ritmo, intenção ou energia é competência central do trabalho em cabine.')
      ])
    ],
    [
      q('O que caracteriza uma fala como "ação dramática"?', ['A pronúncia correta de todas as palavras', 'Um objetivo do personagem em relação ao interlocutor e uma mudança ao longo da cena', 'O uso de volume elevado', 'A ausência de pausas'], 1, 'Atuar é fazer algo com a fala, não apenas dizê-la.'),
      q('Por que a contenção vocal pode ser mais eficaz em cenas dramáticas?', ['Porque exige menos preparo', 'Porque cria tensão, preserva margem dinâmica e evita enfase artificial', 'Porque dispensa sincronia', 'Porque elimina o subtexto'], 1, 'A economia de intensidade torna os momentos de ruptura mais significativos.'),
      q('A partitura de fala serve para:', ['Substituir a emoção por regras fixas', 'Registrar intenções, acentos, pausas e respirações como guia para a tomada', 'Definir a iluminação do estúdio', 'Calcular o orçamento'], 1, 'É um mapa interpretativo que organiza decisões sem engessar a performance.'),
      q('Em close-up, qual cuidado interpretativo é especialmente relevante?', ['Amplificar ao máximo todos os gestos vocais', 'Economizar excessos, pois detalhes de intenção e respiração ficam visíveis', 'Falar sem olhar a imagem', 'Ignorar a respiração do ator'], 1, 'A proximidade da câmera expõe qualquer superinterpretação.')
    ]),

  c('tecnicas-de-voz-e-diccao', 'Técnicas de Voz e Dicção', 'Básico', 55,
    'Preparação vocal sistemática: respiração, apoio, articulação, ressonância e resistência para fala profissional.',
    'O curso estrutura uma rotina de preparação e treinamento vocal com exercícios progressivos de respiração, soltura articular, vogais, consoantes, ressonância e leitura em diferentes intensidades.',
    'Voz é instrumento fisiológico: seu bom funcionamento depende de técnica, hidratação e disciplina, não apenas de "dom" ou imitação de vozes famosas.',
    ['Executar aquecimento e desaquecimento vocal seguro', 'Controlar fluxo aéreo e apoio diafragmático', 'Articular vogais e consoantes com precisão econômica', 'Monitorar sinais de fadiga e adotar hábitos de higiene vocal'],
    'Dubladores, locutores, professores, apresentadores e qualquer profissional que dependa da voz.',
    ['Consciência corporal e respiratória', 'Precisão articulatória', 'Resistência vocal', 'Auto cuidado'],
    'Nenhum pré-requisito.',
    'Caderno de prática de quatro semanas com registros de exercícios, avaliação de inteligibilidade e checklist de higiene vocal.',
    BIB_DUB,
    [
      m('Corpo e respiração', 'Estabelece a base fisiológica da fala.', [
        l('Postura, mandíbula e liberação de tensão', 25, 'Alinhamento de pés, quadril, tórax e cabeça e liberação de mandíbula, língua e ombros reduzem pressão laringea e melhoram a ressonância.'),
        l('Respiração costo-diafragmática', 30, 'A expansão lowering do diafragma e das costelas inferiores permite inspirar com economia e controlar a saída de ar durante toda a frase.'),
        l('Apoio e pressão subglótica', 30, 'O equilíbrio entre fluxo aéreo e resistência das pregas vocais sustenta o som sem forçar a garganta, viabilizando frases longas e dinâmica.'),
        l('Respiração silenciosa e pontos de retomada', 25, 'Planejar onde respirar evita cortes no sentido da frase e ruídos captados pelo microfone durante a gravação.')
      ]),
      m('Articulação e dicção', 'Treina a clareza sem rigidez.', [
        l('Vogais: abertura, arredondamento e nasalidade', 30, 'A qualidade das vogais determina a inteligibilidade e o timbre percebido; distingui-las com precisão evita trocas em sincronização labial.'),
        l('Consoantes oclusivas, fricativas e laterais', 35, 'Ponto e modo de articulação definem o ataque e a saída de cada consoante, com economia de movimento para não gerar estalos excessivos.'),
        l('Exercícios de trava-línguas e sequências', 25, 'Sequências de sílabas e trava-línguas treinam agilidade e independência de lábios, ponta da língua e mandíbula.'),
        l('Dicção em velocidade e em voz baixa', 30, 'Manter inteligibilidade em fala rápida ou em tom confidencial exige apoio e articulação precisa, não aumento de volume.')
      ]),
      m('Ressonância e expressão', 'Desenvolve cor e presença vocal.', [
        l('Ressonância oral, nasal e torácica', 30, 'A distribuição da energia vibratória altera cor e projeção sem exigir esforço adicional das pregas vocais.'),
        l('Aquecimento progressivo e sirenes', 25, 'Sirenes, hum e vogais em intensidade suave mobilizam as pregas vocais gradualmente antes de leitura em voz plena.'),
        l('Variação de altura, ritmo e intensidade', 30, 'A monótonia é corrigida por variação intencional a serviço do sentido, não por oscilações aleatórias.'),
        l('Desaquecimento e higiene vocal', 25, 'Hidratação, descanso, evitar esforço excessivo e desaquecer após sessões intensas preservam a saúde vocal a longo prazo.')
      ]),
      m('Aplicação em leitura', 'Integra técnica e texto.', [
        l('Leitura em voz alta: postura e respiração', 30, 'Ler com o corpo ativo, olhando à frente e marcando respirações, transfere a técnica para a prática real sem rigidez.'),
        l('Leitura em microfone e distância', 30, 'A proximidade do microfone dispensa volume alto e exige controle de plosivas, sibilância e respiração.'),
        l('Resistência em sessões longas', 25, 'Alternar intensidades, pausar adequadamente e monitorar sinais de cansaço mantém a qualidade até o final da gravação.'),
        l('Autoescuta e plano de aperfeiçoamento', 25, 'Gravar semanalmente e comparar inteligibilidade, apoio e conforto torna o progresso objetivo.')
      ])
    ],
    [
      q('Qual o papel do apoio de ar na fala profissional?', ['Aumentar o volume ao máximo', 'Controlar a pressão subglótica para sustentar frases sem forçar a laringe', 'Eliminar a respiração', 'Substituir a articulação'], 1, 'O apoio equilibra fluxo e resistência, protegendo as pregas vocais.'),
      q('A dicção precisa em microfone exige:', ['Superarticulação e volume máximo', 'Economia de movimento com clareza de vogais e consoantes', 'Afastar-se do microfone', 'Falar sem pausas'], 1, 'O microfone amplifica detalhes; excesso de movimento gera ruídos e artificialidade.'),
      q('Qual prática contribui para a higiene vocal?', ['Falar em voz alta por horas sem pausa', 'Hidratação, aquecimento progressivo e desaquecimento', 'Pigarretar frequentemente', 'Falar sobre ruído'], 1, 'Prevenção e rotina gradual preservam a função laringea.'),
      q('O aquecimento vocal deve ocorrer:', ['Apenas após a gravação', 'Antes da atividade, de forma progressiva e em intensidade moderada', 'Somente quando houver falha', 'Em volume máximo imediato'], 1, 'Preparar gradualmente reduz risco de lesão e melhora a resposta vocal.')
    ]),

  c('fonetica-fonologia', 'Fonética e Fonologia', 'Intermediário', 90,
    'Descrição e classificação dos sons da fala e sua organização no sistema linguístico do português.',
    'O curso apresenta os três níveis de análise da fala — articulatório, acústico e auditivo — e os princípios fonológicos relevantes a dicção, transcrição, adaptação de diálogos e sintetização de voz.',
    'Fonética e fonologia fornecem o vocabulário exato para descrever o que a boca faz, o que o ouvido percebe e como os sons se organizam em uma língua.',
    ['Transcrever e classificar vogais e consoantes do português', 'Distinguir fonema, alofone e arquifonema', 'Analisar sílaba, acentuação e processos fonológicos', 'Aplicar descrição fonética à prática de dublagem e dicção'],
    'Estudantes de linguística, fonoaudiologia, letras, dublagem e tecnologia de fala.',
    ['Transcrição fonética', 'Análise articulatória', 'Raciocínio fonológico', 'Aplicação à voz profissional'],
    'Noções de gramática e anatomia fonoarticulatória.',
    'Transcrição e análise de uma fala de 30 segundos com inventário de segmentos, processos fonológicos observados e recomendações articulatórias.',
    BIB_DUB,
    [
      m('Níveis de análise e transcrição', 'Define os instrumentos de descrição dos sons.', [
        l('Fonética articulatória, acústica e auditiva', 30, 'Os mesmos eventos podem ser descritos pelos órgãos que os produzem, pela forma da onda sonora ou pela percepção do ouvinte, fornecendo perspectivas complementares.'),
        l('Alfabeto Fonético Internacional (AFI)', 35, 'O AFI oferece notação unívoca para transcrever fala independentemente da ortografia, essencial para comparar pronúncias e diagnosticar desvios.'),
        l('Fonema, alofone e distribuição complementar', 35, 'Fonemas distinguem sentidos, enquanto alofones são realizações contextuais de um mesmo fonema, como a nasalização de vogais antes de nasal.'),
        l('Transcrição ampla e estreita', 30, 'A transcrição ampla registra fonemas; a estreita acrescenta detalhes articulatórios como nasalidade, duração e grau de abertura.')
      ]),
      m('Vogais e consoantes do português', 'Mapeia o inventário sonoro da língua.', [
        l('Sistema vocálico: altura, posterioridade e arredondamento', 40, 'As vogais do português organizam-se por posição da língua e configuração labial, com distinção entre vogais orais e nasais fonológicas.'),
        l('Diptongos, hiatos e vogais reduzidas', 35, 'A sequência de duas vogais na mesma sílaba ou em sílabas distintas altera a contagem silábica e o encaixe rítmico da fala adaptada.'),
        l('Consoantes: ponto e modo de articulação', 40, 'Classificar por local (bilabial, alveolar, palatal, velar) e modo (oclusiva, fricativa, nasal, lateral) permite corrigir trocas e planejar sincronia labial.'),
        l('Voz, aspiração e intensidade', 30, 'A vibração das pregas vocais distingue pares como /p/ e /b/, e o controle de força afeta a percepção e a transmissão em ambiente ruidoso.')
      ]),
      m('Sílaba, acento e prosódia', 'Examina a organização supra-segmental da fala.', [
        l('Estrutura silábica e peso', 35, 'Ato, rima e coda definem a estrutura da sílaba; sílabas pesadas e abertas recebem comportamentos rítmicos distintos.'),
        l('Acento lexical e regras de acentuação', 35, 'O acento tônico estrutura o ritmo da palavra e, na dublagem, deve coincidir com gestos e núcleos visuais quando possível.'),
        l('Entonação, tom e foco informativo', 40, 'A curva melódica distingue pergunta de afirmação e sinaliza o que é novo ou contrastivo na mensagem, mesmo com o mesmo texto segmental.'),
        l('Duração, pausa e ritmo', 35, 'A duração relativa de vogais e a distribuição de pausas constroem o andamento e a inteligibilidade do discurso.')
      ]),
      m('Processos e aplicações', 'Conecta descrição teórica ao uso profissional.', [
        l('Processos fonológicos no português', 40, 'Assimilação, dissilação, epêntese, síncope, apócope e palatalização explicam variações entre ortografia, fala cuidada e fala espontânea.'),
        l('Variação dialetal e registro', 35, 'Diferenças regionais e sociais de pronúncia são sistemáticas e devem ser consideradas na construção de personagens e na aceitabilidade da adaptação.'),
        l('Fonética aplicada à sincronização labial', 40, 'Conhecer o ponto articulatório de cada segmento permite selecionar palavras cuja configuração labial corresponda à imagem.'),
        l('Fonética e tecnologia de voz', 35, 'Reconhecimento e síntese de fala, alinhamento forçado e legendagem automática dependem de modelos fonéticos e prosódicos.')
      ])
    ],
    [
      q('A diferença entre fonema e alofone é que o alofone:', ['Sempre muda o sentido da palavra', 'É uma realização contextual de um mesmo fonema, sem distinguir sentidos', 'Só ocorre em vogais', 'É registrado pela ortografia'], 1, 'Alofones são variantes fonéticas de um mesmo unidade fonológica.'),
      q('A nasalização de uma vogal antes de consoante nasal no português é exemplo de:', ['Epêntese', 'Assimilação', 'Apócope', 'Hipérbole'], 1, 'O traço nasal da consoante propaga-se à vogal precedente.'),
      q('Conhecer o ponto de articulação das consoantes ajuda diretamente o dublador a:', ['Escolher roupas', 'Selecionar palavras compatíveis com movimentos labiais visíveis', 'Aumentar o brilho da imagem', 'Calcular a duração do filme'], 1, 'O ponto articulatório determina a configuração dos lábios e da boca na imagem.'),
      q('O AFI tem como finalidade:', ['Corrigir erros de ortografia', 'Transcrever os sons da fala de forma inequívoca e padronizada', 'Definir a acentuação gráfica', 'Substituir a fonologia'], 1, 'A notação fonéticaInternacional registra a pronúncia independentemente da escrita.')
    ]),

  c('sincronizacao-labial', 'Sincronização Labial', 'Intermediário', 90,
    'Técnicas de análise de visemas, marcação de folha e execução de fala sincronizada com a imagem.',
    'O curso especializa-se no domínio da sincronia visual: leitura de movimentos de boca quadro a quadro, correspondência entre fonemas e visemas, marcação de folha de adaptação e estratégias de correção em estúdio.',
    'A sincronização é o traço que distingue a dublagem de outras formas de atuação vocal e o principal fator de credibilidade percebida pelo público.',
    ['Identificar visemas e priorizar fechamentos bilabiais', 'Marcar entradas, saídas e núcleos na folha de adaptação', 'Executar fala com isocronia e sincronia silábica', 'Resolver conflitos entre fidelidade semântica e restrição visual'],
    'Dubladores e diretores de dublagem que desejam precisão técnica em cenas exigentes.',
    ['Análise quadro a quadro', 'Leitura de visemas', 'Cronometragem', 'Resolução de conflitos de adaptação'],
    ['Fundamentos da Dublagem ou técnica vocal básica.'],
    'Marcação e gravação de três cenas com diferentes graus de dificuldade (plano aberto, close com bilabiais e fala rápida sobreposta), com folha anotada e relatório de sincronia.',
    BIB_DUB,
    [
      m('Leitura da imagem', 'Treina o olhar para extrair pistas de sincronia.', [
        l('Visemas e classificação dos movimentos labiais', 35, 'Visemas são configurações visíveis da boca associadas a classes de sons; abertura, arredondamento e fechamento são as pistas mais legíveis.'),
        l('Bilabiais, dentais e vogais em primeiro plano', 40, 'Em close, p, b e m produzem fechamento inequívoco, enquanto vogais abertas e arredondadas exigem correspondência de timbre e forma labial.'),
        l('Entrada, saída e pausas da fala original', 35, 'Marcar com precisão o primeiro e o último quadro de fala e as pausas internas evita antecipação ou atraso perceptível.'),
        l('Sincronia com gestos e acentos tônicos', 35, 'Movimentos de cabeça, sobrancelhas e mãos costumam coincidir com sílabas tônicas, oferecendo referência além da boca.')
      ]),
      m('Folha e cronometragem', 'Converte a análise em documento de gravação.', [
        l('Leitura e marcação da folha de adaptação', 40, 'A folha registra tempo de entrada, duração, pausas, bilabiais críticos e notas de intenção em cada bloco de fala.'),
        l('Contagem de sílabas e densidade de fala', 40, 'Comparar sílabas por segundo entre original e adaptação prevê excesso ou escassez de texto antes da cabine.'),
        l('Estratégias de compressão e expansão', 40, 'Eliminar redundâncias, trocar perífrases por palavras curtas ou distribuir respirações permite ajustar duração sem perder sentido.'),
        l('Trabalho com texto não correspondente (loop e ad-lib)', 35, 'Quando a imagem mostra fala contínua sem inteligibilidade, preenche-se com texto funcional que respeite pausas e ritmo sem inventar sentido contraditório.')
      ]),
      m('Execução e correção', 'Leva a marcação à tomada.', [
        l('Ensaio com imagem e monitorização', 40, 'Ensaiar assistindo ao vídeo em loop e depois com o som original reduz a carga cognitiva durante a gravação.'),
        l('Priorização quando as restrições conflitam', 40, 'Em close com bilabiais evidentes, a sincronia visual pesa mais; em plano aberto, isocronia e intenção podem predominar.'),
        l('Correção de descompassos em cabine', 35, 'Ajustar a velocidade de ataque, alongar uma vogal ou refazer a frase com outra palavra corrige deslizes sem regravar a cena inteira.'),
        l('Autoanálise com checklist de sincronia', 35, 'Comparar a tomada com a referência quadro a quadro em entradas, saídas, bilabiais e acentos documenta o progresso.')
      ]),
      m('Casos complexos', 'Prepara para situações frequentes em estúdio.', [
        l('Fala sobreposta e discussões', 35, 'Diálogos simultâneos exigem marcação individual de picos e hierarquia de inteligibilidade na gravação e na mixagem.'),
        l('Efeitos vocais, gritos e risos', 35, 'Reações não verbais precisam coincidir com o esforço e a duração vistos na imagem, com cuidado para não forçar a voz.'),
        l('Cenas de animação e lipsync desenhado', 40, 'Na animação, a boca foi desenhada a partir de um áudio guia; a adaptação deve respeitar os visemas já fixados pelo estúdio de animação.'),
        l('Sincronia em documentários e entrevistas', 30, 'Em fala espontânea, pausas, hesitações e respirações fazem parte da autenticidade e devem ser preservadas na medida do possível.')
      ])
    ],
    [
      q('Qual classe de sons exige atenção prioritária quando o fechamento da boca é visível em close?', ['Vogais posteriores', 'Bilabiais (p, b, m)', 'Fricativas alveolares', 'Laterais'], 1, 'O fechamento dos lábios é visualmente inequívoco e perceptível mesmo para o público leigo.'),
      q('A isocronia na dublagem significa:', ['Mesmo timbre do ator', 'Mesma duração e mesmos instantes de início e fim da fala', 'Mesma língua de origem', 'Mesmo volume da trilha'], 1, 'O texto adaptado deve ocupar exatamente o mesmo intervalo temporal da fala original.'),
      q('O que registrar na folha de adaptação além do texto?', ['Somente o número do quadro', 'Entradas, saídas, pausas, bilabiais críticos e notas de intenção', 'Apenas o nome do ator', 'O orçamento da cena'], 1, 'A folha é a ferramenta que reconcilia texto, tempo e imagem durante a gravação.'),
      q('Em caso de conflito entre uma tradução literal e um bilabial evidente em close, a solução profissional prioriza:', ['A tradução palavra por palavra', 'Uma reescrita que preserve a intenção e corresponda ao movimento labial', 'A omissão da fala', 'O aumento de volume'], 1, 'A adaptação negocia sentido e verossimilhança visual,priorizando o que o espectador vê.')
    ]),

  c('atuacao-expressao-vocal', 'Atuação e Expressão Vocal', 'Básico', 50,
    'Presença, intenção e variação expressiva na voz falada para teatro, microfone e mídia.',
    'O curso trabalha a voz como veículo de presença e ação, integrando jogo dramático, leitura expressiva e controle de instrumentos vocais em situações de microfone e de palco.',
    'Voz expressiva não é voz "bonita": é uma voz capaz de comunicar intenção, relação e mudança interna com clareza e verdade.',
    ['Empregar presença e intenção na fala', 'Variar ritmo, altura, timbre e intensidade com critério', 'Expressar emoções sem estereótipos vocais', 'Adaptar a atuação a microfone e a sala'],
    'Atores iniciantes, dubladores, locutores, educadores e profissionais de comunicação.',
    ['Presença cênica e vocal', 'Variação expressiva', 'Escuta e improvisação', 'Consciência de meio'],
    'Nenhum pré-requisito.',
    'Gravação de três monólogos curtos com ficha de intenção e autoanálise de presença, ritmo e variedade expressiva.',
    BIB_DUB,
    [
      m('Presença e intenção', 'Desenvolve a base da atuação com a voz.', [
        l('Corpo presente e energia vocal', 25, 'Presença nasce de apoio corporal, respiração disponível e atenção ao interlocutor, não de esforço para "impressionar" com a voz.'),
        l('Objetivo e ação na fala', 30, 'Cada frase realiza uma ação sobre o outro: convencer, acalmar, ameaçar ou esconder, e essa ação orienta todas as escolhas vocais.'),
        l('Verdade emocional e economia', 25, 'A emoção emerge da circunstância e do objetivo; forçar tremor ou choro costuma produzir resultado artificial e cansaço vocal.'),
        l('Escuta e resposta', 25, 'A atuação ganha vida quando o intérprete realmente recebe o que vem antes de responder, em vez de apenas esperar sua vez de falar.')
      ]),
      m('Parâmetros da expressão', 'Treina o controle diferenciado do instrumento.', [
        l('Ritmo e pausa como pontuação dramática', 30, 'Acelerar quando o pensamento se precipita e pausar quando a decisão pesa comunica estado interno antes da palavra.'),
        l('Altura, intensidade e timbre', 30, 'Variação de altura e intensidade deve servir à intenção, enquanto o timbre é moldado por postura, ressonância e atitude.'),
        l('Acento e foco da frase', 30, 'Deslocar o acento muda o sentido da mesma frase, tornando a leitura interpretativa uma decisão semântica e não decorativa.'),
        l('Expressão sem clichês', 25, 'Evitar receitas prontas ("voz triste", "voz de vilão") e partir da circunstância específica produz personagens mais vivos.')
      ]),
      m('Do texto à cena', 'Aplica a expressão a materiais variados.', [
        l('Leitura de texto dramático e poético', 35, 'O texto dramático exige intenção e subtexto; o poético acrescenta atenção a imagens, cadência e silêncio entre versos.'),
        l('Monólogo e mudança de estado', 35, 'Mesmo sem interlocutor visível, um monólogo precisa de direção, destinatário imaginário e progressão emocional.'),
        l('Jogo de cena e improvisação vocal', 30, 'Improvisar com restrições de objetivo e ritmo desenvolve agilidade e reduz a dependência de marcações rígidas.'),
        l('Autoescuta e revisão', 25, 'Ouvir a própria gravação sem defender-se permite identificar monotonia, tensão e desvios entre intenção e resultado.')
      ]),
      m('Microfone e plateia', 'Adapta a expressão ao meio.', [
        l('Diferença entre palco e microfone', 30, 'No palco, amplitude e projeção alcançam a sala; no microfone, a economy de gestos e intensidade preserva detalhes e evita saturação.'),
        l('Presença sem Volume excessivo', 25, 'Intenção e atenção sustentam presença mesmo em fala baixa e próxima, característica valorizada em cabine.'),
        l('Trabalho em dupla e contracena', 30, 'Apoiar-se no parceiro, respeitar pausas e reagir com autenticidade constrói cena mais convincente do que performances isoladas.'),
        l('Rotina de prática e repertório', 25, 'Alternar leitura, exercícios de variação e gravações curtas desenvolve versatilidade de forma sustentável.')
      ])
    ],
    [
      q('A expressividade vocal eficaz nasce prioritariamente de:', ['Receitas de "voz triste" ou "voz alegre"', 'Objetivo, circunstância e relação do personagem', 'Aumento constante do volume', 'Imitação de celebridades'], 1, 'A intenção dramática organiza todos os parâmetros vocais.'),
      q('Deslocar o acento tônico de uma frase pode:', ['Alterar o sentido do que se diz', 'Apenas mudar o timbre', 'Não produzir efeito', 'Corrigir a respiração'], 0, 'O foco informativo muda o que é apresentado como novo ou contrastivo.'),
      q('No microfone, a presença vocal depende mais de:', ['Volume elevado', 'Intenção, apoio e clareza com economia de esforço', 'Distância máxima do microfone', 'Articulação exagerada'], 1, 'A captação próxima amplifica detalhes e torna a intensities controlada mais eficaz.'),
      q('A pausa na atuação vocal funciona como:', ['Falha de memória', 'Pontuação dramática que dá peso à ideia ou à reação', 'Obrigação técnica', 'Substituto da respiração'], 1, 'O silêncio dosado organiza ritmo e expectativa.')
    ]),

  c('locucao-profissional', 'Locução Profissional', 'Básico', 55,
    'Leitura de textos informativos, publicitários e institucionais com clareza, credibilidade e técnica de estúdio.',
    'O curso prepara o locutor para textos de rádio, vídeo institucional, comercial, e-learning e narrativa documental, abordando análise de texto, marcação, respiração, ritmo e relação com a trilha.',
    'Locução profissional combina neutralidade adequada e presença: nem declamação teatral, nem leitura mecânica.',
    ['Analisar texto e adaptar registro ao veículo e ao público', 'Marcar respirações, ênfases e ritmo', 'Manter dicção e continuidade ao longo de gravações longas', 'Trabalhar com trilha, tempo e indicações de edição'],
    'Locutores, comunicadores, educadores e produtores de conteúdo audiovisual.',
    ['Leitura clara e credível', 'Gestão de tempo e respiração', 'Adaptação de registro', 'Rotina de estúdio'],
    'Boa dicção e leitura em voz alta; técnicas de voz são retomadas no curso.',
    'Três locuções gravadas (institucional, informativa e comercial) com marcação de texto, ficha de registro e autoavaliação técnica.',
    BIB_DUB,
    [
      m('Registro e análise de texto', 'Define o tom adequado a cada finalidade.', [
        l('Função do texto e perfil do ouvinte', 25, 'Institucional, comercial, educativo e jornalístico exigem graus distintos de formalidade, proximidade e energia, definidos pelo objetivo e pelo veículo.'),
        l('Leitura prévia e compreensão integral', 25, 'Entender o sentido completo antes de marcar evita ênfases contraditórias e permite dar continuidade lógica a parágrafos longos.'),
        l('Marcação de ênfase, pausa e respiração', 30, 'Sinalizar pausas de sentido, respirações discretas e palavras-chave transforma o roteiro em guia de gravação reprodutível.'),
        l('Tom, credibilidade e naturalidade', 25, 'A credibilidade nasce de clareza, ritmo estável e ausência de posturas artificiais, mantendo a voz próxima do registro conversacional.'),
        l('Adaptação para mídias diferentes', 25, 'Rádio depende exclusivamente da voz; em vídeo, a locução dialoga com imagem e texto na tela sem repetir redundantemente o que se vê.')
      ]),
      m('Execução em estúdio', 'Garante consistência técnica.', [
        l('Postura, microfone e níveis', 30, 'Distância e ângulo estáveis, ganho ajustado e ausência de plosivas asseguram captação uniforme entre tomadas e sessões.'),
        l('Respiração em textos longos', 30, 'Distribuir respirações em pontos de sentido evita ofegância e mantém o fôlego ao longo de blocos extensos.'),
        l('Ritmo, tempo e duração', 30, 'Locuções comerciais e vinhetas têm duração fixa; ensaiar com cronômetro permite ajustar andamento sem comprimir a dicção.'),
        l('Correções, retomadas e emendas', 25, 'Ao errar, retomar desde o início da frase com o mesmo tom e energia facilita a edição sem costuras perceptíveis.')
      ]),
      m('Gêneros e aplicações', 'Exercita versatilidade de registro.', [
        l('Comercial e chamada para ação', 30, 'A mensagem deve ser clara, persuasiva e respeitar o tempo exato, sem soar apressada ou artificialmente entusiasmada.'),
        l('Vídeo institucional e treinamento', 30, 'A didática e a cadência favorecem a compreensão, com pausas que permitam ao espectador processar informações densas.'),
        l('Narrativa documental e audiolivro', 35, 'A narração sustenta ritmo e atmosfera, mantendo presença sem invadir o espaço de entrevistados e personagens.'),
        l('Notícia, pódcast e conversational', 30, 'O registro jornalístico privilegia precisão e economia; o pódcast admite maior proximidade e variação conversacional.')
      ]),
      m('Pós-gravação e carreira', 'Fecha o ciclo profissional.', [
        l('Escuta crítica e checklist de qualidade', 25, 'Verificar dicção, ruídos, nível, respirações, coerência de tom e duração antes de entregar reduz retrabalho.'),
        l('Noções de edição e tratamento básico', 25, 'Cortes, de-esser, compressão leve e normalização de loudness fazem parte da cadeia que o locutor deve compreender.'),
        l('Relacionamento com clientes e direção', 25, 'Esclarecer registro, prazo, uso e eventuais revisões antes da gravação previne divergências.'),
        l('Portfólio de áudio e atualização', 25, 'Manter demonstrações organizadas por gênero e atualizar repertório de leitura sustenta a evolução profissional.')
      ])
    ],
    [
      q('A marcação de texto antes da gravação serve para:', ['Substituir a compreensão do conteúdo', 'Registrar pausas, respirações e ênfases de modo reprodutível', 'Aumentar o volume', 'Eliminar a trilha'], 1, 'A partitura de leitura garante consistência entre tomadas e sessões.'),
      q('Em locução institucional, o registro mais adequado combina:', ['Declamação teatral e volume alto', 'Clareza, credibilidade e proximidade moderada', 'Voz infantil e aceleração', 'Silêncios longos a cada palavra'], 1, 'Naturalidade informativa e ritmo estável comunicam confiança.'),
      q('Ao cometer um erro durante a gravação, a melhor prática é:', ['Continuar até o fim sem avisar', 'Retomar desde o início da frase mantendo tom e energia iguais', 'Mudar o registro', 'Aumentar a distância do microfone'], 1, 'A retomada coerente permite emenda limpa na edição.'),
      q('Locuções com duração fixa exigem especialmente:', ['Leitura o mais rápida possível', 'Ensaio cronometrado e ajuste de andamento sem sacrificar dicção', 'Ausência de pausas', 'Volume máximo'], 1, 'O tempo é uma restrição técnica que se resolve com planejamento, não com pressa.')
    ]),

  c('direcao-de-dublagem', 'Direção de Dublagem', 'Avançado', 160,
    'Condução artística do elenco e do processo: escalação, leitura, notas em cabine, controle de continuidade e aprovação final.',
    'O curso forma o diretor de dublagem na interface entre texto adaptado, imagem, elenco e equipe técnica, cobrindo preparação de sessão, escalação, condução de tomadas, resolução de conflitos interpretativos e aprovação de mixagem.',
    'A direção de dublagem é uma função de liderança artística e técnica: garante que dezenas de decisões individuais resultem em uma obra coerente.',
    ['Preparar sessão, folhas e briefing para o elenco', 'Escalar vozes por compatibilidade e contraste', 'Dar notas interpretativas precisas em cabine', 'Supervisionar continuidade, edição e mixagem final'],
    'Diretores de dublagem, assistentes de direção, produtores de estúdio e atores de voz com experiência.',
    ['Liderança artística', 'Escuta crítica e diagnóstico', 'Gestão de sessão', 'Visão de cadeia completa'],
    ['Experiência em interpretação para dublagem e conhecimento do processo de estúdio.'],
    'Direção de uma sessão simulada de 5 minutos: escalação justificada, briefing, folhas marcadas, notas a dois intérpretes, log de tomadas e critérios de aprovação.',
    BIB_DUB,
    [
      m('Preparação e escalação', 'Organiza decisões antes da cabine.', [
        l('Análise integral da obra e do elenco original', 35, 'O diretor estuda personagens, relações, arco narrativo e estilo de atuação para definir a direção vocal de toda a produção.'),
        l('Escolha e escalação de vozes', 40, 'Compatibilidade de timbre, idade, energia e contraste entre personagens orienta a escalação, priorizando coerência de elenco sobre imitação literal.'),
        l('Preparação de folhas e marcações', 35, 'Folhas cronometradas com notas de intenção, bilabiais e entradas reduzem incerteza e tornam a sessão previsível.'),
        l('Briefing inicial e leitura de mesa', 35, 'Apresentar visão da obra, referências e regras de registro alinha o elenco antes da primeira tomada.')
      ]),
      m('Condução em cabine', 'Exerce liderança artística sob pressão de tempo.', [
        l('Direção de atuação: notas objetivas', 40, 'Notas eficazes descrevem objetivo, relação ou ajuste técnico verificável, evitando instruções vagas ou imitações de resultado.'),
        l('Equilíbrio entre verdade e sincronia', 40, 'Ao conflitar interpretação e encaixe labial, o diretor negocia soluções com adaptador e ator preservando a intenção da cena.'),
        l('Gestão de energia, fadiga e ritmo de sessão', 35, 'Planejar pausas, ordem de gravação e alternância de intensidades protege a voz do elenco e mantém a qualidade constante.'),
        l('Aprovação de tomadas e log de sessão', 35, 'Registrar tomadas aprovadas, observações e retomadas garante rastreabilidade para edição e futuras temporadas.')
      ]),
      m('Cadeia técnica e continuidade', 'Acompanha o material até a entrega.', [
        l('Integração com tradutor e adaptador', 40, 'Definir critérios de registro, vocabulário e prioridade de sincronia antes da adaptação evita reescritas em cabine.'),
        l('Supervisão de edição de diálogos', 35, 'Conferir cortes, respirações e continuidade de tom entre tomadas preserva a interpretação construída na gravação.'),
        l('Acompanhamento da mixagem e níveis', 40, 'A relação entre diálogo, trilha e efeitos afeta a inteligibilidade e o peso dramático da atuação.'),
        l('Continuidade entre episódios e temporadas', 35, 'Fichas de elenco, gravações de referência e notas de direção mantêm vozes e escolhas estáveis ao longo do tempo.')
      ]),
      m('Gestão e qualidade', 'Conduz o processo com responsabilidade.', [
        l('Planejamento de tempo e orçamento de estúdio', 30, 'Estimar páginas, número de personagens e complexidade de sincronia permite dimensionar horas de cabine e equipe.'),
        l('Relacionamento com cliente e distribuidora', 30, 'Alinhar expectativas sobre fidelidade, registro e aprovações reduces conflitos e retrabalho.'),
        l('Feedback ao elenco e desenvolvimento', 30, 'Conduzir retornos com respeito e critérios técnicos fortalece a confiança e eleva o nível das sessões seguintes.'),
        l('Critérios finais de aprovação', 30, 'Sincronia, inteligibilidade, coerência de personagem, níveis e emoção formam a lista de verificação antes da liberação.')
      ])
    ],
    [
      q('A escalação de vozes deve priorizar:', ['A imitação exata do ator original', 'Compatibilidade com o personagem e contraste coerente dentro do elenco', 'A voz mais conhecida do mercado', 'O menor custo independentemente do resultado'], 1, 'Coerência de elenco e verossimilhança dramaticam mais do que cópia literal.'),
      q('Uma nota de direção eficaz em cabine é aquela que:', ['Determina uma imitação exata de tom', 'Aponta objetivo, relação ou ajuste concreto e verificável', 'Substitua a leitura do ator', 'É dada apenas após a mixagem'], 1, 'Notas acionáveis traduzem intenção em mudança executável.'),
      q('Por que o diretor deve acompanhar a mixagem?', ['Porque a mixagem altera a perceção da atuação e sua inteligibilidade', 'Porque é o único modo de escalar atores', 'Porque substitui a adaptação', 'Porque define o roteiro'], 0, 'Níveis, trilha e efeitos influenciam diretamente o peso e a clareza do diálogo.'),
      q('O log de tomadas serve para:', ['Substituir o contrato', 'Rastrear tomadas aprovadas e observações para edição e continuidade', 'Calcular a bilheteria', 'Escolher a trilha musical'], 1, 'O registro técnico evita perdas e mantém consistência entre sessões.')
    ]),

  c('gravacao-edicao-de-voz', 'Gravação e Edição de Voz', 'Intermediário', 110,
    'Captação em estúdio, cadeia de sinal, tratamento digital, edição de diálogos e critérios de qualidade sonora.',
    'O curso cobre os aspectos técnicos da voz gravada: acústica de cabine, posicionamento de microfone, ganho, conversão, edição, limpeza, compressão, equalização e entrega de arquivos dentro de especificações.',
    'Uma interpretação excelente pode ser comprometida por captação inadequada; domínio técnico protege o trabalho artístico e garante compatibilidade com a mixagem.',
    ['Configurar cadeia de captação e ganho sem distorção', 'Aplicar técnicas de posicionamento e controle de ruído', 'Editar diálogos com cortes limpos e room tone', 'Aplicar tratamento corretivo com moderação e critério'],
    'Técnicos de áudio, editores de diálogo, dubladores que gravam em home studio e produtores audiovisuais.',
    ['Captação limpa', 'Edição precisa', 'Tratamento auditivo', 'Conformidade técnica'],
    ['Noções de áudio digital e prática de leitura em voz alta.'],
    'Sessão completa: gravar, editar e tratar duas cenas de diálogo com relatório de cadeia de sinal, níveis, cortes e especificações de entrega.',
    BIB_DUB,
    [
      m('Acústica e captação', 'Garante que o sinal gravado seja limpo desde a origem.', [
        l('Tratamento acústico e ruído de sala', 35, 'Absorção e isolamento reduzem reflexos e ruído externo, produzindo captação seca e consistente, facilitando edição e mixagem.'),
        l('Tipos de microfone e padrão polar', 40, 'Condensadores e dinâmicos com padrão cardioide predominam em voz, cada qual com resposta_transiente e sensibilidade adequadas a diferentes vozes.'),
        l('Posicionamento, distância e spray pop', 35, 'Eixo, distância e uso de filtro pop controlam proximidade, plosivas e efeito de proximidade, mantendo timbre estável entre tomadas.'),
        l('Ganho, headroom e conversão', 35, 'Ajustar ganho para picos com margem evita distorção digital e deixa espaço para processamento sem degradar o sinal.')
      ]),
      m('Edição de diálogos', 'Organiza o material gravado em sequência utilizável.', [
        l('Organização de sessão e tomadas', 30, 'Nomenclatura por cena, personagem e tomada e separação clara de arquivos evitam confusão em produções com muitos intérpretes.'),
        l('Cortes, fades e respirabilidade', 40, 'Cortes em pontos de silêncio ou cruzamento por zero, com fades curtos, eliminam estalos sem mutilar a naturalidade da fala.'),
        l('Room tone e preenchimento de silêncios', 35, 'O ambiente consistente entre frases evita "buracos" de silêncio absoluto que denunciam a edição e desagradam ao ouvido.'),
        l('Sincronia e alinhamento à imagem', 40, 'Ajustar o posicionamento de cada fala aos quadros de referência preserva entradas, saídas e bilabiais marcados pela direção.')
      ]),
      m('Tratamento e controle', 'Corrige problemas sem destruir a interpretação.', [
        l('Equalização corretiva e hiper-realce', 40, 'Remover rumble, excesso de grave ou ressonância problemática e realçar presença melhora clareza sem alterar a identidade da voz.'),
        l('Compressão e controle de dinâmica', 40, 'Relação, ataque, release e threshold ajustam variações de nível mantendo naturalidade e evitando bombeamento.'),
        l('Ruído, de-esser e reparo pontual', 35, 'Redução de ruído e sibilância exige moderação para não produzir artefatos metálicos ou lisping.'),
        l('Referência de nível e escuta comparativa', 35, 'Comparar em níveis calibrados e alternar processado/não processado impede que ganho mais alto seja confundido com qualidade.')
      ]),
      m('Entrega e documentação', 'Fecha o fluxo com especificações verificáveis.', [
        l('Formatos, sample rate e bit depth', 30, 'WAV PCM sem compressão, taxa e profundidade definidas pelo projeto preservam o sinal para a mixagem.'),
        l('Loudness e padrões de entrega', 30, 'Alvos de loudness e limites de pico padronizam a integração com diálogos de diferentes sessões e plataformas.'),
        l('Checklist de QC antes de enviar', 30, 'Checar cortes, cliques, ruído residual, sincronia, nomes e duração reduz devoluções e retrabalho.'),
        l('Backup, versionamento e arquivo', 25, 'Cópia em dois meios e versões identificadas protegem sessões que representam horas de estúdio.')
      ])
    ],
    [
      q('Por que manter headroom ao ajustar o ganho de gravação?', ['Para aumentar a saturação', 'Para evitar distorção digital e permitir processamento posterior', 'Para reduzir a taxa de amostragem', 'Para eliminar a room tone'], 1, 'Picos próximos de 0 dBFSClipam com facilidade durante edição ou processamento.'),
      q('A room tone em uma sessão de diálogos serve para:', ['Aumentar o volume da voz', 'Preencher silêncios com o ambiente consistente da sala, evitando cortes auditáveis', 'Substituir o microfone', 'Criar reverberação artificial'], 1, 'O silêncio absoluto entre falas soa artificial quando o restante da cena tem ambiente.'),
      q('Na compressão, um ataque muito rápido tende a:', ['Preservar todos os transientes', 'Abaixar os ataques e reduzir a naturalidade da fala', 'Eliminar sibilância', 'Aumentar a room tone'], 1, 'Ataque rápido comprime os primeiros instantes da palavra, podendo achatar a articulação.'),
      q('A escuta comparativa em níveis calibrados é importante porque:', ['Ganho mais alto parece sempre melhor', 'Evita confundir aumento de_volume com melhoria de qualidade', 'Elimina a necessidade de equalização', 'Acelera a gravação'], 1, 'Níveis descalibrados enviesam a avaliação de timbre e dinâmica.')
    ]),

  c('roteiro-cinematografico', 'Roteiro Cinematográfico', 'Intermediário', 100,
    'Escrita para tela: estrutura, cenas, diálogos, formatação padrão e reescrita orientada à produção.',
    'O curso apresenta o ofício do roteirista: do desenvolvimento de premissa e sinopse à estrutura em atos, construção de cenas, escrita de diálogos, formatação e revisão com direção.',
    'Um roteiro é um plano de ação para produção: precisa ser legível, filmável e dramaticamente eficiente, não um texto literário destinado à leitura silenciosa.',
    ['Desenvolver premissa, sinopse e tratamento', 'Estruturar narrativa em atos e beats', 'Escrever cenas com ação observável e diálogo funcional', 'Formatar e revisar roteiro conforme padrões de produção'],
    'Roteiristas, cineastas, criadores de séries, animadores e profissionais de comunicação.',
    ['Estrutura narrativa', 'Escrita de diálogo', 'Pensamento de produção', 'Revisão e reescrita'],
    'Leitura frequente de roteiros e obras de referência.',
    'Roteiro de curta-metragem de 5 a 8 páginas com sinopse, tratamento, primeira versão, notas de revisão e versão final formatada.',
    BIB_DUB,
    [
      m('Premissa e estrutura', 'Define o alicerce dramático antes de escrever cenas.', [
        l('Premissa, logline e conflito central', 30, 'Uma boa premissa articula protagonista, objetivo, obstáculo e aposta dramática em poucas frases, orientando todas as decisões seguintes.'),
        l('Estrutura em três atos e beats', 40, 'Setup, construção, ponto de virada, crise e resolução organizam a progressão de energia e as mudanças de estado do personagem.'),
        l('Personagem, desejo e arco de transformação', 40, 'Ação decorre do que o personagem quer e do que precisa aprender ou perder, tornando a regressão ou evolução legível.'),
        l('Tema e unidade de sentido', 30, 'O tema emerge da relação entre o conflito e as escolhas do personagem, sem ser enunciado didaticamente em diálogo.')
      ]),
      m('Cena e diálogo', 'Converte estrutura em material filmável.', [
        l('Entrada e saída de cena e valor dramático', 35, 'Cada cena inicia com uma necessidade e termina com mudança de valor (esperança→decepção, segurança→perigo), justificando sua existência.'),
        l('Ação observável em vez de exposição', 35, 'O que o personagem faz revela mais do que o que declara; exposição excessiva em diálogo é substituída por comportamento e indício.'),
        l('Diálogo com subtexto e registro', 40, 'Personagens raramente dizem exatamente o que sentem: intenção, reticência e conflito entre fala e ação tornam a conversa viva.'),
        l('Ritmo, economia e pontuação', 30, 'Cortar redundâncias e preservar pausas e interrupções ajusta o andamento sem empobrecer a relação entre personagens.')
      ]),
      m('Formato e linguagem de produção', 'Escreve para leitura rápida e orçamento.', [
        l('Formatação padrão: cena, ação, personagem, diálogo', 30, 'A convenção de layout permite que diretor, atores e produtores leiam e contem páginas com consistência.'),
        l('Aberturas, cortes e transições', 30, 'Indicações de câmera devem ser usadas com parcimônia e apenas quando afetam o sentido ou a filmabilidade da cena.'),
        l('Viabilidade, locações e continuidade', 35, 'Escrever cenas que podem ser filmadas com o recurso disponível é parte da responsabilidade do roteiro, especialmente em curtas.'),
        l('Roteiro para animação e para dublagem', 35, 'Na animação, cada beat implica desenho e movimento; na adaptação para dublagem, o diálogo precisa de margem para sincronização.')
      ]),
      m('Revisão e colaboração', 'Aperfeiçoa o texto com direção e elenco.', [
        l('Leitura em voz alta e teste de inteligibilidade', 30, 'Ouvir o diálogo em voz alta expõe artificialidades, repetições e comprimentos que a leitura silenciosa não percebe.'),
        l('Notas de direção e reescrita estrutural', 35, 'Diferenciar ajustes de fala de problemas de estrutura evita polir cenas que precisam ser reordenadas ou eliminadas.'),
        l('Continuidade e bíblia de personagens', 30, 'Fichas de nomes, idades, histórico e regras de mundo impedem contradições ao longo de episódios.'),
        l('Entrega, versionamento e proteção', 25, 'Versionar rascunhos e registrar data e autoria facilita o trabalho colaborativo e a gestão de direitos.')
      ])
    ],
    [
      q('O que define a função dramática de uma cena?', ['A quantidade de diálogo', 'A mudança de valor ou estado que ocorre entre entrada e saída', 'O número de personagens', 'A locação'], 1, 'Uma cena justifica-se quando altera a situação ou o estado do personagem.'),
      q('O subtexto em um diálogo corresponde a:', ['Uma legenda oculta', 'O que o personagem quer ou sente além do que diz literalmente', 'O texto cortado na edição', 'A trilha de fundo'], 1, 'A distância entre fala e intenção cria tensão e profundidade.'),
      q('A logline resume principalmente:', ['O orçamento', 'Protagonista, objetivo, obstáculo e aposta da história em uma ou duas frases', 'A ficha técnica completa', 'O elenco'], 1, 'A logline é a síntese que orienta desenvolvimento e comunicação do projeto.'),
      q('Por que ler o diálogo em voz alta durante a revisão?', ['Para aumentar o número de páginas', 'Para detectar artificialidade, repetição e problemas de ritmo', 'Para definir a iluminação', 'Para calcular a duração da música'], 1, 'A fala só se confirma quando pronunciada em seu ritmo real.')
    ]),

  c('dramaturgia', 'Dramaturgia', 'Intermediário', 110,
    'Teoria e prática da construção dramática: conflito, personagem, estrutura, tempo e escrita para palco e tela.',
    'O curso examina os princípios da dramaturgia Ocidental e contemporânea, articulando análise de obras clássicas e contemporâneas a exercícios de composição de cenas e desenvolvimento de personagens.',
    'Dramaturgia é a arquitetura do conflito: compreendê-la permite escrever e analisar narrativas com intenção, coerência e profundidade.',
    ['Analisar conflito, ação e estrutura em obras dramáticas', 'Construir personagens com desejo, contradição e arco', 'Dominar unidades de ação, tempo e espaço', 'Revisar cenas com critérios dramáticos'],
    'Roteiristas, dramaturgos, diretores, atores e estudantes de artes cênicas e audiovisuais.',
    ['Análise dramática', 'Composição de cena', 'Leitura crítica de texto', 'Pensamento estrutural'],
    'Leitura de peças e textos dramáticos recomendados ao longo do curso.',
    'Uma cena dramática de 3 a 5 páginas com ficha de personagens, mapa de conflito, análise de beats e relatório de reescrita.',
    BIB_DUB,
    [
      m('Elementos do drama', 'Estabelece o vocabulário da análise dramática.', [
        l('Ação, conflito e obstáculo', 35, 'O drama nasce quando um desejo encontra resistência; sem obstáculo, a cena vira descrição e perde energia e direção.'),
        l('Personagem: desejo, máscara e contradição', 40, 'Personagens convincentes sustentam contradições internas e estratégias adaptativas, revelando-se por escolhas sob pressão.'),
        l('Circunstância, tempo e lugar', 30, 'O contexto limita as possibilidades de ação e define o que está em jogo, tornando cada escolha significativa.'),
        l('Tema, ideia e ponto de vista', 30, 'A ideia da obra é o que ela propõe sobre o conflito, expressa pela ação e consequência, não por declarações dogmáticas.')
      ]),
      m('Estrutura e composição', 'Organiza a progressão dramática.', [
        l('Unidades de ação e beats', 40, 'Dividir a cena em unidades que mudam a relação de forças permite localizar onde a energia estagna ou salta sem transição.'),
        l('Exposição, complicação, crise e desfecho', 40, 'A progressão tradicional distribui informação e intensidade de modo que a crise obrigue o personagem a uma decisão irreversível.'),
        l('Ironia, suspense e surpresa', 35, 'A ironia dramática nasce da diferença entre o que o personagem sabe e o que o público sabe, gerando tensão sem artificialidade.'),
        l('Abertura e fechamento de cena', 30, 'O modo de entrar e sair determina o ritmo e a transição para a próxima unidade, evitando repetição de estados.')
      ]),
      m('Diálogo e forma', 'Aprofunda a linguagem cênica.', [
        l('Diálogo como ação e conflito', 40, 'Falar é fazer: cada fala tenta produzir um efeito no interlocutor, e a resistência desse efeito sustenta a troca.'),
        l('Silêncio, pausa e gesto', 30, 'O que não é dito e o comportamento físico carregam informação dramática e aliviam a dependência de explicações verbais.'),
        l('Formas abertas, episódicas e lineares', 35, 'Estruturas não lineares e episódicas exigem princípio de coerência próprio para que a fragmentação produza sentido.'),
        l('Adaptação entre palco e tela', 35, 'O palco privilegia continuidade de tempo e presença corporal; a tela permite montagem, ellipses e mudanças de escala.')
      ]),
      m('Análise e prática de escrita', 'Integra teoria e composição.', [
        l('Leitura dramatúrgica de uma obra', 40, 'Mapear personagens, objetivos, beats e pontos de virada de um texto de referência treina o diagnóstico estrutural.'),
        l('Exercício de conflito em espaço confinado', 35, 'Restringir tempo e lugar remove soluções fáceis e obriga a conflito e subtexto sustentados.'),
        l('Reescrita e corte', 35, 'Reduzir uma cena mantendo sua função dramática desenvolve economia e clareza.'),
        l('Crítica construtiva de cenas de colegas', 30, 'Avaliar com base em objetivo, mudança de valor e coerência de personagem torna o retorno útil e respeitoso.')
      ])
    ],
    [
      q('Sem qual elemento uma cena tende a perder força dramática?', ['Descrição de cenário', 'Um obstáculo ou resistência ao desejo do personagem', 'Indicação de iluminação', 'Nomes de personagens'], 1, 'O conflito entre desejo e resistência gera ação e sentido.'),
      q('A ironia dramática ocorre quando:', ['Todos sabem exatamente o que acontece', 'O público dispõe de informação que o personagem ignora', 'O personagem fala sempre a verdade', 'A cena não tem diálogo'], 1, 'A discrepância de conhecimento produce tensão e antecipação.'),
      q('Uma unidade de ação é identificada por:', ['Uma mudança na relação de forças ou no valor dramático', 'A troca de cenário', 'Um número fixo de falas', 'A entrada de um objeto'], 0, 'Beats são demarcados pelo que muda na situação, não por divisões mecânicas.'),
      q('No diálogo dramático, cada fala deve ser lida como:', ['Uma informação neutra', 'Uma ação que busca produzir efeito no interlocutor', 'Uma descrição do passado', 'Uma pausa preenchida'], 1, 'A fala é estratégia e relação, não mero transmissão de dados.')
    ]),

  c('direcao-cinematografica', 'Direção Cinematográfica', 'Avançado', 180,
    'Concepção e condução de cena: decupagem, direção de atores, movimento de câmera, luz e montagem.',
    'O curso aborda a função do diretor na transformação do roteiro em experiência audiovisual: análise e decupagem, direção de atuação, composição e lente, relacionamento com fotografia, som e montagem.',
    'Dirigir é tomar decisões coerentes sob restrições, mantendo uma visão de conjunto que alinhe atuação, imagem, ritmo e sentido.',
    ['Decupar roteiro com critérios de sentido e continuidade', 'Dirigir atores com objetivo e linguagem clara', 'Escolher enquadramento, lente e movimento a serviço da cena', 'Supervisionar montagem, som e coerência final'],
    'Cineastas, diretores de fotografia, produtores e realizadores de conteúdo audiovisual.',
    ['Visão de conjunto', 'Direção de atores', 'Decupagem e montagem', 'Liderança de equipe'],
    ['Conhecimento de roteiro, linguagem cinematográfica e produção audiovisual.'],
    'Decupagem completa de uma cena de duas páginas, ensaio com atores, plano de luz e câmera, e relatório de revisão da montagem.',
    BIB_DUB,
    [
      m('Interpretação e plano de direção', 'Define a intenção antes de filmar.', [
        l('Leitura de roteiro e visão da obra', 35, 'O diretor identifica o arco temático e emocional, a relação de forças em cada cena e o tom que unirá o conjunto.'),
        l('Decupagem e continuidade', 45, 'Transformar cenas em planos exige decidir o que mostrar, quando cortar e como preservar eixo, direção de olhar e ritmo.'),
        l('Plano de produção e prioridades', 35, 'Tempo, equipe, locação e orçamento definem escolhas de decupagem; priorizar o essencial protege a qualidade das cenas-chave.'),
        l('Comunicação da visão à equipe', 30, 'Referências, mapas e uma linguagem compartilhada alinham fotografia, arte, som e atuação antes das filmagens.')
      ]),
      m('Direção de atuação', 'Conduz performances com método.', [
        l('Trabalho com objetivo e circunstância', 40, 'Dar ao ator uma ação concreta e uma relação verdadeira produz resultados mais orgânicos do que instruções de emoção abstrata.'),
        l('Ensaio, marcações e blocagem', 40, 'Ensaiar o percurso e a relação espacial antes de ligar a câmera reduz insegurança e integra atuação com iluminação e foco.'),
        l('Direção em plano curto e continuidade', 35, 'Manter a mesma intensidade e ritmo entre tomadas fragmentadas exige referências claras e acompanhamento atento.'),
        l('Feedback no set e proteção do estado', 30, 'Notas objetivas e respeitosas, dadas no momento adequado, preservam a disponibilidade do ator.')
      ]),
      m('Imagem, luz e som', 'Coordena os departamentos que constroem a cena.', [
        l('Enquadramento, lente e profundidade', 40, 'Distância focal e posição de câmera definem compressão de planos, proximidade psicológica e relação do personagem com o ambiente.'),
        l('Movimento de câmera motivado', 40, 'A câmera move-se para revelar, acompanhar ou tensionar algo; movimento sem motivação distrai da atuação.'),
        l('Direção de fotografia e atmosfera', 40, 'Contraste, temperatura e direção de luz sustentam o clima e a continuidade temporal entre planos.'),
        l('Som de cena, ambiente e trilha', 35, 'Diálogo, ambience, Foley e música constroem a camada sonora que deve ser pensada desde a gravação.')
      ]),
      m('Montagem e finalização', 'Completa a escrita em sala de edição.', [
        l('Ritmo de montagem e ponto de corte', 40, 'Cortar no movimento, no olhar ou na palavra altera a energia da cena e conduz a atenção do espectador.'),
        l('Revisão de continuidade e clareza', 35, 'Conferir eixo, gestos, luz e som entre planos evita quebridas que quebram a imersão.'),
        l('Integração de efeitos, cor e mixagem', 35, 'A correção de cor e o balanceamento de áudio devem servir à intenção dramática, não demonstrar recursos técnicos.'),
        l('Teste com público e avaliação final', 30, 'Observar a reação de espectadores e revisar com critérios fecha o ciclo de direção.')
      ])
    ],
    [
      q('Um movimento de câmera motivado justifica-se por:', ['Preencher tempo', 'Revelar informação, acompanhar ação ou intensificar tensão dramática', 'Mostrar equipamento', 'Seguir uma regra fixa'], 1, 'A câmera deve ter finalidade narrativa ou emocional.'),
      q('Ao dirigir um ator, é mais eficaz fornecer:', ['Uma emoção abstrata para imitar', 'Um objetivo concreto, uma relação e uma circunstância', 'Uma cópia exata de outro intérprete', 'Apenas o texto decorado'], 1, 'Ação e circunstância produzem interpretação orgânica.'),
      q('A distância focal de uma lente afeta:', ['Apenas o peso do equipamento', 'A compressão de planos e a perspectiva percebida', 'O idioma do diálogo', 'A taxa de quadros'], 1, 'Lentes longas comprimem profundidade; lentes curtas acentuam a separação de planos.'),
      q('Na montagem, cortar no movimento costuma:', ['Interromper a continuidade', 'Sustentar fluidez e energia entre planos', 'Ocultar falhas de atuação sempre', 'Eliminar a necessidade de som'], 1, 'A correspondência de movimento cria ligação dinâmica entre planos.')
    ]),

  c('producao-audiovisual', 'Produção Audiovisual', 'Intermediário', 110,
    'Planejamento e execução de produções: orçamento, cronograma, equipe, locações, permissionamento e entrega.',
    'O curso organiza o fluxo de produção de filmes, séries e conteúdos institucionais, do desenvolvimento do projeto à entrega técnica, com ferramentas de orçamento, cronograma, contratação e gestão de riscos.',
    'Boa produção cria as condições para que a visão criativa se realize dentro do tempo e do orçamento, com segurança e conformidade legal.',
    ['Estruturar orçamento e plano de financiamento', 'Montar cronograma de pré, filmagem e pós', 'Dimensionar equipe, equipamentos e locações', 'Gerir riscos, permissões e entregas contratuais'],
    'Produtores, realizadores, gestores de conteúdo e profissionais de estúdio.',
    ['Planejamento e orçamento', 'Gestão de equipe e tempo', 'Conformidade e segurança', 'Entrega e distribuição'],
    ['Noções de linguagem audiovisual.'],
    'Plano de produção completo para um curta fictício: orçamento detalhado, cronograma de dias de filmagem, estrutura de equipe, plano de contingência e especificações de entrega.',
    BIB_DUB,
    [
      m('Desenvolvimento e orçamento', 'Transforma ideia em projeto viável.', [
        l('Tratamento, bíblia e escopo', 30, 'Definir duração, formato, público e intenção delimita o escopo e evita que o projeto cresça sem controle orçamentário.'),
        l('Rubricas de orçamento e reservas', 40, 'Equipe, equipamento, locação, transporte, alimentação, pós e imprevistos compõem um orçamento realista com percentual de contingência.'),
        l('Custos diretos, indiretos e custo de oportunidade', 35, 'Além dos gastos explícitos, é preciso contabilizar tempo da equipe, uso de patrimônio e encargos contratuais.'),
        l('Fontes de financiamento e incentivos', 30, 'Recursos próprios, patrocínio, editais e coprodução possuem exigências distintas de prestação de contas e prazos.')
      ]),
      m('Pré-produção', 'Resolve problemas antes de ligar a câmera.', [
        l('Cronograma e ordem de filmagem', 40, 'Agrupar cenas por locação, luz e elenco reduz tempo de montagem e evita pagamentos ociosos.'),
        l('Equipe, funções e contratação', 35, 'Definir responsabilidades, hierarquia e disponibilidade previne sobreposição de tarefas e lacunas operacionais.'),
        l('Locações, permissionamento e logística', 40, 'Vistoria técnica, autorizações, transporte, alimentação e plano de chuva fazem parte da viabilidade de cada locação.'),
        l('Plano de segurança eprimeiros socorros', 35, 'Avaliação de riscos, seguro, EPI e procedimentos de emergência protegem elenco e equipe em qualquer escala de produção.')
      ]),
      m('Filmagem e pós-produção', 'Executa e fecha o material.', [
        l('Dia de filmagem: fluxo e comunicação', 35, 'Chamada, preparação de cena, relatório de continuísta e relatório diário mantêm registro confiável do que foi captado.'),
        l('Gestão de mídia, backup e continuidade', 40, 'Duplicação de arquivos, nomenclatura e controle de cartões impedem perda de material e erros de edição.'),
        l('Fluxo de pós: edição, som, cor e VFX', 40, 'Cada etapa depende da anterior; definir versões, revisões e prazos evita ciclos infinitos de ajuste.'),
        l('Entrega técnica e masterização', 35, 'Formatos, resolução, loudness, legendas e arquivos de arquivo devem constar do contrato desde o início.')
      ]),
      m('Gestão e distribuição', 'Administra direitos e resultados.', [
        l('Direitos autorais, licenças e contratos', 40, 'Música, imagens, texto e contribuições de equipe exigem cessão ou licença documentada para evitar bloqueios na distribuição.'),
        l('Estratégia de lançamento e canais', 30, 'Festivais, plataformas, exibição institucional e redes exigem versões e materiais promocionais específicos.'),
        l('Prestação de contas e indicadores', 30, 'Comparar orçado e realizado e registrar lições aprendidas melhora a precisão dos projetos seguintes.'),
        l('Sustentabilidade e responsabilidade social', 25, 'Redução de desperdício, logística consciente e respeito à equipe são critérios de maturidade produtiva.')
      ])
    ],
    [
      q('A reserva de contingência no orçamento destina-se a:', ['Aumentar lucro', 'Cobrir imprevistos e variações sem comprometer a execução', 'Substituir o planejamento', 'Pagar apenas a direção'], 1, 'Imprevistos de locação, clima e equipamento são recorrentes em produção audiovisual.'),
      q('Agrupar cenas por locação no cronograma reduz principalmente:', ['O número de personagens', 'Tempo ocioso de montagem, transporte e deslocamento', 'A duração do roteiro', 'A qualidade da imagem'], 1, 'A ordem de filmagem otimiza recursos e dias de produção.'),
      q('Qual documento registra o material efetivamente captado a cada dia?', ['Roteiro original', 'Relatório de filmagem / continuidade', 'Contrato de distribuição', 'Orçamento inicial'], 1, 'O relatório diário sustenta a edição e a conferência de continuidade.'),
      q('Por que licenciar música e imagens antes da distribuição?', ['Porque melhora a compressão', 'Para evitar reivindicações de direitos e bloqueio da obra', 'Porque é exigido apenas em festivais', 'Para reduzir o loudness'], 1, 'A ausência de licença documentada impede exploração legal e comercial da obra.')
    ]),

  c('montagem-edicao-de-video', 'Montagem e Edição de Vídeo', 'Intermediário', 110,
    'Organização de projeto, ritmo de corte, continuidade, som, correção de cor e exportação.',
    'O curso desenvolve o ofício da montagem: importação e organização de mídia, seleção de tomadas, construção de ritmo e continuidade, integração de diálogo, trilha e efeitos, e entrega técnica.',
    'A montagem é uma reescrita do filme: decide o que o espectador vê, por quanto tempo e em que relação com o som.',
    ['Organizar mídia, bin e versões de edição', 'Construir ritmo de corte e continuidade espacial', 'Sincronizar e equilibrar camadas de áudio', 'Aplicar correção de cor e exportar conforme especificações'],
    'Editores, realizadores, youtubers, profissionais de comunicação e pós-produção.',
    ['Ritmo e estrutura', 'Continuidade e precisão de corte', 'Mixagem de trilha', 'Fluxo técnico e versionamento'],
    ['Noções de produção audiovisual.'],
    'Montagem de uma sequência de 2 minutos a partir de material fornecido, com três versões de ritmo, trilha sincronizada, correção de cor e ficha de exportação.',
    BIB_DUB,
    [
      m('Organização e fluxo', 'Estabelece base para editar sem perdas.', [
        l('Importação, estrutura de pastas e backup', 30, 'Projeto, mídia, áudio e gráficos em pastas padronizadas e com duplicação de segurança evitam arquivos offline e perdas.'),
        l('Bin, palavras-chave e seleção de takes', 35, 'Rotular tomadas por cena, qualidade e observação acelera a busca e torna a escolha de takes documentada.'),
        l('Timeline, trilhas e versões', 30, 'Separar vídeo, diálogo, ambiente, efeitos e música e versionar a linha do tempo permite experimentar sem destruir decisões.'),
        l('Especificações do projeto e taxa de quadros', 30, 'Resolução, aspecto e frame rate definidos no início evitam conversões problemáticas e perda de sincronia.')
      ]),
      m('Ritmo e continuidade', 'Constrói a leitura do filme.', [
        l('Corte no movimento, no olhar e na ação', 40, 'Cortes motivados por continuidade de gesto ou atenção produzem fluidez e reduzem a percepção de salto.'),
        l('Ritmo interno e ritmo de sequência', 40, 'A duração dos planos e a frequência de cortes modulam tensão, contemplação e urgência conforme a cena.'),
        l('Eixo, direção e match cut', 35, 'Respeitar a linha de eixo e usar correspondências de forma ou som mantém a orientação espacial e a coerência.'),
        l('Ellipse, montagem paralela e contraste', 35, 'Omitir tempo, alternar ações simultâneas ou opor imagens e sons cria sentido que não está em nenhum plano isolado.')
      ]),
      m('Áudio e cor', 'Completa a camada sensorial.', [
        l('Sincronização de diálogo e limpeza', 40, 'Alinhar labial, remover ruídos e manter room tone preserva inteligibilidade e naturalidade.'),
        l('Ambiente, Foley e trilha', 40, 'Camadas sonoras constroem espaço e emoção; o equilíbrio entre diálogo, efeitos e música define o peso de cada plano.'),
        l('Correção de cor e continuidade de luz', 40, 'Equalizar exposição e temperatura entre tomadas e aplicar grade coerente com a intenção dramática evita saltos visuais.'),
        l('Títulos, legendas e elementos gráficos', 30, 'Tipografia e animações devem integrar-se ao estilo e respeitar áreas seguras de exibição.')
      ]),
      m('Revisão e entrega', 'Fecha o ciclo com qualidade verificável.', [
        l('Review, notas e versionamento', 30, 'Ciclos de revisão com carimbos de data e lista de pendências evitam regressões e divergências.'),
        l('QC: imagem, som, cortes e continuidade', 35, 'Checar quadro a quadro pontos de corte, níveis de áudio, artefatos e sincronia antes de exportar.'),
        l('Exportação: codecs, bitrate e plataformas', 30, 'Cada destino impõe formatos e limites; exportar master de alta qualidade e versões específicas garante compatibilidade.'),
        l('Arquivo de projeto e reeditabilidade', 25, 'Conservar projeto com mídia linkada e documentação de plugins mantém a obra editável no futuro.')
      ])
    ],
    [
      q('Cortar "no movimento" significa:', ['Cortar quando a câmera está parada', 'Realizar a transição enquanto o gesto ou deslocamento está em curso, preservando continuidade', 'Cortar no meio de uma frase sempre', 'Aplicar transição de fade'], 1, 'A continuidade cinética costura os planos sem chamar atenção para o corte.'),
      q('A montagem paralela consiste em:', ['Repetir o mesmo plano', 'Alternar duas ou mais ações ocorrendo em tempos ou lugares distintos', 'Duplicar a trilha de áudio', 'Aplicar correção de cor'], 1, 'A alternância constrói relação de sentido, simultaneidade ou contraste entre as ações.'),
      q('Por que manter room tone na trilha de diálogo?', ['Para aumentar a loudness', 'Para evitar silêncio absoluto artificial entre falas', 'Para substituir a música', 'Para corrigir a perspectiva'], 1, 'O piso de ambiente mantém a continuidade sonora da cena.'),
      q('O master de alta qualidade deve ser gerado:', ['Apenas no formato comprimido de redes sociais', 'Antes das versões específicas para cada plataforma de entrega', 'Sem áudio', 'Sem conferência'], 1, 'O master preserva a melhor qualidade e serve de origem para todas as versões.')
    ]),

  c('fotografia-cinematografica', 'Fotografia Cinematográfica', 'Intermediário', 120,
    'Luz, lente, exposição, composição e movimento de câmera aplicados à narrativa audiovisual.',
    'O curso forma o diretor de fotografia em técnica e interpretação: medição de luz, contraste, temperatura, lentes, profundidade de campo, enquadramento, estabilização e continuidade visual.',
    'A fotografia não apenas ilumina: constrói atmosfera, hierarquia visual e subtexto, traduzindo a intenção da direção em imagem.',
    ['Medir e controlar exposição e contraste', 'Selecionar lentes e profundidade de campo com critério', 'Desenhar esquemas de luz coerentes com a cena', 'Garantir continuidade de luz e cor entre tomadas'],
    'Diretores de fotografia, cineoperadores, iluminadores e realizadores.',
    ['Técnica de exposição e luz', 'Composição e lente', 'Direção de atmosfera', 'Continuidade e controle'],
    ['Noções de produção audiovisual e linguagem cinematográfica.'],
    'Plano de fotografia de uma cena: diagrama de luz, tabela de exposição, escolha de lentes e profundidade, testes de contraste e continuidade entre dois ângulos.',
    BIB_DUB,
    [
      m('Exposição e sensor', 'Domina a base técnica da imagem.', [
        l('Abertura, obturador, ISO e paralaxe', 35, 'Esses três parâmetros controlam quantidade de luz, motion blur e ruído, com trade-offs que afetam diretamente a estética e a continuidade.'),
        l('Curva de tons, latitudes e clipping', 35, 'Conhecer a latitude do sensor e evitar cortes de altas e baixas luzes preserva informação para a correção de cor.'),
        l('Temperatura de cor e balanço de branco', 30, 'A temperatura da fonte e o balanço escolhido definem a paleta global e a percepção de ambiente e época.'),
        l('Medição de luz e referência de contraste', 35, 'Medir ponto-chave e razão de contraste permite reproduzir a mesma atmosfera em diferentes ângulos e dias de filmagem.')
      ]),
      m('Lentes e enquadramento', 'Escolhe o olhar da câmera.', [
        l('Distância focal, campo de visão e compressão', 40, 'Lentes curtas ampliam o campo e enfatizam profundidade; longas reduzem o campo e comprimem planos, aproximando o fundo do sujeito.'),
        l('Profundidade de campo e foco seletivo', 40, 'Abertura, distância focal e distância ao assunto determinam o que permanece nítido, dirigindo a atenção dentro do quadro.'),
        l('Composição, regra dos terços e espaço', 35, 'Enquadramento, peso visual e espaço dejado à frente do olhar comunicam intenção e estado psicológico.'),
        l('Nível de câmera, altura e ângulo', 30, 'A altura da câmera identifica o ponto de vista e constrói relação de poder ou identificação com o personagem.')
      ]),
      m('Luz e atmosfera', 'Desenha o clima luminoso da cena.', [
        l('Luz principal, preenchimento e recorte', 40, 'A razão entre chave e preenchimento controla dureza e contraste, enquanto a contraluz destaca contornos e profundidade.'),
        l('Qualidade da luz: dura, difusa e motivada', 40, 'A origem da luz na cena (janela, luminária, sol) justifica direção e dureza, tornando a imagem coerente e convincente.'),
        l('Esquemas de luz e expressão dramática', 40, 'Luz alta, baixa, lateral, de silhueta e rembrandt produzem leituras emocionais distintas do mesmo rosto.'),
        l('Filtros, difusores e controle de reflexos', 30, 'Acessórios e flags moldam o feixe e evitam reflexos indesejados, preservando contraste e limpeza.')
      ]),
      m('Movimento e continuidade', 'Mantém coerência ao longo da filmagem.', [
        l('Estabilização, tripé, gimbal e shoulder', 35, 'Cada suporte imprime um grau de estabilidade e presença física, adequado a diferentes intenções narrativas.'),
        l('Pan, tilt, dolly e seguimento', 40, 'O movimento deve nascer da ação e da atenção, com início e fim controlados e velocidade coerente.'),
        l('Registro de setup e diagramas de luz', 30, 'Fotografar e anotar posições, ângulos, lentes e potências permite reconstruir a iluminação entre tomadas e dias.'),
        l('Integração com direção de arte e cor', 35, 'Paleta de cenário, figurino e grade final devem ser planejadas em conjunto para que a luz revele, e não conflite, com o desenho visual.')
      ])
    ],
    [
      q('Qual parâmetro controla principalmente o desfoque de movimento (motion blur)?', ['ISO', 'Ângulo/velocidade do obturador', 'Balanço de branco', 'Profundidade de bit'], 1, 'Obturador mais lento aumenta o tempo de exposição e o arrasto de movimento.'),
      q('Uma lente de longa distância focal tende a:', ['Ampliar o campo e afastar planos', 'Comprimir a perspectiva e aproximar visualmente o fundo', 'Aumentar a profundidade de campo sempre', 'Eliminar a necessidade de luz'], 1, 'A lente teleobjetiva reduz a percepção de distância entre primeiro plano e fundo.'),
      q('A razão entre luz principal e preenchimento determina:', ['A taxa de quadros', 'O contraste e a dureza da modelagem', 'O formato de arquivo', 'A duração da cena'], 1, 'Mais preenchimento suaviza sombras; menos preenchimento aumenta contraste e dramaticidade.'),
      q('Luz motivada significa que a iluminação:', ['Ignora a cena', 'Tem origem justificada por uma fonte presente ou implícita no mundo da história', 'Usa apenas LED', 'É sempre difusa'], 1, 'A motivação torna a direção e a qualidade da luz coerentes com o espaço filmado.')
    ]),

  c('linguagem-historia-do-cinema', 'Linguagem e História do Cinema', 'Básico', 50,
    'Evolução histórica do cinema e vocabulário de análise formal: montagem, plano-sequência, som, gênero e autoria.',
    'O curso introduz a história do cinema dos primórdios ao audiovisual contemporâneo, articulando marcos técnicos e estéticos a ferramentas de análise de linguagem: enquadramento, montagem, som e narrativa.',
    'Conhecer a história da linguagem cinematográfica permite situar escolhas contemporâneas e desenvolver repertório crítico fundamentado.',
    ['Reconhecer marcos históricos e movimentos cinematográficos', 'Analisar plano, enquadramento, montagem e som', 'Distinguir modalidades de montagem e plano-sequência', 'Escrever análise formal de uma sequência'],
    'Estudantes de cinema, comunicação, artes, profissionais de audiovisual e cinéfilos em formação estruturada.',
    ['Análise fílmica', 'Repertório histórico', 'Vocabulário técnico', 'Leitura crítica contextualizada'],
    'Nenhum pré-requisito.',
    'Análise formal de uma sequência de 3 minutos: decupagem estimada, função dos cortes, uso de som e relação com o contexto histórico do filme.',
    BIB_DUB,
    [
      m('Origens e formação da linguagem', 'Acompanha a invenção e os primeiros sistemas narrativos.', [
        l('Pré-cinema e invenção do movimento fotográfico', 25, 'Experimentos ópticos do século XIX e a fotografia em sequência precederam o cinema, que nasceu da projeção de imagens em movimento.'),
        l('Melies, Lumière e os dois caminhos', 30, 'A registro documental dos irmãos Lumière e a invenção de truques e ficção de Méliès definem duas vocações que se entrelaçam até hoje.'),
        l('Griffith e a sintaxe da montagem', 30, 'A alternância de planos, o close-up e a continuidade narrativa sistemática estabeleceram a gramática clássica de Hollywood.'),
        l('Cinema mudo, intertítulos e acompanhamento musical', 25, 'Sem diálogo gravado, a narrativa apoiava-se em gestos, composição e música ao vivo, exigindo economia expressiva própria.')
      ]),
      m('Escolas, movimentos e som', 'Percorre transformações estéticas e tecnológicas.', [
        l('Expressionismo alemão e luz como expressão', 30, 'Decoração angular, sombras marcadas e desequilíbrio formal traduziam estado psicológico e influenciaram o cinema de terror e noir.'),
        l('Montagem soviética e conflito de planos', 35, 'Eisenstein, Pudovkin e Kuleshov investigaram o sentido gerado pela justaposição de imagens, não apenas pela continuidade.'),
        l('Chegada do som e reconfiguração da atuação', 30, 'O som sincronizado transformou interpretação, decupagem e gravação, tornando diálogo e ambiente como parte da construção de sentido.'),
        l('Neorrealismo, nouvelle vague e cinema moderno', 35, 'Locações reais, atores não profissionais, câmera ágil e ruptura de convenções ampliaram o vocabulário narrativo do século XX.')
      ]),
      m('Elementos de análise formal', 'Oferece instrumentos para ler qualquer filme.', [
        l('Plano, enquadramento e composição', 30, 'Tamanho de plano, ângulo, profundidade e posição dos elementos organizam a informação e a hierarquia dramática.'),
        l('Montagem clássica, analítica e paralela', 35, 'Cada sistema de corte produz efeitos distintos de continuidade, ritmo, omissão e construção de sentido.'),
        l('Plano-sequência e duração', 30, 'A filmagem em plano contínuo desloca o trabalho de montagem para dentro do quadro e do movimento de câmera e atores.'),
        l('Som diegético, extradiegético e silêncio', 30, 'A distinção entre sons que pertencem ao mundo da história e sons externos permite analisar a camada sonora com precisão.')
      ]),
      m('Cinema contemporâneo e contexto', 'Conecta forma, tecnologia e sociedade.', [
        l('Digital, cor e novos formatos de exibição', 30, 'A captura digital, a grade colorimétrica e as plataformas de streaming alteraram estética, orçamento e duração das obras.'),
        l('Gênero, bilheteria e circuitos de festivais', 30, 'Gêneros organizam expectativas e convenções, enquanto festivais e mercados definem visibilidade e financiamento.'),
        l('Representação, olhar e crítica cultural', 35, 'Analisar quem filmina, quem é filmado e como é enquadrado confronta escolhas formais com questões de representação.'),
        l('Metodologia de análise fílmica', 30, 'Descrever, decupar, interpretar e contextualizar em etapas distintas evita confundir impressão pessoal com análise fundamentada.')
      ])
    ],
    [
      q('A chamada "montagem soviética" enfatizava:', ['A ausência de cortes', 'O sentido gerado pelo conflito e pela justaposição entre planos', 'Apenas a continuidade invisível', 'A gravação em estúdio'], 1, 'Teóricos como Eisenstein investigaram o choque entre imagens como gerador de ideia e emoção.'),
      q('Som diegético é aquele que:', ['Pertence ao mundo narrativo da cena, podendo ser ouvido pelos personagens', 'É sempre música de trilha', 'Não pode ser gravado', 'Substitui o diálogo'], 0, 'O som diegético tem fonte dentro da história, como conversa, rua ou rádio ligado.'),
      q('O plano-sequência desloca a construção da cena para:', ['Apenas a trilha sonora', 'O interior do quadro, a atuação e o movimento de câmera', 'Os intertítulos', 'A legendagem'], 1, 'Sem cortes, ritmo e hierarquia dependem da encenação e da câmera.'),
      q('Méliès é associado historicamente a:', ['Documentário puro', 'Ficção, truques e imaginação visual no cinema primitivo', 'Invenção do cinema digital', 'Teoria da montagem soviética'], 1, 'Seu trabalho estabeleceu o cinema como meio de fabulação e efeitos especiais.')
    ])
];