/**
 * Compilador didático do Instituto Astrolábio.
 * Combina a semente conceitual única de cada aula com lentes metodológicas
 * específicas da área e um léxico de aprofundamento técnico, produzindo
 * uma sequência didática completa: introdução → desenvolvimento →
 * aprofundamento → aplicação → estudo de caso → síntese → exercícios.
 */

export const AREAS = [
  {
    id: 1, slug: 'medicina-saude', name: 'Medicina e Ciências da Saúde', short: 'Saúde',
    icon: 'HeartPulse', accent: '#2A7B76',
    description: 'Formação científica em ciências biomédicas, cuidado, saúde coletiva e raciocínio clínico, com rigor anatomofisiológico e base evidencial.',
    lenses: [
      { name: 'Correlação estrutura–função', text: 'Em ciências biomédicas, a forma de uma estrutura e sua função são indissociáveis: alterações morfológicas em qualquer nível de organização (celular, tecidual, orgânico ou sistêmico) repercutem diretamente na fisiologia e se manifestam como sinais e sintomas. Por isso, o estudo de um mecanismo deve sempre começar pela identificação do substrato anatômico que o sustenta e pela escala em que ele opera.' },
      { name: 'Homeostase e retroalimentação', text: 'A manutenção do meio interno depende de circuitos regulatórios que integram um receptor, um centro integrador e um efetor, operando predominantemente por retroalimentação negativa. Quando a resposta excede ou falha em compensar o desvio, instala-se um quadro de disfunção; reconhecer qual elo do circuito foi rompido é o passo elementar da análise fisiopatológica.' },
      { name: 'Hierarquia de organização biológica', text: 'O organismo humano é lido em níveis escalonados — molecular, celular, tecidual, orgânico, sistêmico e organísmico. Um mesmo fenômeno recebe explicações complementares em cada nível, e a competência clínica consiste em traduzir achados de um nível para outro sem perder a especificidade: de uma alteração bioquímica a um sinal observável à beira-leito.' },
      { name: 'Raciocínio clínico baseado em evidências', text: 'A conduta profissional integra dados anamnésticos, exame físico, investigação laboratorial e imagem, ponderados pela probabilidade pré-teste e pela qualidade da evidência disponível. Hipóteses devem ser formuladas, testadas e revisadas; correlações não estabelecem causalidade, e a ausência de um achado não exclui automaticamente uma hipótese.' },
      { name: 'Nosologia e classificação', text: 'A organização do conhecimento médico em entidades nosológicas, síndromes e mecanismos permite padronizar linguagem, facilitar a comunicação entre profissionais e orientar protocolos. Toda classificação é um modelo provisório, sujeito a revisão à medida que novos dados moleculares e epidemiológicos alteram a compreensão de uma doença.' }
    ],
    practice: 'Análise guiada de caso clínico fictício com identificação de estrutura afetada, mecanismo fisiopatológico, variáveis a investigar e plano de estudo complementar.',
    case: 'Estudo de caso: paciente adulto apresenta quadro agudo com sinais vitais alterados e alteração laboratorial compatível com o tema da aula. A atividade solicita a construção de uma cadeia causal usando os níveis molecular, tecidual e sistêmico, distinguindo achados primários de manifestações secundárias e justificando cada exame solicitado.',
    refs: [
      'Guyton & Hall. Textbook of Medical Physiology. 14ª ed. Elsevier.',
      'Moore, Dalley & Agur. Clinically Oriented Anatomy. 9ª ed. Wolters Kluwer.',
      'Robbins, Cotran & Kumar. Robbins & Cotran Pathologic Basis of Disease. 10ª ed. Elsevier.',
      'Ross & Pawlina. Histology: A Text and Atlas. 8ª ed. Wolters Kluwer.',
      'Goodman & Gilman. The Pharmacological Basis of Therapeutics. 14ª ed. McGraw-Hill.'
    ]
  },
  {
    id: 2, slug: 'desenho-artes-animacao', name: 'Desenho, Artes e Animação', short: 'Artes & Animação',
    icon: 'Palette', accent: '#B4643A',
    description: 'Do desenho de observação à direção de arte e à animação quadro a quadro: método, geometria, anatomia, cor, movimento e narrativa visual.',
    lenses: [
      { name: 'Construção e decomposição formal', text: 'O desenho profissional não parte do contorno, mas da estrutura: formas primárias, eixos, planos e proporções estabelecem a arquitetura da imagem antes de qualquer detalhe. Decompor um assunto em volumes simples permite corrigir perspectiva, escala e peso sem comprometer a etapa de acabamento.' },
      { name: 'Leitura de luz, valor e profundidade', text: 'A forma só se torna legível pela organização de valores — a relação entre luz, sombra própria, sombra projetada e luz refletida. Hierarquizar esses tons e controlar o contraste entre primeiro, segundo e terceiro planos cria profundidade convincente e dirige o olhar do espectador.' },
      { name: 'Continuidade e economia de movimento', text: 'Em animação, cada desenho existe em função do anterior e do seguinte: o movimento é percebido pela mudança de formas ao longo do tempo, não por cada imagem isolada. Timing define a duração e o peso da ação; spacing distribui os desenhos intermediários e determina aceleração, desaceleração e fluidez.' },
      { name: 'Intenção narrativa e direção de atenção', text: 'Toda escolha visual — enquadramento, composição, paleta, silhueta, ritmo de corte — comunica uma intenção dramática. A direção de arte consiste em subordinar esses parâmetros à leitura da cena, eliminando ruído visual e reforçando o que a narrativa exige que o público perceba.' },
      { name: 'Iteração, teste e refinamento', text: 'O processo criativo profissional avança por ciclos de bloqueio, teste e revisão: thumbnails, animatics, testes de movimento e revisão de linha limpa. A validação precoce reduz retrabalho e transforma decisões subjetivas em problemas verificáveis de legibilidade, ritmo e coerência.' }
    ],
    practice: 'Exercício de bancada: blocagem em formas primárias, teste de leitura em escala reduzida, revisão de proporções e registro de duas iterações com justificativa das correções.',
    case: 'Estudo de caso de produção: uma sequência de 6 segundos apresenta falha de legibilidade e movimento flutuante. O exercício pede diagnosticar os problemas de silhueta, timing e spacing, propondo uma nova folha de exposição e critérios de revisão.',
    refs: [
      'Thomas & Johnston. The Illusion of Life: Disney Animation. Abbeville Press.',
      'Lasseter. Principles of Traditional Animation Applied to 3D Computer Animation. SIGGRAPH, 1987.',
      'Bridgman. Complete Guide to Drawing from Life. Sterling.',
      'Gurney. Color and Light: A Guide for the Realist Painter. F+W Media.',
      'Katz. The Visual Story: Creating the Visual Structure of Film, TV and Digital Media. Focal Press.'
    ]
  },
  {
    id: 3, slug: 'dublagem-audiovisual', name: 'Dublagem e Audiovisual', short: 'Dublagem & AV',
    icon: 'Mic2', accent: '#8B5E83',
    description: 'Interpretação vocal, tradução audiovisual, sincronização, direção de atuação, captação e linguagem cinematográfica.',
    lenses: [
      { name: 'Sincronia como sistema de restrições', text: 'A dublagem é uma forma de tradução audiovisual submetida a restrições simultâneas: isocronia (duração), sincronia labial (aberturas e fechamentos bilabiais), sincronia cinética (gestos e acentos tônicos) e sincronia de caracterização (timbre, idade, temperamento). A solução nunca é literal, mas uma negociação prioritizada entre fidelidade semântica e verossimilhança perceptiva.' },
      { name: 'Voz como instrumento e como personagem', text: 'A atuação vocal combina respiração, apoio diafragmático, ressonância, articulação, ritmo e intensidade. Esses parâmetros técnicos não são fim em si: organizam a hidratação, a projeção e a durabilidade do trabalho em estúdio e constroem a identidade psicológica e física do personagem.' },
      { name: 'Leitura interpretativa e subtexto', text: 'Antes de gravar, o intérprete analisa a intenção da fala, a relação entre personagens, o conflito da cena e o que permanece não dito. A leitura técnica identifica pausas, acentos e parametrizações; a leitura dramática transforma esses dados em uma ação vocal com direção e objetivo.' },
      { name: 'Cadeia técnica de produção', text: 'Do roteiro adaptado à mixagem final, cada etapa da cadeia — adaptação, cronometragem, direção, captação, edição de diálogos e mixagem — introduz decisões que afetam as seguintes. A qualidade percebida depende da consistência entre todas elas e de critérios objetivos de gramática técnica: níveis, ruído de sala, cortes e respirabilidade.' },
      { name: 'Gramática e continuidade audiovisual', text: 'Imagem e som constroem sentido por seleção, montagem e sincronia. A continuidade de eixo, de luz, de som ambiente e de ritmo de montagem garante que a audiência compreenda a ação sem esforço; a quebra deliberada dessas regras só é eficaz quando motivada pela narrativa.' }
    ],
    practice: 'Exercício de estúdio: aquecimento vocal, leitura interpretativa com marcação de intenção, cronometragem de fala em folha de adaptação e gravação de duas tomadas para autoanálise de dicção, respiração e sincronia.',
    case: 'Estudo de caso de adaptação: um diálogo de 11 segundos contém três fechamentos labiais evidentes e uma pausa dramática. O estudante deve propor uma reescrita em português que preserve a intenção, respeite a isocronia e resolva os bilabiais, justificando cada troca.',
    refs: [
      'Machado, I. A. Tradução e Dublagem: um estudo sobre sincronização. Editora da UnB.',
      'Agost Canós, R. "Dubbing". In: Encyclopedia of Translation and Interpretation (ENTI), AIETI, 2022.',
      'Bordwell, D. & Thompson, K. Film Art: An Introduction. 12ª ed. McGraw-Hill.',
      'Rabiger, M. Directing the Documentary. 7ª ed. Focal Press.',
      'Owens, J. & Millerson, G. The Technique of Sound Recording and Reproduction. Focal Press.'
    ]
  },
  {
    id: 4, slug: 'tecnologia-computacao', name: 'Tecnologia e Computação', short: 'Computação',
    icon: 'Cpu', accent: '#2B5D9E',
    description: 'Fundamentos teóricos e engenharia prática: algoritmos, sistemas, dados, redes, segurança, inteligência artificial e arquitetura.',
    lenses: [
      { name: 'Abstração e modelo computacional', text: 'A computação resolve problemas construindo modelos: estados, operações e invariantes que capturam o essencial de um domínio e descartam o acidental. A qualidade de uma solução começa pela escolha do modelo adequado, pois ele determina quais propriedades podem ser provadas, testadas e evoluídas.' },
      { name: 'Complexidade e trocas de projeto', text: 'Todo recurso é finito: tempo de execução, memória, largura de banda, consistência e custo. Analisar complexidade assintótica e medir comportamento empírico permite tomar decisões de engenharia conscientes, em vez de otimizações intuitivas que resolvem um gargalo criando outro.' },
      { name: 'Invariantes, contratos e verificação', text: 'Sistemas confiáveis mantêm invariantes explícitos mesmo diante de falhas parciais, concorrência e entradas adversariais. Contratos de interface, validação nas fronteiras e testes automatizados transformam suposições em propriedades verificáveis ao longo do ciclo de vida do software.' },
      { name: 'Separação de responsabilidades e escalabilidade', text: 'A decomposição modular em componentes com interfaces estáveis reduz o acoplamento e permite evoluir, testar e escalar partes do sistema de forma independente. Arquitetura é a disciplina de decidir onde ficam os limites e quais dependências são aceitáveis.' },
      { name: 'Método científico aplicado à engenharia', text: 'Hipótese, experimento controlado, medição e revisão por pares (code review) são práticas tan essenciais em engenharia de software quanto em laboratório. Reproduzir um defeito antes de corrigi-lo e medir o efeito da mudança separa correção de sorte.' }
    ],
    practice: 'Laboratório prático: implementar ou configurar o mecanismo estudado em ambiente controlado, instrumentar métricas relevantes, testar casos-limite e documentar decisões e limitações.',
    case: 'Estudo de caso de engenharia: um sistema em produção apresenta degradação sob carga. A atividade pede formular hipóteses, desenhar um experimento de medição, identificar o componente responsável e propor uma correção com análise de trade-offs.',
    refs: [
      'Cormen, Leiserson, Rivest & Stein. Introduction to Algorithms. 4ª ed. MIT Press.',
      'Sommerville. Software Engineering. 10ª ed. Pearson.',
      'Tanenbaum. Computer Networks. 5ª ed. Pearson.',
      'Goodfellow, Bengio & Courville. Deep Learning. MIT Press.',
      'Silberschatz, Galvin & Gagne. Operating System Concepts. 10ª ed. Wiley.'
    ]
  },
  {
    id: 5, slug: 'musica-producao-musical', name: 'Música e Produção Musical', short: 'Música',
    icon: 'Music2', accent: '#A07A2E',
    description: 'Teoria, harmonia, composição, execução instrumental, técnica vocal e cadeia de produção musical digital.',
    lenses: [
      { name: 'Estrutura e função harmônica', text: 'Um acorde raramente funciona de modo isolado: seu sentido depende da relação com o centro tonal, da tensão que instaura e da expectativa de resolução. Analisar função (tônica, subdominante, dominante) e condução de vozes explica por que uma progressão soa estável, suspensa ou surpreendente.' },
      { name: 'Ritmo, métrica e phrasing', text: 'A organização temporal da música envolve pulsação, métrica, acento, subdivisão e fraseado. A expressão nasce da negociação entre a grade rítmica e microvariações de ataque, duração e dinâmica; dominar essa tensão distingue execução mecânica de interpretação.' },
      { name: 'Timbre e espectro', text: 'O timbre resulta da composição espectral de um som e da sua evolução no tempo (ataque, decaimento, sustentação, release). Compreender parciais, envelope e masking permite orquestrar, equalizar e posicionar fontes sonoras sem competição espectral.' },
      { name: 'Cadeia de sinal e ganho', text: 'Da captação à masterização, cada estágio altera nível, espectro, dinâmica e imagem estereofônica. A regra de ouro é preservar margem (headroom), controlar ganho na origem e avaliar cada intervenção por escuta comparativa em níveis calibrados, não apenas por medidores.' },
      { name: 'Escuta crítica e repertório', text: 'A formação musical amadurece quando o estudante consegue nomear o que ouve e relacionar decisões sonoras a referências de repertório. Transcrever, comparar versões e justificar escolhas em linguagem técnica converte intuição em critério reutilizável.' }
    ],
    practice: 'Laboratório auditivo: execução ou programação do exercício, gravação de referência, escuta comparativa com checklist técnico e ajuste documentado de parâmetros.',
    case: 'Estudo de caso de produção: uma faixa mixada apresenta máscara espectral entre voz e guitarra e dinâmica irregular. Solicita-se diagnosticar as faixas de frequência conflitantes, propor ajustes de equalização, compressão e panorama e justificar a ordem das intervenções.',
    refs: [
      'Hindemith. Elementary Training for Musicians. Schott.',
      'Kostka & Payne. Tonal Harmony. 8ª ed. McGraw-Hill.',
      'Gibson. The Art of Mixing: A Visual Guide to Recording, Engineering, and Mixing. MixBooks.',
      'Katz. Mastering Audio: The Art and the Science. 3ª ed. Focal Press.',
      'Adamson. Mixing the Digital World. Focal Press.'
    ]
  },
  {
    id: 6, slug: 'administracao-negocios', name: 'Administração e Negócios', short: 'Negócios',
    icon: 'BriefcaseBusiness', accent: '#3F6B53',
    description: 'Gestão organizacional, finanças, contabilidade, economia, marketing, projetos, pessoas e fundamentos jurídicos empresariais.',
    lenses: [
      { name: 'Decisão sob escassez e incentivos', text: 'A economia e a gestão lidam com escolhas alocativas: recursos são limitados, alternativas têm custo de oportunidade e agentes respondem a incentivos. Explicitar o trade-off e quem assume o risco é condição para avaliar qualquer decisão com rigor.' },
      { name: 'Processo, função e estrutura', text: 'Organizações convertem entradas em resultados por meio de processos demarcados por responsabilidades, fluxos e indicadores. A estrutura formal define autoridade e especialização, enquanto a execução real revela gargalos, sobreposições e informalidades que o organograma não mostra.' },
      { name: 'Mensuração e indicadores de gestão', text: 'O que não é medido não pode ser gerenciado, mas a escolha do indicador molda o comportamento: métricas mal definidas induzem otimização local e efeitos colaterais. Todo KPI deve ter fórmula, periodicidade, fonte de dados, responsável e limite de interpretação.' },
      { name: 'Planejamento, execução e controle', text: 'O ciclo administrativo articula diagnóstico, definição de objetivos, plano de ação, alocação orçamentária, acompanhamento e correção de rota. O valor do planejamento não está em prever o futuro com exatidão, mas em tornar explícitas as premissas que serão testadas na execução.' },
      { name: 'Risco, conformidade e governança', text: 'Atividade empresarial expõe a organização a riscos operacionais, financeiros, jurídicos e reputacionais. Controles internos, segregação de funções e observância normativa não são burocracia: são mecanismos de preservação de valor e de legitimidade perante stakeholders.' }
    ],
    practice: 'Exercício de gestão: a partir de um enunciado de situação, construir diagnóstico, indicadores, plano de ação com responsáveis e prazos, orçamento estimado e critérios de controle.',
    case: 'Estudo de caso organizacional: uma empresa de serviços apresenta crescimento de receita acompanhado de queda de margem e atrasos de entrega. O estudante deve decompor o problema por processo, propor indicadores de causa e recomendar ações priorizadas por impacto e esforço.',
    refs: [
      'Drucker. A Prática da Gestão Empresarial. Elsevier.',
      'Kaplan & Norton. The Balanced Scorecard. Harvard Business Review Press.',
      'Gitman & Zutter. Principles of Managerial Finance. 15ª ed. Pearson.',
      'Kotler & Keller. Administração de Marketing. 16ª ed. Pearson.',
      'PMI. A Guide to the Project Management Body of Knowledge (PMBOK Guide). 7ª ed.'
    ]
  },
  {
    id: 7, slug: 'humanas-exatas', name: 'Ciências Humanas e Exatas', short: 'Humanas & Exatas',
    icon: 'Compass', accent: '#5B4B8A',
    description: 'Fundamentos de psicologia, sociologia, filosofia, história, ciência política, matemática, física, química e eletrônica.',
    lenses: [
      { name: 'Conceito, operacionalização e evidência', text: 'O rigor nas ciências humanas começa pela definição operacional dos termos: conceitos abstratos só se tornam investigáveis quando se especificam os critérios observáveis que os identificam. Diferenciar descrição, interpretação e avaliação protege a análise de conclusões não sustentadas.' },
      { name: 'Contexto, estrutura e agência', text: 'Fenômenos sociais e históricos resultam da tensão entre estruturas duradouras (instituições, relações de produção, normas) e ações de indivíduos e grupos. Explicar um evento exige situá-lo em seu contexto temporal e comparar níveis de análise sem reduzir um ao outro.' },
      { name: 'Modelo, idealização e limites de validade', text: 'Nas ciências exatas, modelos simplificam a realidade para torná-la tratável: leis e equações valem dentro de domínios definidos de escala, energia ou pressupostos. Reconhecer o domínio de validade é tão importante quanto resolver a equação corretamente.' },
      { name: 'Dimensão, unidade e ordem de grandeza', text: 'Grandezas físicas e quantitativas só têm sentido acompanhadas de unidade e escala. Estimar ordens de grandeza e verificar a consistência dimensional de uma expressão detecta erros conceituais antes de qualquer cálculo numérico.' },
      { name: 'Método, falsabilidade e revisão crítica', text: 'Uma hipótese científica ganha valor quando é passível de ser refutada por observação ou experimento, e quando seus resultados podem ser reproduzidos. A análise crítica de fontes, métodos e vieses constitui a competência transversal que conecta ciências humanas e exatas.' }
    ],
    practice: 'Exercício analítico: aplicar o modelo ou framework estudado a um caso concreto, explicitar premissas, verificar consistência dimensional ou conceitual e listar limites de validade da conclusão.',
    case: 'Estudo de caso interdisciplinar: um fenômeno é examinado sob duas lentes distintas (quantitativa e contextual). O estudante deve confrontar as explicações obtidas, identificar pontos de convergência e divergência e formular uma síntese metodologicamente justificada.',
    refs: [
      'Kuhn. A Estrutura das Revoluções Científicas. São Paulo: Perspectiva.',
      'Giddens, A. Sociologia. 8ª ed. Porto Alegre: Penso, 2012.',
      'Halliday, Resnick & Walker. Fundamentals of Physics. 11ª ed. Wiley.',
      'Atkins & de Paula. Atkins’ Physical Chemistry. 11ª ed. Oxford University Press.',
      'Stewart. Calculus: Early Transcendentals. 9ª ed. Cengage.'
    ]
  }
];

const AREA_MAP = Object.fromEntries(AREAS.map(a => [a.id, a]));

// Léxico de aprofundamento: palavra-chave → parágrafo técnico real, acionado
// quando o tema da aula coincide com o conceito.
export const CONCEPT_LEXICON = {
  'anatomia': 'A anatomia sistêmica organiza o corpo em aparelhos e sistemas, mas a leitura clínica exige também a anatomia topográfica: relações espaciais entre nervos, vasos, músculos e vísceras em cada região. Planos de corte (sagital, coronal, transversal) e termos de direção (proximal/distal, medial/lateral, anterior/posterior) padronizam a descrição e evitam ambiguidade na comunicação de achados e procedimentos.',
  'fisiologia': 'A fisiologia estuda o funcionamento integrado dos sistemas vivos e se apoia em três mecanismos de controle: nervoso (rápido e pontual), hormonal (mais lento e difuso) e local (autócrino/parácrino). A avaliação de qualquer função deve considerar a escala temporal da resposta, a intensidade do estímulo e a capacidade de reserva do órgão.',
  'célula': 'A célula é a unidade estrutural e funcional dos tecidos: membrana plasmática com transporte seletivo, citoesqueleto com sustentação e motilidade, núcleo com organização do material genético e organelas especializadas em síntese, metabolismo energético e degradação. A polaridade e a diferenciação celular determinam a arquitetura tecidual e as funções especializadas.',
  'tecido': 'Os quatro tecidos básicos — epitelial, conectivo, muscular e nervoso — combinam-se para formar órgãos. A classificação considera origem embrionária, morfologia celular, matriz extracelular e vascularização; a capacidade de regeneração varia amplamente entre eles e explica diferenças na resposta a lesões.',
  'homeostase': 'A homeostase não é um estado estático, mas uma faixa dinâmica de variação em torno de um ponto de ajuste (set point). Variáveis como temperatura central, pH plasmático, osmolaridade e glicemia são monitoradas por sensores específicos e corrigidas por efetores cuja resposta é modulada por ganho, latência e saturação.',
  'genética': 'A transmissão de caracteres obedece às leis de segregação e assortimento independente de Mendel, com desvios decorrentes de ligação gênica, pleiotropia, penetrância variável e expressividade. Na prática clínica, o estudo de pedigree, cariótipo e sequenciamento permite estimar riscos de recorrência e orientar aconselhamento genético.',
  'imunologia': 'A resposta imune divide-se em inata (reconhecimento de padrões conservados, resposta imediata) e adaptativa (especificidade e memória, mediada por linfócitos B e T). A ativação exige sinais de coestimulação e é regulada por mecanismos de tolerância; a falha dessa regulação produz autoimunidade, enquanto a resposta excessiva produz hipersensibilidade.',
  'farmacologia': 'Farmacocinética descreve o percurso do fármaco no organismo (absorção, distribuição, metabolismo e excreção), enquanto farmacodinâmica descreve seus efeitos e mecanismos (receptores, agonismo, antagonismo, curva dose–resposta). A janela terapêutica, a meia-vida e a biodisponibilidade determinam posologia, titulação e risco de toxicidade.',
  'patologia': 'A patologia identifica as alterações estruturais e funcionais que caracterizam a doença. O encadeamento clássico vai da etiologia aos mecanismos patogênicos, às alterações morfológicas e às manifestações clínicas; distinguir lesão primária de consequência secundária é decisivo para interpretar exames e estabelecer prognóstico.',
  'epidemiologia': 'A epidemiologia quantifica a distribuição de agravos e seus determinantes em populações. Medidas de frequência (incidência, prevalência, mortalidade) e de associação (risco relativo, razão de chances, incidência atribuível) devem ser lidas junto ao desenho do estudo e a possíveis vieses de seleção, informação e confusão.',
  'perspectiva': 'A perspectiva linear projeta paralelas a um ou mais pontos de fuga sobre a linha do horizonte, mantendo a proporção dos objetos inversamente ao afastamento. A escolha do número de pontos de fuga, da altura do horizonte (nível do olhar) e da distância focal define a posição do observador e o efeito dramático da cena.',
  'anatomia artística': 'A anatomia artística estuda a superfície do corpo a partir da estrutura óssea e muscular que a determina: marcos esqueléticos (crânio, clavícula, costelas, pelve, rótula) funcionam como referências invariáveis, enquanto os grupos musculares definem volumes, tensões e transições. O objetivo não é a memorização anatômica, mas a construção convincente de figures em ação.',
  'cor': 'A cor organiza-se em três dimensões perceptivas — matiz, saturação e valor — e suas relações (complementares, análogas, tríades) estruturam a harmonia visual. Em iluminação, a temperatura da luz e o contraste simultâneo alteram a percepção do matiz; separar valor de cor é o procedimento que garante leitura sólida em escala de cinza.',
  'composição': 'A composição distribui elementos na área de imagem segundo princípios de hierarquia, equilíbrio, ritmo e unidade. Linhas de força, agrupamentos, contraste de valor e espaço negativo conduzem a atenção; testar o layout em miniatura e espelhado revela rapidamente desequilíbrios de peso visual.',
  'keyframe': 'Keyframes são os desenhos de extremo que definem as poses significativas de uma ação e estabelecem seus tempos. O intervalo entre eles é preenchido por in-betweens conforme a folha de exposição; a escolha de quantos e quais keyframes existem determina o peso, a antecipação e a clareza do gesto antes de qualquer interpolação.',
  'timing': 'Timing é a distribuição temporal de uma ação: número de quadros, duração de cada pose e localização dos extremos. Uma ação com muitos quadros parece pesada e fluida; poucos quadros produzem estalo e urgência. O spacing — distância entre posições consecutivas — traduz aceleração e desaceleração e é o que confere sensação de força e inércia.',
  'lip sync': 'A sincronização labial alinha visemas (formas de boca) a fonemas da fala, com antecedência de um a dois quadros em relação ao áudio para compensar o processamento perceptual. Não se desenha uma boca por letra: os movimentos bilabiais, dentais e vowel shapes são agrupados em poses-chave que preservam a expressão do personagem.',
  'sincronização': 'Na dublagem, a sincronização combina isocronia (mesma duração da fala original), sincronia labial (correspondência de aberturas bilabiais), sincronia cinética (coincidência de acentos tônicos com gestos) e sincronia de caracterização (adequação de timbre e registro). A prioridade relativa entre esses critérios varia conforme o plano e o gênero da cena.',
  'dicção': 'A dicção depende da precisão de articulação dos órgãos fonoarticulatórios — lábios, língua, mandíbula, palato e velo — apoiada por fluxo aéreo estável e ressonância equilibrada. Exercícios de fissura labiodental, oclusivas e vogais em isolamento e em sequência melhoram a inteligibilidade sem acrescentar tensão cervical ou mandibular.',
  'respiração': 'A respiração diafragmático-costal fornece o suporte aerodinâmico da fala: o controle da pressão subglótica permite frases longas, pausas naturais e variação dinâmica sem esgotamento. Em estúdio, a gestão do ar também define onde respirar para não cortar uma palavra nem introduzir ruído indesejado na captação.',
  'interpretação': 'A interpretação para dublagem parte da análise do texto e da imagem: objetivo do personagem, relação com o interlocutor, circunstância e mudança de estado ao longo da fala. O resultado vocal concretiza esse subtexto por meio de ritmo, acento, intensidade, timbre e pausa, mantendo coerência com a atuação do ator em tela.',
  'algoritmo': 'Um algoritmo é um procedimento finito, determinístico e especificável que transforma entradas em saídas. Sua correção é estabelecida por invariantes de loop e prova de terminação; sua eficiência é medida por tempo e espaço em função do tamanho da entrada, expressos em notação assintótica, sem depender de máquina ou linguagem específica.',
  'estrutura de dados': 'A escolha de uma estrutura de dados define quais operações são baratas e quais são caras: arrays oferecem acesso indexado O(1), listas encadeadas inserção local O(1), árvores balanceadas busca O(log n) e tabelas hash busca média O(1) sem ordenação. O projeto correto parte do padrão de acesso da aplicação, não de preferência estética.',
  'banco de dados': 'Um sistema de gerenciamento de banco de dados relacional garante integridade por restrições (chaves primárias, estrangeiras, unicidade) e consistência transacional pelas propriedades ACID. A normalização reduz anomalias de atualização, enquanto índices aceleram consultas às custas de escrita e armazenamento; o modelo deve refletir as regras de negócio.',
  'inteligência artificial': 'Aprendizado de máquina supervisionado ajusta parâmetros de um modelo para minimizar uma função de perda sobre dados rotulados, avaliando generalização em conjuntos de treino, validação e teste separados. Overfitting, viés de amostragem e ausência de reprodutibilidade são riscos centrais que exigem validação rigorosa e métricas adequadas ao problema.',
  'segurança': 'A segurança de sistemas organiza-se em confidencialidade, integridade e disponibilidade, implementadas por autenticação, autorização, criptografia, validação de entradas e defesa em profundidade. Ameaças devem ser modeladas por superfície de ataque e princípio de menor privilégio; nenhuma camada isolada é suficiente.',
  'rede': 'Arquiteturas em camadas encapsulam funções específicas e permitem interoperabilidade entre implementações independentes. O modelo TCP/IP organiza endereçamento, roteamento, transporte confiável ou datagramas e aplicação; latência, perda, largura de banda e MTU determinam o desempenho real observado pelas aplicações.',
  'harmonia': 'A funcionalidade harmônica organiza acordes em torno de um centro tonal: a dominante cria tensão que exige resolução na tônica, enquanto a subdominante prepara essa transição. A condução de vozes busca movimento parcial mínimo entre acordes consecutivos e trata dissonâncias por preparação e resolução.',
  'intervalo': 'Um intervalo mede a distância em altura entre dois sons, nomeada pelo número de graus (uníssono, segunda, terça...) e pela qualidade (maior, menor, aumentado, diminuto). O ouvido reconhece intervalos por relações de frequência simples e por seu contexto melódico e harmônico; a afinação justa e a temperada igual divergem ligeiramente.',
  'mixagem': 'A mixagem equilibra níveis, espectro, dinâmica e espaço de múltiplas fontes em um todo coerente. Equalização resolve mascaramento, compressão controla variação de amplitude, reverberação e delay constroem profundidade e o panorama distribui fontes; decisões devem ser validadas em níveis calibrados e em diferentes sistemas de reprodução.',
  'masterização': 'A masterização prepara a mixagem final para distribuição, ajustando equilíbrio espectral global, dinâmica, stereo e nível de loudness conforme normas de plataforma (como LUFS). É uma etapa de correção global e controle de qualidade, não de reparo de problemas de arranjo ou mixagem.',
  'contabilidade': 'A contabilidade registra, classifica e resume os atos e fatos administrativos por meio do método das partidas dobradas: todo débito corresponde a um crédito de igual valor. O balanço patrimonial retrata a posição em determinada data, o DRE o resultado do período e o fluxo de caixa a liquidez efetiva.',
  'finanças': 'A avaliação financeira considera o valor do dinheiro no tempo: juros compostos, valor presente líquido (VPL) e taxa interna de retorno (TIR) permitem comparar fluxos de caixa distribuídos em épocas distintas. Risco e retorno são inseparáveis, e o custo de capital é a taxa mínima aceitável para um investimento.',
  'marketing': 'O marketing parte da segmentação e do posicionamento para definir a proposta de valor e o composto de marketing (produto, preço, praça, promoção). No ambiente digital, funil de conversão, atribuição e métricas de retenção devem ser interpretados com cuidado para separar aquisição de crescimento sustentável.',
  'projeto': 'Gerenciamento de projetos equilibra escopo, tempo, custo, qualidade, recursos e risco dentro de um empreendimento temporário. A definição clara de entregáveis, marcos e critérios de aceite, combinada com gestão de mudanças e comunicação com stakeholders, reduz o desvio entre planejado e executado.',
  'psicologia': 'A psicologia investiga processos cognitivos, afetivos e comportamentais por métodos empíricos, distinguindo correlação de causalidade e considerando validade interna e externa. Diferentes abordagens (cognitiva, comportamental, desenvolvimental, social) oferecem níveis de explicação complementares sobre o mesmo fenômeno.',
  'sociologia': 'A sociologia analisa padrões de relação social, instituições e desigualdades, articulando macroestruturas e microinterações. Conceitos como socialização, papel social, capital e reprodução estrutural permitem examinar como normas são incorporadas, contestadas e transformadas ao longo do tempo.',
  'filosofia': 'A investigação filosófica examina pressupostos, conceitos e argumentos quanto à sua validade e coerência. A distinção entre premissas e conclusões, a identificação de falácias e a distinção entre questões empíricas, lógicas e axiológicas constituem o método que sustenta a reflexão crítica.',
  'história': 'A historiografia constrói narrativas sobre o passado a partir de fontes datadas, criticadas e contextualizadas. A avaliação de autoria, finalidade, audiência e cadeia de transmissão, somada ao confronto entre fontes primárias e secundárias, separa evidência histórica de interpretação ou anacronismo.',
  'matemática': 'O raciocínio matemático avança da definição formal à proposição e à demonstração: cada passo depende de hipóteses explicitadas e de regras de inferência válidas. A generalização e a contraexemplo são ferramentas centrais para delimitar o domínio de validade de um resultado.',
  'cálculo': 'O cálculo diferencial quantifica a taxa instantânea de variação (derivada) e o integral acumula quantidades ao longo de um intervalo, conectados pelo teorema fundamental do cálculo. Limites e continuidade fundam ambos os conceitos; a interpretação geométrica e física acompanha a manipulação algébrica.',
  'estatística': 'A estatística infere propriedades de uma população a partir de amostras, quantificando incerteza por intervalos de confiança e testes de hipótese. Erro tipo I, poder estatístico, tamanho amostral e pressupostos do modelo devem ser declarados; significância estatística não implica, por si só, relevância prática.',
  'física': 'A física formula leis quantitativas validadas por experimento e expressas em unidades coerentes. Conservação de energia, momentum e carga, além de princípios de simetria, permitem resolver sistemas complexos sem acompanhar cada interação individual, desde que as condições de contorno e o domínio da lei sejam respeitados.',
  'química': 'A química relaciona estrutura atômica e molecular a propriedades e reatividade: ligações, geometria, polaridade, termodinâmica e cinética determinam o que ocorre em uma transformação. Balanço de massa, estequiometria e controle de variáveis (temperatura, pH, concentração) sustentam a previsão e o projeto de processos.',
  'eletricidade': 'Circuitos elétricos obedecem às leis de Ohm e de Kirchhoff, que relacionam tensão, corrente, resistência e conservação de carga e energia em nós e malhas. Em corrente alternada, impedância, fase e potência aparente substituem a simples resistência, exigindo análise fasorial para dimensionar componentes com segurança.'
};

const STOPWORDS = new Set(['de','do','da','dos','das','e','em','para','com','por','sobre','a','o','as','os','um','uma','no','na','ao','à','se','que','como','pelo','pela','entre','aplicada','aplicado','fundamentos','introdução','básico','avançado','técnicas','princípios','prática','teoria']);

function pickLens(area, seed, index) {
  const lower = (seed + ' ' + index).toLowerCase();
  let h = 0;
  for (let i = 0; i < lower.length; i++) h = (h * 31 + lower.charCodeAt(i)) >>> 0;
  return area.lenses[h % area.lenses.length];
}

function matchConcepts(title, seed) {
  const text = (title + ' ' + seed).toLowerCase();
  return Object.entries(CONCEPT_LEXICON)
    .filter(([key]) => text.includes(key))
    .slice(0, 2);
}

function keyTerms(title, seed, moduleTitle) {
  const words = (title + ' ' + seed + ' ' + moduleTitle)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/\s+/)
    .filter(w => w.length > 4 && !STOPWORDS.has(w));
  const seen = new Set();
  return words.filter(w => { if (seen.has(w)) return false; seen.add(w); return true; }).slice(0, 5);
}

const STAGE_LABEL = [
  'abertura e situação do problema',
  'desenvolvimento e consolidação do método',
  'aprofundamento técnico e análise de casos-limite',
  'integração e aplicação autônoma'
];

export function compileLesson({ courseTitle, moduleTitle, moduleDescription, lessonTitle, seed, practice, caseStudy, minutes, indexInModule, moduleCount, lessonCount, areaId, bibliography }) {
  const area = AREA_MAP[areaId] || AREAS[6];
  const position = Math.min(3, Math.floor((indexInModule / Math.max(1, lessonCount - 1)) * 3.999));
  const lens1 = pickLens(area, lessonTitle + seed, indexInModule);
  const lens2 = area.lenses[(area.lenses.indexOf(lens1) + 2) % area.lenses.length];
  const lens3 = area.lenses[(area.lenses.indexOf(lens1) + 3) % area.lenses.length];
  const concepts = matchConcepts(lessonTitle, seed);
  const terms = keyTerms(lessonTitle, seed, moduleTitle);
  const termList = terms.length ? terms.map(t => `**${t}**`).join(', ') : `**${lessonTitle.toLowerCase()}**`;
  const bib = (bibliography || area.refs).slice(0, 2);
  const ownPractice = practice && practice.length > 30 ? practice : area.practice;
  const ownCase = caseStudy && caseStudy.length > 30 ? caseStudy : area.case;

  const content = [
    `## Introdução`,
    `Esta aula integra a disciplina **${moduleTitle}** no percurso de **${courseTitle}** e ocupa a etapa de ${STAGE_LABEL[position]} da sequência didática. O foco é **${lessonTitle}**, tema cuja compreensão sustenta os conteúdos seguintes desta unidade (${moduleDescription.charAt(0).toLowerCase() + moduleDescription.slice(1)}) e estabelece a base conceitual para a aplicação integradora do curso.`,
    `Ao final desta leitura, você deverá ser capaz de definir com precisão os elementos envolvidos, explicar o mecanismo ou procedimento em discussão, distinguir casos típicos de casos-limite e executar a atividade prática proposta com critérios verificáveis de qualidade.`,
    ``,
    `## Fundamentação conceitual`,
    `${area.lenses[0].name}. ${seed}`,
    ``,
    `Os termos-chave desta aula (${termList}) devem ser lidos em articulação com o todo do curso, e não como definições isoladas: ${lens1.name.toLowerCase()} permite examinar o tema em sua relação com o contexto imediato da disciplina e com os pressupostos que o sustentam. Quando um conceito é memorizado sem sua função no sistema, sua aplicação em situações novas torna-se frágil — por isso a ênfase desta formação em encadear causa, mecanismo e consequência.`,
    ``,
    `## Desenvolvimento técnico`,
    `${lens2.text}`,
    concepts.length
      ? `\n**Aprofundamento sobre ${concepts[0][0]}:** ${concepts[0][1]}\n`
      : `\nNa prática profissional, **${lessonTitle.toLowerCase()}** exige atenção simultânea a três dimensões: a correção da base conceitual, a adequação do método ao objetivo específico e a capacidade de comunicar o resultado a outros profissionais. Essas dimensões se reforçam mutuamente e devem ser registradas de forma explícita em relatórios, anotações técnicas ou documentação de projeto.\n`,
    concepts.length > 1
      ? `**Relação com ${concepts[1][0]}:** ${concepts[1][1]}`
      : `**Relações e distinções:** confundir o objeto de estudo com o método empregado para analisá-lo é um erro frequente em etapas iniciais de formação. Estabeleça mentalmente o que é observado (o fenômeno), o que é inferido (o mecanismo) e o que é decidido (a intervenção ou o modelo adotado).`,
    ``,
    `## Aprofundamento e método`,
    `${lens3.text}`,
    `Para dominar este tópico, recomenda-se o procedimento analítico em quatro passos: (1) isolar as variáveis relevantes e declarar as hipóteses de trabalho; (2) aplicar o princípio ou técnica estudada a um caso de complexidade controlada; (3) confrontar o resultado obtido com o comportamento esperado, identificando desvios; (4) reformular a explicação até que seja possível justificá-la sem apelar a intuição não examinada. Esse ciclo é transferível para situações de maior complexidade ao longo da formação.`,
    `> **Atenção ao erro comum:** tratar ${lessonTitle.toLowerCase()} como uma etapa mecânica, desconectada das condições de contorno e do objetivo final. Antes de executar, verifique sempre a validade das premissas e os limites de aplicação do método.`,
    ``,
    `## Aplicação prática`,
    `${ownPractice}`,
    `Registre em seu caderno de estudos: (a) o objetivo da atividade; (b) as decisões tomadas e a justificativa técnica de cada uma; (c) os critérios usados para avaliar o resultado; (d) uma hipótese de melhoria para a próxima iteração. A duração estimada de leitura e execução desta aula é de aproximadamente ${minutes} minutos.`,
    ``,
    `## Estudo de caso`,
    `${ownCase}`,
    `**Questões de análise do caso:** 1) Quais elementos do caso são diretamente explicados por ${lessonTitle.toLowerCase()}? 2) Que informação adicional seria necessária para reduzir a incerteza? 3) Como a decisão mudaria se uma das condições iniciais fosse invertida?`,
    ``,
    `## Síntese`,
    `- **Conceito central:** ${seed.charAt(0).toUpperCase() + seed.slice(1).replace(/\.$/, '')}.`,
    `- **Lente metodológica:** ${lens1.name} aplicada ao contexto de ${moduleTitle.toLowerCase()}.`,
    `- **Competência exercitada:** analisar, aplicar e justificar o uso de ${lessonTitle.toLowerCase()} com critérios técnicos e consciência de seus limites.`,
    `- **Integração:** esta aula prepara a atividade prática e as avaliações da disciplina, além de alimentar o projeto integrador de **${courseTitle}**.`,
    ``,
    `## Leituras recomendadas`,
    ...bib.map(b => `- ${b}`)
  ].join('\n\n');

  const exercises = [
    {
      type: 'Conceitual',
      question: `Formule, com suas palavras, a definição operacional de ${lessonTitle.toLowerCase()} no contexto de ${moduleTitle.toLowerCase()} e explique por que esse tema ocupa a etapa de ${STAGE_LABEL[position]} da sequência didática.`,
      answer: seed,
      hint: `Retome a seção "Fundamentação conceitual" e articule o mecanismo descrito com a lente ${lens1.name.toLowerCase()}.`
    },
    {
      type: 'Aplicação',
      question: `Descreva uma situação concreta na qual a correta aplicação de ${lessonTitle.toLowerCase()} altera o resultado de uma análise ou de uma execução. Indique quais variáveis devem ser controladas e qual critério valida a solução.`,
      answer: `${ownPractice} Justificação metodológica: ${lens2.name} — ${lens2.text.slice(0, 220)}...`,
      hint: 'Use a atividade da seção "Aplicação prática" como modelo e explicite as condições de contorno.'
    },
    {
      type: 'Análise crítica',
      question: `Identifique uma confusão conceitual frequente envolvendo ${lessonTitle.toLowerCase()}, relacione-a a outro tópico da disciplina ${moduleTitle} e proponha uma forma de verificar empiricamente a distinção.`,
      answer: `O erro típico é tratar o tema de modo isolado, sem considerar ${lens3.name.toLowerCase()}. ${concepts.length ? `A distinção torna-se explícita ao confrontar ${concepts[0][0]} com o mecanismo aqui estudado: ${concepts[0][1]}` : lens3.text}`,
      hint: 'Compare as seções "Desenvolvimento técnico" e "Aprofundamento e método".'
    }
  ];

  return {
    content,
    exercises,
    practical_activity: ownPractice,
    case_study: ownCase,
    references: bib,
    minutes
  };
}
