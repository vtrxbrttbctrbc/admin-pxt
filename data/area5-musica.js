import { c, m, l, q } from './helpers.js';

const BIB_MUS = [
  'Kostka, S. & Payne, D. Tonal Harmony. 8ª ed. McGraw-Hill, 2017.',
  'Hindemith, P. Elementary Training for Musicians. Schott, 1949.',
  'Katz, B. Mastering Audio: The Art and the Science. 3ª ed. Focal Press, 2014.',
  'Gibson, D. The Art of Mixing: A Visual Guide to Recording, Engineering, and Mixing. MixBooks, 2005.',
  'Levitin, D. J. The Organized Mind: Thinking Straight in the Age of Information Overload. Dutton, 2014.'
];

export default [
  c('teoria-musical', 'Teoria Musical', 'Introdutório', 30,
    'Notação, altura, ritmo, métrica, intervalos, escalas e clave como base da leitura e escrita musical.',
    'O curso estabelece o vocabulário fundamental da música ocidental: pauta, figuras, silêncios, compassos, alturas, intervalos e escalas, com exercícios de leitura rítmica e melódica progressivos.',
    'A teoria musical é a gramática que permite ler, escrever, analisar e comunicar ideias sonoras com precisão, independentemente do instrumento.',
    ['Ler e escrever em pauta nas claves de sol e fá', 'Calcular valores rítmicos e organizar compassos', 'Identificar e construir intervalos', 'Reconhecer escalas maiores, menores e modos principais'],
    'Iniciantes em música, cantores, instrumentistas autodidatas e produtores que desejam base sólida.',
    ['Leitura de partitura', 'Disciplina rítmica', 'Reconhecimento auditivo', 'Vocabulário técnico'],
    'Nenhum pré-requisito.',
    'Caderno de doze exercícios de escrita e leitura, incluindo transcrição rítmica, construção de escalas e análise de uma melodia simples.',
    BIB_MUS,
    [
      m('Som, altura e notação', 'Introduz os símbolos e grandezas básicas.', [
        l('Propriedades do som: altura, duração, intensidade e timbre', 20, 'Altura corresponde à frequência fundamental, duração ao tempo, intensidade à amplitude e timbre à composição espectral que distingue fontes.'),
        l('Pauta, claves e linhas suplementares', 25, 'A pauta de cinco linhas e as claves de sol, fá e dó fixam a referência de altura para posicionar notas de modo legível.'),
        l('Notas, acidentes e alterações', 25, 'Sustenido, bemol e natural modificam a altura de uma nota em semitons, com efeito dentro do compasso e regras de written alteration.'),
        l('Nomenclatura e registros', 20, 'O sistema de nomes C-D-E-F-G-A-B e a indicação de oitava permitem localizar com precisão qualquer altura no espectro musical.')
      ]),
      m('Ritmo e métrica', 'Organiza o tempo da música.', [
        l('Figuras rítmicas e equivalências', 25, 'Semínima, mínima, branca, redonda e subdivisões dividem a unidade de tempo em frações proporcionais e hierárquicas.'),
        l('Pulsação, compasso e barra', 25, 'O compasso agrupa pulsos em padrões recorrentes, definindo acento forte e fraco e a organização visual da partitura.'),
        l('Compassos simples e compostos', 30, 'Em compassos simples cada tempo subdivide-se em dois, e em compostos em três, alterando a percepção do pulso principal.'),
        l('Síncope, contratempo e ferramentas de leitura', 30, 'Deslocar acentos para partes fracas cria tensão rítmica; contar em voz alta e subdividir mantém precisão na execução.')
      ]),
      m('Intervalos e escalas', 'Estabelece relações de altura e sistemas de organização.', [
        l('Intervalos melódicos e harmônicos', 30, 'A distância entre duas alturas nomeia-se pelo número de graus e pela qualidade, podendo ser ouvida em sucessão ou simultaneamente.'),
        l('Intervalos justos, maiores, menores, aumentados e diminutos', 30, 'A quantidade de semitons e a letra graduada determinam a classificação, distinta entre consonâncias e dissonâncias.'),
        l('Escala maior e padrão de tons e semitons', 30, 'A sequência T-T-S-T-T-T-S define a escala maior e permite construí-la a partir de qualquer nota fundamental.'),
        l('Escalas menores e modos', 35, 'Menor natural, harmônica e melódica e os modos gregos oferecem centros e colorações distintas com padrões próprios.')
      ]),
      m('Leitura e prática integrada', 'Consolida teoria e percepção.', [
        l('Solfejo e afinação relativa', 25, 'CantarIntervalos e frases com referência de tônica desenvolve ouvido interno e precisão de afinação.'),
        l('Leitura rítmica com palmas e metrônomo', 25, 'Separar o problema rítmico do melódico e praticar com pulso estável constrói precisão antes do instrumento.'),
        l('Transcrição de melodia curta de ouvido', 30, 'Anotar altura e ritmo de uma frase ouvida integra discriminação auditiva e notação.'),
        l('Análise de uma partitura simples', 25, 'Identificar clave, compasso, tonalidade, acentos e fraseado prepara o estudo de harmonia.')
      ])
    ],
    [
      q('A sequência de tons e semitons da escala maior é:', ['T-S-T-T-S-T-T', 'T-T-S-T-T-T-S', 'S-T-S-T-T-T-S', 'T-T-T-S-T-T-S'], 1, 'O padrão T-T-S-T-T-T-S define o modo maior a partir da tônica.'),
      q('Um intervalo de três semitons entre duas notas adjacentes é:', ['Segunda maior', 'Segunda aumentada ou terça menor', 'Quarta justa', 'Quinta justa'], 1, 'Três semitons correspondem a terça menor (ex.: C–Eb) ou segunda aumentada (C–D#).'),
      q('Em compasso 6/8, a subdivisão típica do pulso composto é em:', ['Dois grupos de três colcheias', 'Três grupos de duas colcheias', 'Seis tempos iguais com acento em cada um', 'Quatro semicolcheias'], 0, '6/8 organiza-se como dois temos compostos, cada um com três colcheias.'),
      q('A altura perceptiva de um som correlaciona-se principalmente com:', ['Amplitude', 'Frequência fundamental', 'Envelope de ataque', 'Duração'], 1, 'A frequência determina a nota percebida, enquanto amplitude refere-se à intensidade.')
    ]),

  c('harmonia-musical', 'Harmonia Musical', 'Intermediário', 110,
    'Funcionalidade tonal, progressões, condução de vozes, dissonância, modulação e análise harmônica.',
    'O curso examina a organização dos acordes em contexto tonal: construção de tríades e tétrades, funções tônica, subdominante e dominante, inversões, cadências, condução de vozes e modulação.',
    'Harmonia é a sintaxe do pensamento tonal: explica a direção de uma peça, a tensão e a expectativa de resolução que sustentam a escuta.',
    ['Construir e inverter tríades e acordes de sétima', 'Analisar funções e progressões em contexto tonal', 'Aplicar princípios de condução de vozes', 'Reconhecer cadências, dissonâncias e modulações'],
    'Instrumentistas, compositores, arranjadores, cantores e produtores com noções de teoria musical.',
    ['Análise funcional', 'Condução de vozes', 'Escuta harmônica', 'Repertório e estilo'],
    ['Teoria Musical ou equivalente.'],
    'Análise harmônica completa de uma peça de repertório, com cifragem, funções, cadências e rearmonização justificada de oito compassos.',
    BIB_MUS,
    [
      m('Acordes e função tonal', 'Constrói os blocos e seu papel hierárquico.', [
        l('Tríades: tipos e inversões', 30, 'Tríades maiores, menores, aumentadas e diminutas resultam da superposição de terças; o baixo define a inversão e altera a estabilidade.'),
        l('Acordes de sétima e extensões', 35, 'Adicionar sétima introduz tensão funcional e cor, distinguindo dominante, tônica e subdominante pela qualidade do intervalo.'),
        l('Tônica, subdominante e dominante', 40, 'A dominante concentra tensão que resolve na tônica, enquanto a subdominante prepara essa transição e abre o período.'),
        l('Progressões funcionais e ambulância harmônica', 35, 'A sequência I–IV–V–I e suas variações organiza expectativa e retorno, com desvios deliberados criando surpresa e continuidade.')
      ]),
      m('Condução de vozes e cadências', 'Cuida da conexão linear entre acordes.', [
        l('Movimento de vozes e mínima distância', 40, 'Manter vozes comuns e resolver cada voz ao grau mais próximo preserva independência melódica e fluent theorética.'),
        l('Dobramentos e paralelos proibidos', 40, 'Evitar quintas e oitavas paralelas e dobrar adequadamente a terça ou a fundamental depende da função e da inversão.'),
        l('Cadências: autêntica, plagal, deceptiva e suspensa', 35, 'Cada cadência encerra ou suspende um período com grau diferente de expectativa e finalidade.'),
        l('Dissonância: apojatura, passagem e adiamento', 40, 'Notas estranhas ao acorde ganham sentido pelo movimento de preparação e resolução, enriquecendo a melodia sem quebrar a harmonia.')
      ]),
      m('Tonalidade, modulação e cromatismo', 'Amplia o âmbito harmônico.', [
        l('Relações entre tonalidades e acordes emprestados', 40, 'Tonalidades vizinhas compartilham acordes, permitindo coloração modal e empréstimos com função reconhecível.'),
        l('Modulação e pivô harmônico', 45, 'Um acorde comum a dois centros permite transitar de modo suave para nova tônica, alterando a direção da peça.'),
        l('Dominante secundária e tonicização', 40, 'Uma dominante apontando para grau diverso da tônica cria atração temporária sem estabelecer nova tonalidade duradoura.'),
        l('Harmonia cromática e acordes alterados', 40, 'Alterações de quinta e nona na dominante aumentam a tensão e a força de resolução, recursos centrais do jazz e do romantismo.')
      ]),
      m('Análise e prática', 'Aplica a teoria ao repertório e à criação.', [
        l('Cifragem e redução de partitura', 40, 'Reduzir textura a acordes e baixo revela a estrutura funcional por trás de adornos melódicos e acompanhamentos.'),
        l('Harmonização de uma melodia', 45, 'Escolher acordes compatíveis com os graus melódicos e cadências do período exige equilibrar função, linha de baixo e variedade.'),
        l('Realização em teclado e escuta', 40, 'Tocar progressões e inversões em diferentes posições consolida a audição da função e da condução de vozes.'),
        l('Estilo, período e prática histórica', 35, 'As convenções harmônicas variam entre Barroco, Clássico, Romântico e música popular, exigindo análise contextual.')
      ])
    ],
    [
      q('Qual acorde exerce a função de maior tensão e atrai para a tônica no modo maior?', ['I', 'IV', 'V', 'vi'], 2, 'A dominante (V) contém a sensível e a tônica da quinta, criando forte expectativa de resolução em I.'),
      q('A cadência autêntica caracteriza-se pela progressão:', ['V → I', 'I → IV', 'IV → I', 'V → vi'], 0, 'A resolução da dominante na tônica define a cadência autêntica.'),
      q('Na condução de vozes, o que se evita entre acordes sucessivos?', ['Vozes comuns', 'Quintas e oitavas paralelas', 'Movimento conjunto', 'Dobramento da fundamental'], 1, 'Paralelos de quinta e oitava reduzem a independência das vozes.'),
      q('Uma dominante secundária tem como função:', ['Modular definitivamente', 'Tonicizar temporariamente um grau que não a tônica', 'Eliminar dissonâncias', 'Substituir a tônica final'], 1, 'Cria atração momentânea para outro grau sem mudar o centro tonal da seção.')
    ]),

  c('composicao', 'Composição', 'Avançado', 200,
    'Criação musical: ideia, forma, desenvolvimento temático, contraponto, orquestração e revisão crítica.',
    'O curso orienta a composição original do primeiro gesto à partitura final, integrando melodia, harmonia, ritmo, forma e timbre, com analyis de obras de referência e exercícios de escrita.',
    'Compor é tomar decisões estruturais sob restrições de forma, instrumentação e escuta: a ideia inicial precisa de arquitetura para se tornar obra.',
    ['Desenvolver ideias temáticas e motivos', 'Organizar formas binárias, ternárias, rondó e sonata', 'Aplicar contraponto e textura', 'Orquestrar e revisar partitura com critérios'],
    'Compositores, arranjadores, compositores de trilhas e músicos que desejam escrever obras originais.',
    ['Pensamento formal', 'Desenvolvimento temático', 'Escrita contrapontística', 'Escuta crítica'],
    ['Teoria Musical e Harmonia Musical ou domínio equivalente.'],
    'Composição original de 3 a 5 minutos para pequeno conjunto, com esboço formal, redução harmônica, partitura, gravação de referência e relatório de revisão.',
    BIB_MUS,
    [
      m('Ideia e material temático', 'Gera e transforma o germe da obra.', [
        l('Motivo, tema e frase musical', 30, 'Um motivo é a célula mínima reconhecível; sua repetição, variação e combinação constroem frases e períodos coerentes.'),
        l('Técnicas de desenvolvimento: repetição, sequência e inversão', 40, 'Transposição, sequência, inversão, retrogradação e fragmentação extraem novas possibilidades de um mesmo material.'),
        l('Ritmo como identidade temática', 35, 'Um padrão rítmico Distintivo pode sustentar a unidade de uma obra mesmo quando a altura muda radicalmente.'),
        l('Contraste, unidade e economia', 30, 'A variedade sem unidade fragmenta; a repetição sem contraste cansa, e a economia decide o que merece ser dito.')
      ]),
      m('Forma e arquitetura', 'Organiza o tempo da obra.', [
        l('Forma binária, ternária e rondó', 40, 'Estruturas clássicas equilibram exposição, contraste e retorno, estabelecendo expectativas que o compositor pode confirmar ou iludir.'),
        l('Exposição, desenvolvimento e reexposição', 45, 'Na forma sonata, o conflito entre temas e centros tonais é elaborado antes da volta transformada do material.'),
        l('Cadência e articulação de seções', 35, 'Pontos cadenciais e mudanças de textura definem onde a forma respira e onde a tensão se acumula.'),
        l('Formas abertas e práticas contemporâneas', 35, 'Composições modulares, minimalistas e texturais podem substituir a progressão temática por processo, repetição ou timbre.')
      ]),
      m('Textura, contraponto e timbre', 'Constrói a dimensão vertical e sonora.', [
        l('Monofonia, homofonia e polifonia', 35, 'A escolha textual determina quantas linhas independentes competem ou se apoiam e como a informação é distribuída.'),
        l('Contraponto de duas e três vozes', 45, 'A escrita linear exige independência melódica e coerência harmônica simultânea, com tratamento cuidadoso de dissonâncias.'),
        l('Orquestração e registro', 45, 'Atribuir frases a instrumentos considera extensão, tessitura, ataque, projeção e equilíbrio espectral.'),
        l('Dinâmica, articulação e expressão', 30, 'Marcações de intensidade, ataque e fraseado convertem notas em discurso interpretável.')
      ]),
      m('Processo e revisão', 'Leva o rascunho à obra final.', [
        l('Esboço, rascunho e partitura', 30, 'Trabalhar em camadas do esqueleto formal à escrita detalhada evita perder a arquitetura ao polir trechos isolados.'),
        l('Escuta de gravação de referência', 40, 'Ouvir uma execução sintetizada ou gravada revela desequilíbrios, repetições e transições que a leitura silenciosa não percebe.'),
        l('Revisão estrutural e corte', 40, 'Cortar ou fundir seções com base na função formal fortalece a clareza sem perder material essencial.'),
        l('Preparação de partes e entrega', 30, 'Partes separadas, numeração de compassos e notas de execução tornam a obra utilizável por intérpretes.')
      ])
    ],
    [
      q('Qual técnica desenvolve um motivo mantendo sua identidade e mudando seu nível de altura?', ['Sequência ou transposição', 'Apenas aumentar a dinâmica', ' eliminar o ritmo', 'Trocar o compasso'], 0, 'A sequência repete o padrão em diferentes alturas preservando a relação intervalar.'),
      q('Na forma sonata, o desenvolvimento tem como função principal:', ['Apresentar o tema pela primeira vez', 'Elaborar e transformar o material temático entre exposição e reexposição', 'Encerrar a obra sem retorno', 'Substituir a cadência'], 1, 'É a seção de elaboração de conflito e variação dos temas expostos.'),
      q('A polifonia caracteriza-se por:', ['Uma única melodia sem acompanhamento', 'Múltiplas linhas melódicas independentes simultâneas', 'Apenas acordes em bloco', 'Ausência de ritmo'], 1, 'A independência das vozes é o traço definidor do contraponto.'),
      q('A orquestração deve considerar prioritariamente:', ['Apenas o número de instrumentos', 'Extensão, tessitura, ataque e equilíbrio espectral de cada fonte', 'O preço dos instrumentos', 'A capital da orquestra'], 1, 'A adequação depende de registro e função sonora de cada instrumento.')
    ]),

  c('violao', 'Violão', 'Básico', 70,
    'Postura, técnica de mão direita e esquerda, acordes, ritmos, dedilhado e leitura de cifras.',
    'O curso oferece base técnica e musical para o violão: afinação, posicionamento, formação de acordes, trocas sem interrupção, ritmos acompanhantes, dedilhado e interpretação de peças progressivas.',
    'O violão é instrumento de acompanhamento e de solo; técnica organizada evita tensão e permite que a musicalidade se manifeste com fluidez.',
    ['Afinar e posicionar o instrumento sem tensão', 'Formar e trocar acordes com limpeza', 'Executar ritmos e dedilhados básicos', 'Ler cifras e tablaturas e acompanhar canções'],
    'Iniciantes de todas as idades e músicos que desejam consolidar técnica de violão.',
    ['Coordenação bimanual', 'Vocabulário harmônico de acordes', 'Sense de pulso e ritmo', 'Interpretação musical'],
    'Nenhum pré-requisito; instrumento recomendado.',
    'Execução de três peças de complexidade crescente com acordes, dedilhado e dinâmica, acompanhada de ficha de prática de quatro semanas.',
    BIB_MUS,
    [
      m('Instrumento e postura', 'Estabelece base ergonômica e afinação.', [
        l('Partes do violão, cordas e afinação padrão', 20, 'A afinação E-A-D-G-B-E organiza o instrumento; conhecer cordas, trastes e ponte permite ajuste e manutenção básica.'),
        l('Postura, apoio e relaxamento', 25, 'Pés estáveis, instrumento apoiado e ombros soltos previnem tensão cervical e facilitam a movimentação da mão esquerda.'),
        l('Mão direita: polegar e dedos', 25, 'A posição da mão e o contato com as cordas determinam ataque, volume e possibilidade de dedilhado sem travamento.'),
        l('Mão esquerda: arco, ponta dos dedos e pressão', 25, 'Dedos curvados sobre a ponta e pressão mínima necessária produzem som limpo sem fadiga nem buzina.')
      ]),
      m('Acordes e trocas', 'Constrói o vocabulário harmônico.', [
        l('Primeiros acordes abertos e formações', 30, 'Acordes de ré, lá, mi, sol e dó formam a base de grande parte do repertório popular e exigem limpeza de cada corda.'),
        l('Barras e acordes com sétima', 35, 'A barra exige alinhamento do dedo indicador e força distribuída, enquanto sétimas ampliam a cor harmônica.'),
        l('Trocas rítmicas e economia de movimento', 30, 'Antecipar o próximo acorde e manter dedos próximos ao braço reduz pausas e torna o acompanhamento contínuo.'),
        l('Ritmos de acompanhamento e batidas', 30, 'Padrões de downstroke e upstroke em compassos 2/4, 3/4 e 4/4 devem servir à canção, não impor um estereótipo.')
      ]),
      m('Dedilhado e melodia', 'Desenvolve independência e expressão.', [
        l('Dedilhado: padrões e independência', 35, 'Atribuir o polegar ao baixo e dedos às agudas em padrões estáveis constrói base para arranjos e peças clássicas.'),
        l('Escalas e posições no braço', 35, 'Percorrer posições e escalas com dedicação definida facilita improvisação e leitura de melodias.'),
        l('Técnica de ataque, dynamics e articulação', 30, 'Variação de força e proximidade da ponte altera timbre e intensidade, permitindo fraseado expressivo.'),
        l('Leitura de cifra, tablatura e partitura', 30, 'Cada sistema fornece informação distinta; combiná-los amplia autonomia na aprendizagem de repertório.')
      ]),
      m('Repertório e prática', 'Transforma exercícios em música.', [
        l('Acompanhamento de canção e escuta ativa', 30, 'Acompanhar exige ouvir o todo, ajustar volume e entrar no tempo do grupo sem depender de marcações visíveis.'),
        l('Estudo de peça em etapas', 35, 'Dividir trechos curtos, praticar lentamente com metrônomo e só depois acelerar constrói precisão sólida.'),
        l('Improvisação e criação de arranjo', 30, 'Variar dedilhado, omitir ou acrescentar notas e criar introduções desenvolve repertório próprio.'),
        l('Rotina de prática e manutenção', 25, 'Sessões curtas e regulares com objetivos específicos e cuidado com cordas e humidade preservam o instrumento e o progresso.')
      ])
    ],
    [
      q('A afinação padrão do violão, da sexta à primeira corda, é:', ['E-A-D-G-B-E', 'C-G-D-A-E-B', 'D-A-D-G-B-D', 'E-B-G-D-A-E'], 0, 'A sequência E-A-D-G-B-E é a afinação padrão mais difundida.'),
      q('Para evitar buzina ao formar um acorde, o dedo deve:', ['Pressionar o máximo possível', 'Apoiar próximo à ponta com pressão mínima suficiente e arco estável', 'Pressionar no meio do traste', 'Ficar totalmente esticado'], 1, 'A ponta do dedo com arco firme e pressão controlada garante contato limpo.'),
      q('No acompanhamento rítmico, a escolha da batida deve servir prioritariamente a:', ['Uma fórmula fixa qualquer', 'Ao caráter e ao andamento da canção', 'Apenas à velocidade da mão', 'Ao número de cordas'], 1, 'O padrão rítmico deve expressar o estilo e apoiar a interpretação.'),
      q('Estudar um trecho lentamente com metrônomo antes de acelerar desenvolve principalmente:', ['Volume', 'Precisão de tempo e limpeza de execução', 'Afinação automática', 'Memória visual'], 1, 'A velocidade controlada permite corrigir movimentos antes de automatizá-los.')
    ]),

  c('guitarra', 'Guitarra', 'Intermediário', 100,
    'Técnica elétrica: palhetada, legato, bend, vibrato, escalas, improvisação e equipamento.',
    'O curso desenvolve técnica de guitarra elétrica e linguagem improvisatória: postura, palhetada alternada e economy, dedos de mão esquerda, expressive techniques, escalas modais e configuração de amplificador e efeitos.',
    'A guitarra elétrica exige controle de ruído, articulação e timbre tanto quanto domínio de altura; o som é moldado por mãos, instrumento e cadeia de amplificação.',
    ['Controlar palhetada e sincronização das mãos', 'Executar legato, bends e vibrato com afinação', 'Improvisar sobreprogressões usando escalas e modos', 'Configurar guitarra, pedalboard e amplificador'],
    'Guitarristas com noções básicas de acordes e ritmo que desejam técnica e improvisação.',
    ['Precisão mecânica', 'Expressão e afinação no bend', 'Vocabulário melódico', 'Consciência de timbre'],
    ['Noções de teoria musical e prática básica de instrumento.'],
    'Gravação de duas interpretações (estudo técnico e solo improvisado sobre progressão de 12 compassos) com ficha de equipamento e análise de afinação.',
    BIB_MUS,
    [
      m('Técnica e ergonomia', 'Organiza o movimento sem tensão.', [
        l('Postura, strap, altura e posição da palheta', 25, 'Ajuste de correia e ângulo do instrumento permite que ambos os braços fiquem soltos e a palheta incida com consistência.'),
        l('Palhetada alternada, sweep e economy', 40, 'Direção da palheta e economia de movimento determinam clareza em frases rápidas e alternância entre cordas.'),
        l('Sincronia de mãos e mute', 35, 'A mão direita abafa cordas não desejadas e a esquerda controla ruído de cordas abertas, essenciais em ganho alto.'),
        l('Aquecimento e prevenção de lesão', 25, 'Exercícios progressivos em volume baixo e pausas frequentes previnem tendinite e rigidez.')
      ]),
      m('Expressão e afinação', 'Domina recursos específicos do instrumento.', [
        l('Legato: hammer-on, pull-off e slides', 35, 'Ataques com os dedos produzem continuidade e fluidez, exigindo altura e volume equilibrados.'),
        l('Bend e vibrato: afinação e controle', 45, 'A tensão da corda means que o objetivo de semitons deve ser calibrado de ouvido, com vibrato regular e intencional.'),
        l('Palm mute, tapping e harmônicos', 35, 'Recursos de ataque e abafamento ampliam o vocabulário rítmico e timbrístico sem recorrer a efeitos externos.'),
        l('Dinâmica e fraseado', 30, 'Variar intensidade da palheta e ataque molda a interpretação muito antes de qualquer pedal.')
      ]),
      m('Teoria aplicada e improvisação', 'Conecta harmonia ao solo.', [
        l('Pentatônicas, modos e arpejos de acorde', 45, 'Escolher notas de acordo com a função do acorde e o contexto modal evita frases mecânicas sobrepostas sem direção.'),
        l('Target notes e resolução melódica', 40, 'Destacar notas-chave do acorde em tempos fortes dá direção ao solo e comunica a harmonia ao ouvinte.'),
        l('Ritmo no solo e espaço', 35, 'Silêncio, repetição e variação rítmica tornam uma frase mais memorável do que densidade constante de notas.'),
        l('Transcrição e repertório', 40, 'Transcrever frases de referência de ouvido constrói vocabulário autêntico e aguça a percepção de timing e timbre.')
      ]),
      m('Som e produção', 'Configura a cadeia de sinal.', [
        l('Captadores, potenciômetros e cordas', 30, 'Posição do captador, calibragem e bitola alteram ataque, sustain e resposta harmônica.'),
        l('Amplificador: clean, drive e EQ', 35, 'Ganho, equalização e resposta de gabinete definem a base do timbre antes de qualquer pedal.'),
        l('Pedais: compressão, overdrive, delay e reverb', 35, 'A ordem da cadeia e o nível de entrada de cada pedal afetam dinâmica e clareza, exigindo testes comparativos.'),
        l('Gravação em estúdio e DI', 30, 'Combinar captura de amplificador e sinal direto, com níveis controlados, amplia possibilidades na mixagem.')
      ])
    ],
    [
      q('No bend, o controle de afinação depende principalmente de:', ['Apenas da força do dedo', 'Calibrar auditivamente a tensão até o semitom ou intervalo desejado', 'Aumentar o ganho do amplificador', 'Usar corda mais grossa'], 1, 'A resposta varia com corda, escala e ação, exigindo referência auditiva.'),
      q('O palm mute é executado:', ['Com a ponta da palheta sobre o capo', 'Apoiando a lateral da mão direita junto à ponte para abafar as cordas', 'Soltando todas as cordas', 'Apenas com pedal'], 1, 'O contato da mão próximo à ponte encurta o sustain e define ataque percussivo.'),
      q('Ao improvisar, usar target notes do acorde em tempos fortes serve para:', ['Ocultar a harmonia', 'Explicitar a função harmônica e dar direção à frase', 'Eliminar o ritmo', 'Aumentar a distorção'], 1, 'As notas de referência conectam o solo à progressão.'),
      q('A ordem dos pedais na cadeia afeta:', ['Apenas a cor da interface', 'A interação entre sinais, dinâmica e saturação', 'A afinação das cordas', 'O número de trastes'], 1, 'Compressão, drive e delay em ordens distintas produzem resultados diferentes.')
    ]),

  c('tecnica-vocal', 'Técnica Vocal', 'Intermediário', 110,
    'Respiração, apoio, ressonância, extensão, dicção cantada e interpretação com segurança vocal.',
    'O curso desenvolve canto com base fisiológica: alinhamento postural, gestão do fluxo de ar, equilíbrio de registros, ressonância, afinação, articulação e repertório progressivo.',
    'Cantar bem é coordenar respiração, laringe e ressonância com intenção musical, sem forçar a voz além de sua extensão e resistência.',
    ['Gerenciar fluxo de ar e apoio no canto', 'Conectar registros e ampliar extensão com segurança', 'Ajustar ressonância e afinação', 'Interpretar texto cantado com dicção e expressão'],
    'Cantores iniciantes e intermediários, coristas, compositores e profissionais de voz falada.',
    ['Coordenação respiratória', 'Afinação e ouvido', 'Ressonância e timbre', 'Interpretação e saúde vocal'],
    ['Noções de teoria musical recomendadas.'],
    'Apresentação de duas peças de repertório com ficha técnica de registro, respirações marcadas e relatório de prática vocal.',
    BIB_MUS,
    [
      m('Instrumento e respiração', 'Constrói a base da emissão', [
        l('Postura, laringe e liberação de tensão', 30, 'Alinhamento corporal e laringe em posição neutra permitem que o ar passe sem compressão nem elevação da garganta.'),
        l('Respiração abdominal-costal e apoio', 40, 'A inspiracao profunda e a descida controlada do diafragma fornecem pressão estável para frases cantadas longas.'),
        l('Ataque, emissão e desligamento', 35, 'Iniciar e encerrar a nota com fluxo coordenado evita ataques duros, clicks e perda de afinação no final.'),
        l('Aquecimento vocal específico para canto', 30, 'Sirenes, labialização e vogais em intensidade leve preparam registros sem fadiga.')
      ]),
      m('Afinação, registros e ressonância', 'Unifica extensão e qualidade timbrística.', [
        l('Ouvido interno e afinação', 35, 'Antecipar a altura antes de emitir e corrigir por referência harmônica produz afinação mais estável do que reagir depois.'),
        l('Registros peitoral, cabeça e passagem', 45, 'A transição entre registros exige equilíbrio de pressão e ressonância para evitar quebra brusca ou esforço excessivo.'),
        l('Ressonância e vogais de trabalho', 40, 'Ajustar cavidade oral, mandíbula e poupa permite uniformidade timbrística ao longo da extensão.'),
        l('Extensão e tessitura', 30, 'Tessitura é a faixa de conforto; ampliar extensão é processo gradual que não deve substituir a escolha de repertório adequado.')
      ]),
      m('Texto e expressão', 'Integra palavra e música.', [
        l('Dicção no canto e vogais anteriores', 35, 'A articulação deve permanecer inteligível sob sustentação prolongada sem deslocar a laringe nem endurecer a mandíbula.'),
        l('Fraseado, respiração e pontuação musical', 35, 'Planejar onde respirar preserva o sentido do texto e a linha melódica, evitando cortes no meio de ideias.'),
        l('Vibrato, dinâmica e cor vocal', 35, 'O vibrato saudável nasce de fluxo livre e serve à expressão, não para disfarçar instabilidade de afinação.'),
        l('Interpretação e presença cênica', 30, 'A intenção do texto orienta escolhas de intensidade, tempo e cor em coerência com o estilo.')
      ]),
      m('Estilo, prática e cuidado', 'Aplica a técnica a repertório variado.', [
        l('Estilos: clássico, popular, jazz e musical', 40, 'Cada estilo negocia de modo distinto vibrato, ataque, afinação e proporção entre texto e som.'),
        l('Canto em conjunto e afinação de grupo', 35, 'Ouvir as vozes vizinhas e ajustar uníssono e intervalos é competência distinta do canto solo.'),
        l('Microfone e amplificação', 30, 'Técnica de proximidade, plosivas e monitoração protege a voz e melhora a inteligibilidade em apresentações.'),
        l('Higiene, descanso e sinais de alerta', 30, 'Rouquidão persistente, dor e perda de extensão indicam necessidade de avaliação especializada e revisão de hábitos.')
      ])
    ],
    [
      q('A tessitura de um cantor corresponde a:', ['A extensão máxima absoluta', 'A faixa de alturas em que a voz soa mais confortável e equilibrada', 'O registro mais agudo', 'A velocidade do vibrato'], 1, 'Escolher repertório dentro da tessitura preserva qualidade e saúde vocal.'),
      q('O apoio respiratório no canto consiste em:', ['Contrair a garganta', 'Controlar a saída de ar pelo diafragma e musculatura costal', 'Prender o ar antes de cada nota', 'Aumentar o volume sem limite'], 1, 'Pressão subglótica estável sustenta a nota sem compressão laringea.'),
      q('Na passagem entre registros, o objetivo técnico é:', ['Forçar o registro peitoral até o limite', 'Equilibrar fluxo e ressonância para uma transição sem quebra nem esforço', 'Parar de respirar', 'Mudar a vogal bruscamente'], 1, 'A mixagem gradual de registros evita rupturas e fadiga.'),
      q('Um vibrato saudável depende principalmente de:', ['Oscilação forçada da mandíbula', 'Fluxo de ar livre e laringe sem tensão', 'Aumento de volume', 'Aperto dos lábios'], 1, 'O vibrato é subproduto de emissão equilibrada, não de movimento artificial.')
    ]),

  c('producao-musical-digital', 'Produção Musical Digital', 'Avançado', 200,
    'DAW, gravação, edição, síntese, amostragem, arranjo, automação e entrega de faixas.',
    'O curso cobre a produção de música em ambiente digital da sessão à entrega: configuração de DAW, captação e edição, instrumentos virtuais, síntese, amostragem, arranjo, automação e exportação.',
    'Produzir é decisão estética mediada por tecnologia: o domínio do software só produz resultado quando a serviço de arranjo, timbre e intenção musical.',
    ['Configurar sessão, tempo, grid e roteamento', 'Gravar e editar áudio com precisão e limpeza', 'Aplicar síntese e amostragem com critério', 'Arranjar, automatizar e mixar uma faixa', 'Exportar e documentar o projeto'],
    'Produtores, compositores, beatmakers, engenheiros de áudio e músicos que produzem em casa ou estúdio.',
    ['Fluxo de DAW', 'Design de som', 'Arranjo e automação', 'Escuta crítica'],
    ['Noções de teoria musical e áudio digital.'],
    'Faixa original de 2 a 3 minutos produzida integralmente, com sessão organizada, relatório de arranjo, cadeia de efeitos e versões de entrega.',
    BIB_MUS,
    [
      m('Sessão e captação', 'Organiza o projeto antes de criar.', [
        l('Configuração de DAW, sample rate e buffer', 30, 'Taxa de amostragem, profundidade e tamanho de buffer equilibram qualidade e latência durante gravação e reprodução.'),
        l('Roteamento, tracks, buses e groups', 35, 'Estruturar trilhas e barramentos por função facilita processamento em grupo, automação e mixagem.'),
        l('Gravação, comping e edição de takes', 40, 'Selecionar as melhores partes de múltiplas tomadas e emendar com crossfades limpos preserva performance e continuidade.'),
        l('Quantização, timing e groove', 35, 'Alinhar eventos ao grid melhora precisão, mas quantização excessiva elimina o groove natural da execução.')
      ]),
      m('Síntese e design de som', 'Cria e molda fontes sonoras.', [
        l('Osciladores, filtros e envelope ADSR', 45, 'A combinação de forma de onda, corte de filtro e envelope define o caráter e a evolução temporal de um timbre.'),
        l('Síntese subtrativa, FM e wavetable', 45, 'Cada paradigma oferece mecanismos distintos de geração e modulação espectral, adequados a papéis diferentes no arranjo.'),
        l('Amostragem, slicing e pitch', 40, 'Recortar e afinar amostras exige atenção a artifacts, contexto harmônico e licenciamento do material usado.'),
        l('Bibliotecas, presets e personalização', 30, 'Partir de presets é legítimo, mas editar parâmetros e combinar camadas constrói identidade sonora própria.')
      ]),
      m('Arranjo e automação', 'Dá forma e movimento à faixa.', [
        l('Densidade, registro e espaço espectral', 40, 'Distribuir elementos por faixa de frequência e momento de entrada evita competição e mantém interesse ao longo da obra.'),
        l('Dinâmica formal e builds', 35, 'Introdução, verso, pré-refrão, refrão e ponte funcionam quando a variação de energia e textura é gradual e motivada.'),
        l('Automação de volume, filtro e pan', 35, 'Automações sutis criam movimento e destaque sem exigir mudanças bruscas de arranjo.'),
        l('Referências e contraste estilístico', 30, 'Comparar com faixas de referência em níveis calibrados ajuda a situar a própria produção sem copiá-la.')
      ]),
      m('Mixagem e entrega', 'Prepara a obra para circulação.', [
        l('Balanceamento inicial e panorama', 35, 'Definir níveis relativos antes de equalizar ou comprimir reduz decisões corretivas e preserva transparência.'),
        l('Efeitos de tempo: delay e reverb', 40, 'Tempo de delay sincronizado e decaimento de reverb constroem profundidade coerente com o andamento da faixa.'),
        l('Energy, loudness e limitação', 35, 'Buscar intensidade sem esmagar a dinâmica mantém impacto e conforto auditivo em diferentes sistemas.'),
        l('Exportação, metadados e backup', 30, 'WAV master, versão para streaming, tags e sessão versionada completam a entrega profissional.')
      ])
    ],
    [
      q('O parâmetro ADSR de um sintetizador descreve:', ['A resolução da gravação', 'A evolução temporal do envelope de amplitude: ataque, decaimento, sustain e release', 'A ordem das faixas', 'O tamanho do buffer'], 1, 'O envelope define como o som começa, sustenta e termina.'),
      q('A quantização excessiva de MIDI tende a:', ['Aumentar o groove humano', 'Remover variações sutis de timing e deixar a execução mecânica', 'Melhorar a afinação', 'Reduzir a latência'], 1, 'O groove depende de microdesvios intencionais em relação ao grid.'),
      q('Em arranjo, distribuir elementos em faixas de frequência distintas visa:', ['Aumentar o número de trilhas', 'Reduzir mascaramento e dar clareza a cada voz', 'Eliminar a bateria', 'Padronizar o volume'], 1, 'Ocupar o mesmo espectro simultaneamente torna a mixagem confusa.'),
      q('O que deve ser feito antes de equalizar ou comprimir individualmente?', ['Limitar o master', 'Estabelecer balanceamento de níveis e panorama no arranjo', 'Exportar', 'Desativar efeitos de tempo'], 1, 'Um bom balance reduz a necessidade de correção eevita cadeias de processamento desnecessárias.')
    ]),

  c('mixagem', 'Mixagem', 'Avançado', 180,
    'Equilíbrio, equalização, dinâmica, espaço estereofônico e automação na integração de múltiplas fontes.',
    'O curso aprofunda a arte e a técnica de mixar: preparação de sessão, ganho em cascata, equalização corretiva e criativa, compressão, saturação, efeitos de tempo e validação em múltiplos sistemas.',
    'Mixar é construir um todo coerente a partir de fontes competed: cada decisão afeta o espectro, a dinâmica e a percepção de todas as demais.',
    ['Organizar sessão e calibrar níveis de trabalho', 'Resolver mascaramento por equalização e panorama', 'Controlar dinâmica com compressão e automação', 'Construir profundidade com efeitos de tempo', 'Validar mix em diferentes sistemas e níveis'],
    'Produtores, engenheiros de áudio e músicos que desejam mixagens consistentes e profissionais.',
    ['Escuta analítica', 'Gestão de espectro e dinâmica', 'Espacialização', 'Controle de qualidade'],
    ['Produção Musical Digital ou experiência em gravação e edição.'],
    'Mixagem completa de uma faixa multitrilha com relatório de cadeia por instrumento, notas de equalização, compressão e versões revisadas.',
    BIB_MUS,
    [
      m('Preparação e equilíbrio', 'Define a base antes de processar.', [
        l('Organização de trilhas, naming e ganho em cascata', 30, 'Trilhas limpas, nomeadas e com níveisconsistentes evitam surpresas ao inserir processadores e facilitam revisões.'),
        l('Calibração de monitor e nível de escuta', 30, 'Escutar em nível moderado e calibrado previne fadiga e impede que volume mais alto seja confundido com melhor mix.'),
        l('Static balance: faders, panorama e hierarquia', 40, 'Antes de plugins, decidir o que é protagonista e onde cada fonte se posiciona resolve grande parte dos problemas de clareza.'),
        l('Referências calibradas e A/B', 35, 'Alternar com faixas de referência no mesmo nível revela diferenças reais de espectro, dinâmica e profundidade.')
      ]),
      m('Espectro e dinâmica', 'Modela tom e controle de nível.', [
        l('Equalização corretiva e mascaramento', 45, 'Identificar frequências conflitantes por escuta e analisador e removê-las com Q adequado libera espaço sem afinar o timbre.'),
        l('Equalização criativa e curvas suaves', 35, 'Realces amplos e gentis moldam presença e calor; curvas radicais devem ser justificadas pela intenção musical.'),
        l('Compressão: ataque, release, ratio e knee', 45, 'Compressão controla picos e densidade, mas altera ataque e sustain do instrumento, exigindo ajuste ao material.'),
        l('Automação versus compressão', 35, 'Para variações grandes e previsíveis de nível, automação de fader é mais transparente do que compressão intensa.')
      ]),
      m('Espaço e profundidade', 'Constrói a dimensão da cena sonora.', [
        l('Panorama, largura e compatibilidade mono', 35, 'Posicionar fontes em estéreo amplia clareza, mas elementos centrais e graves devem permanecer coerentes em mono.'),
        l('Reverb: tamanho, pré-delay e tempo', 40, 'Pré-delay preserva ataque e inteligibilidade, enquanto o decaimento situa a fonte em um ambiente plausível.'),
        l('Delay, modulação e paralelo', 35, 'Efeitos em paralelo com filtragem e nível controlado acrescentam profundidade sem deslocar a fonte original.'),
        l('Camadas de frente, meio e fundo', 30, 'Hierarquizar distância por nível, brilho, reverberação e panorama torna a mixagem tridimensional.')
      ]),
      m('Validação e entrega', 'Fecha o trabalho com critério.', [
        l('Escuta em múltiplos sistemas e volumes baixos', 30, 'Verificar em fones, caixas pequenas e volume baixo expõe falhas de equilíbrio que monitores de estúdio disfarçam.'),
        l('Checagem de fase, mono e cliques', 35, 'Correlação de fase e ausência de estalos em cortes garantem compatibilidade com plataformas e rádio.'),
        l('Balanceamento de loudness e cabeça', 30, 'Ajuste final de nível e limitação preserva transientes e evita distorção em conversão para formatos comprimidos.'),
        l('Documentação e revisão por pares', 30, 'Notas de decisão e escuta externa identificam pontos cegos do próprio mixer.')
      ])
    ],
    [
      q('O mascaramento espectral ocorre quando:', ['Duas faixas têm níveis iguais', 'Fontes ocupam faixas de frequência semelhantes e competem entre si', 'Há pouco reverb', 'O panorama está centralizado'], 1, 'A sobreposição de energetic em mesma faixa dificulta distinguir as fontes.'),
      q('Para uma variação grande e pontual de nível ao longo de uma frase, qual recurso é mais transparente?', ['Compressão com ratio muito alto', 'Automação de fader', 'Limitação no master', 'Eliminação de reverb'], 1, 'Automação segue a intenção musical sem alterar a dinâmica interna do sinal.'),
      q('O pré-delay no reverb ajuda a:', ['Aumentar o volume da trilha', 'Preservar clareza do ataque direto antes do ambiente', 'Eliminar o panorama', 'Reduzir a taxa de amostragem'], 1, 'O intervalo antes das primeiras reflexões mantém definição e inteligibilidade.'),
      q('Por que validar a mix em volume baixo?', ['Porque é mais rápido', 'Porque falhas de equilíbrio e inteligibilidade ficam evidentes sem o efeito de loudness', 'Porque elimina a necessidade de equalização', 'Porque aumenta o headroom'], 1, 'Em nível baixo, o ouvido percebe com mais clareza desequilíbrios de médios e presença.')
    ]),

  c('masterizacao', 'Masterização', 'Avançado', 160,
    'Preparação final de faixas e álbuns: correção global, dinâmica, loudness, sequência e padrões de distribuição.',
    'O curso trata da etapa final da cadeia sonora: avaliação da mix, ajustes globais de espectro e dinâmica, image estereofônica, sequenciamento de álbum, loudness e geração de masters para diferentes meios.',
    'Masterização é controle de qualidade e coerência global, não reparo de problemas de arranjo ou mixagem; exige escuta crítica e respeito à dinâmica original.',
    ['Avaliar mixagens e diagnosticar problemas de origem', 'Aplicar EQ e dinâmica global com moderação', 'Gerenciar loudness, true peak e imagem', 'Sequenciar álbum e gerar entregas conforme normas'],
    'Engenheiros de masterização, produtores e mixers que desejam entregar masters compatíveis com plataformas e prensagem.',
    ['Escuta crítica de alto nível', 'Controle dinâmico transparente', 'Conformidade de especificações', 'Coerência de álbum'],
    ['Mixagem ou prática equivalente de produção musical.'],
    'Masterização de três faixas e sequenciamento de EP, com relatório de medições (LUFS, true peak), decisões e versões para streaming e CD.',
    BIB_MUS,
    [
      m('Avaliação e diagnóstico', 'Decide o que a master pode e deve fazer.', [
        l('Critérios de prontidão da mix', 30, 'Problemas de balanço, fase, distorção ou arranjo devem voltar à mixagem; a master atua sobre o todo já coerente.'),
        l('Escuta de referência e calibração', 35, 'Comparar em níveis iguais com referências do mesmo gênero define alvos realistas de espectro, dinâmica e loudness.'),
        l('Análise espectral e de dinâmica', 35, 'Medidores auxiliam a confirmar o que se ouve, mas não substituem a decisão auditiva nem definem gosto estético.'),
        l('Mono, fase e compatibilidade', 30, 'Verificar soma mono e correlação evita cancelamentos em sistemas playback comuns.')
      ]),
      m('Processamento global', 'Intervém com economia e transparência.', [
        l('Equalização global e tilt', 40, 'Ajustes amplos de inclinação espectral corrigem acúmulo global de grave ou excesso de agudo sem desfigurar instrumentos.'),
        l('Compressão de barramento e dinâmica de álbum', 45, 'Compressão suave e paralelo controlam picos e densidade, preservando a diferença entre seções calmas e intensas.'),
        l('Saturação e harmônicos sutis', 35, 'Processamento harmônico pode aumentar percepção de presença e coerência, exigindo cautela para não reduzir clareza.'),
        l('Estéreo, controlo de largura e baixo central', 35, 'Manter graves em mono e amplificar apenas o que é seguro evita instabilidade de imagem e perda em mono.')
      ]),
      m('Loudness e padrões', 'Atende aos requisitos de distribuição.', [
        l('LUFS integrado, momentâneo e short-term', 40, 'Medidas de loudness perceptual orientam o nível final de forma mais confiável que picos ou RMS isolados.'),
        l('True peak e limitação', 40, 'A limitação com lookahead e controle de true peak evita clipping após conversão D/A e codecs lossy.'),
        l('Padrões de streaming, CD e vinil', 35, 'Cada meio impõe limites de nível, faixa dinâmica e espectro extremo, exigindo versões específicas.'),
        l('Dither e conversão de bit depth', 30, 'Ao reduzir profundidade, dither aleatoriza erro de quantização e evita distorção em sinais de baixo nível.')
      ]),
      m('Álbum e entrega', 'Garante coerência e rastreabilidade.', [
        l('Sequenciamento, transições e pausas', 35, 'A ordem das faixas e o espaço entre elas constroem arco de escuta e identidade do conjunto.'),
        l('Coerência de nível e timbre entre faixas', 40, 'Ajustes relativos de loudness e espectro impedem que uma faixa pareça deslocada dentro do álbum.'),
        l('Metadados, ISRC e arquivos de entrega', 30, 'Tags, códigos de identificação e nomenclatura padronizada evitam erros de publicação e distribuição.'),
        l('Arquivo e versões', 25, 'Conservar master de alta resolução, versões de entrega e relatório de parâmetros permite futuras reedições.')
      ])
    ],
    [
      q('A unidade LUFS mede:', ['A frequência de corte', 'Loudness perceptual integrada ao longo do tempo', 'A taxa de amostragem', 'A largura estereofônica'], 1, 'LUFS (Loudness Units Full Scale) estima intensidade percebida pelo ouvido.'),
      q('O true peak difere do pico de amostra porque:', ['Ignora picos altos', 'Estima o pico entre amostras após reconstrução do sinal', 'Mede apenas o grave', 'É sempre menor'], 1, 'Interpolação entre amostras pode revelar picos acima do nível digital medido.'),
      q('Qual problema deve retornar ao mixer em vez de ser resolvido na masterização?', ['Loudness global baixo', 'Desequilíbrio entre voz e bateria dentro de uma faixa', 'Tilt espectral leve', 'Pico excessivo no master'], 1, 'Balanço interno de fontes é decisão de mixagem.'),
      q('O dither é aplicado ao:', ['Aumentar o volume', 'Reduzir profundidade de bits, minimizando distorção de quantização', 'Cortar frequências agudas', 'Sincronizar o tempo'], 1, 'Ruído de dither evita quantização não linear em níveis baixos.')
    ]),

  c('arranjo-musical', 'Arranjo Musical', 'Intermediário', 110,
    'Distribuição de vozes, instrumentação, densidade, contraste e adaptação de peças a formações diversas.',
    'O curso ensina a transformar uma ideia ou melodia em arranjo para diferentes formações instrumentais, equilibrando registro, função rítmica, harmonia, textura e dinâmica formal.',
    'Arranjar é escrever para fontes específicas em um contexto: decidir quem toca o quê, quando entra e quanto espaço ocupa define a leitura da obra.',
    ['Distribuir funções harmônicas, rítmicas e melódicas', 'Adaptar arranjo a diferentes formações', 'Gerenciar densidade e registro', 'Construir variações formais e transições'],
    'Compositores, arranjadores, líderes de banda, produtores e instrumentistas.',
    ['Instrumentação e registro', 'Densidade e textura', 'Função formal', 'Adaptação e revisão'],
    ['Teoria Musical e Harmonia Musical.'],
    'Arranjo de uma melodia fornecida em três versões: duo, trio e conjunto de sete instrumentos, com partituras e justificativa de escolhas.',
    BIB_MUS,
    [
      m('Funções e instrumentação', 'Define quem faz o quê.', [
        l('Melodia, harmonia, baixo e ritmo como papéis', 30, 'Cada função pode ser assumida por instrumentos distintos ao longo da forma, e sua clareza depende de registro e densidade.'),
        l('Extensões, tessituras e transposições', 35, 'Conhecer a escrita transposta de clarinete, saxofone e trompete evita notas fora da extensão e erros de tonalidade.'),
        l('Famílias instrumentais e equilíbrio acústico', 35, 'Cordas, sopros, percussão e teclados possuem ataques, sustentações e projeções que exigem distribuição cuidadosa.'),
        l('Voz, contracanto e preenchimento', 30, 'Uma linha secundária deve dialogar com a melodia sem disputar o mesmo registro ou sobrecarregar o texto.')
      ]),
      m('Textura e densidade', 'Controla a quantidade de informação.', [
        l('Espaço, silêncio e peso das seções', 30, 'O contraste entre arranjos leves e densos dá forma à energia e torna os clímax mais efetivos.'),
        l('Oitavas, dobras e reforço de linha', 35, 'Dobrar em oitava amplia presença e espessura, mas pode deslocar o centro de atenção se usado sem critério.'),
        l('Acompanhamentos:ostinato, colcheios e contraponto', 40, 'O padrão de acompanhamento deve apoiar o andamento e a harmonia sem repetição monótona nem competição rítmica.'),
        l('Transições e pontes instrumentais', 30, 'Preenchimentos, mudanças de textura e cadências preparam entradas de novas seções com clareza.')
      ]),
      m('Adaptação e estilo', 'Reescreve para contextos diferentes.', [
        l('Redução para duo, trio e banda', 40, 'Em formações reduzidas, cada voz assume múltiplas funções e a ausência de certas camadas exige redistribuição intencional.'),
        l('Arranjo para coro e vozes', 35, 'Divisão de registros, texto inteligível e afinação a cappella impõem critérios próprios de escrita.'),
        l('Gênero, groove e convenções de estilo', 35, 'Jazz, MPB, clássico e pop diferem em densidade, harmonização e papel da seção rítmica.'),
        l('Partitura, partes e ensaio', 30, 'Partes legíveis, com compassos de ensaio e marcações de ataque, reduzem tempo de estudo e evitam equívocos.')
      ]),
      m('Prática de arranjo', 'Integra decisões em projeto completo.', [
        l('Análise do material original', 30, 'Identificar tonalidade, forma, fraseado e pontos de tensão orienta todas as escolhas de instrumentação.'),
        l('Esboço formal e mapa de densidade', 35, 'Planejar em quadrícula quais camadas entram em cada seção evita acúmulo acidental e facilita revisão.'),
        l('Execução de referência e escuta', 40, 'Ouvir uma gravação de referência ou MIDI expõe regiões congestionadas e funções ausentes.'),
        l('Revisão com instrumentistas', 30, 'Validar conforto de execução e legibilidade com quem vai tocar é parte essencial do ofício.')
      ])
    ],
    [
      q('Ao reduzir um arranjo para trio, a principal exigência é:', ['Manter todos os instrumentos originais', 'Redistribuir funções essenciais entre as vozes disponíveis', 'Eliminar a harmonia', 'Duplicar a melodia em todas as vozes'], 1, 'Funções são preservadas, ainda que assumidas por menos fontes.'),
      q('Dobrar a melodia em oitava produz principalmente:', ['Redução de volume', 'Maior espessura e presença da linha', 'Mudança de compasso', 'Eliminação do contracanto'], 1, 'A oitava reforça e amplia o alcance perceptivo da melodia.'),
      q('Um contracanto eficaz deve:', ['Ocupar exatamente o mesmo registro da melodia', 'Dialogar com a linha principal mantendo independência e sem competir', 'Substituir o baixo', 'Repetir todas as notas da melodia'], 1, 'A independência de linha e o contraste de registro garantem clareza.'),
      q('Instrumentos transpositores exigem atenção a:', ['Apenas à UE do arquivo', 'Escrita em tonalidade e extensão adequadas ao instrumento real', 'Ao número de compassos', 'À cor da capa'], 1, 'A nota escrita soa em altura diferente da concertada, afetando tonalidade e tessitura.')
    ]),

  c('producao-de-rap-e-musica-geek', 'Produção de Rap e Música Geek', 'Intermediário', 100,
    'Beatmaking, flow, escrita de rimas, referências de cultura pop, arranjo e estética de produção independente.',
    'O curso aborda a produção de rap e música de temática geek com rigor de escrita e produção: construção de beat, métrica e flow, esquemas de rima, narrativa e worldbuilding lírico, sampleamento consciente e identidade estética.',
    'O humor e a referência cultural só funcionam quando sustentados por métrica precisa, flow natural e produção sólida; o curso trata o gênero com seriedade técnica.',
    ['Construir beats com groove, espaço e hierarquia', 'Escrever rimas com métrica, flow e esquema', 'Desenvolver narrativa e personagens líricos', 'Produzir e finalizar faixa com identidade própria'],
    'Produtores, MCs, compositores e criadores de conteúdo musical voltados a rap, humor e cultura pop.',
    ['Métrica e flow', 'Escrita e narrativa', 'Beatmaking', 'Identidade e produção'],
    ['Noções de ritmo e produção musical digital recomendadas.'],
    'Faixa original de 2 minutos com beat produzido, verso e refrão escritos, ficha de métrica e esquema de rima, mixagem e entrega.',
    BIB_MUS,
    [
      m('Beat e groove', 'Constrói a base rítmica e harmônica.', [
        l('BPM, swing e colocação de kick e snare', 35, 'O andamento e a microcolocação dos elementos definem o balanço; pequenos deslocamentos mudam completamente o groove.'),
        l('Hi-hats, percussão e variação de padrão', 30, 'Subdivisões, aberturas e fills mantêm interesse sem desviar do pulso central.'),
        l('Samples, loops e chopping', 40, 'Recortar e reorganizar amostras cria material novo, exigindo atenção a afinação, limpeza e origem/licença do som.'),
        l('Baixo, melodia e espaço para a voz', 35, 'Deixar faixa de frequência e densidade adequadas para o vocal distingue beat instrumental de beat pronto para MC.')
      ]),
      m('Métrica, flow e rima', 'Organiza a performance verbal.', [
        l('Sílabas, acentos e encaixe no tempo', 40, 'Contar sílabas e alinhar acentos tônicos aos tempos fortes do beat mantém inteligibilidade e naturalidade.'),
        l('Esquemas de rima e rimas internas', 40, 'Rimas cruzadas, encadeadas e internas ampliam densidade e musicalidade sem sacrificar o sentido.'),
        l('Flow: velocidade, pausa e variação', 35, 'Alternar densidade e respiro cria dinâmica e evita a monótonia de um único padrão silábico.'),
        l('Multissilábicas, assonância e rimas multicamadas', 30, 'Rimas com múltiplas sílabas e aproximações vocálicas acrescentam técnica e humor quando usadas com clareza.')
      ]),
      m('Letra, humor e narrativa', 'Dá conteúdo e identidade à faixa.', [
        l('Premissa, ponto de vista e gancho', 30, 'Uma ideia clara e um refrão memorável sustentam a peça mesmo quando o tema é brincalhão ou narrativo.'),
        l('Referências de cultura pop e legibilidade', 35, 'Referências funcionam quando comunicam algo ao público sem exigir decoder e sem substituir uma boa piada ou imagem.'),
        l('Personagem, worldbuilding e continuidade', 35, 'Narrativas seriadas em álbuns ou EP exigem regras internas e coerência de voz e tempo.'),
        l('Autocrítica: cortar e reescrever', 30, 'Linhas que só funcionam no papel devem ser ditas em voz alta sobre o beat antes de serem mantidas.')
      ]),
      m('Gravação e finalização', 'Leva a ideia ao lançamento.', [
        l('Captação de voz, presença e doubles', 35, 'Níveis limpos, compressão controlada e dobras bem alinhadas reforçam presença sem perder articulação.'),
        l('Arranjo de faixa e participações', 30, 'Entradas, pontes e features devem acrescentar perspectiva sem deslocar o foco do tema central.'),
        l('Mixagem de vocal sobre beat denso', 35, 'Escavar espaço por equalização e controlar graves e sibilância garante que a letra seja compreendida.'),
        l('Arte, metadados e lançamento independente', 30, 'Identidade visual, distribuição digital e direitos de sample completam o ciclo de produção independente.')
      ])
    ],
    [
      q('O que garante que uma linha de rap se encaixe naturalmente no beat?', ['Usar o maior número de sílabas possível', 'Alinhar acentos tônicos e sílabas ao pulso e aos espaços do groove', 'Ignorar o andamento', 'Falar sempre na mesma velocidade'], 1, 'Métrica e acentuação determinam o encaixe rítmico da fala.'),
      q('Variação de flow em uma faixa serve para:', ['Ocultar erros de escrita', 'Criar dinâmica, destacar momentos e evitar monotonia', 'Eliminar a rima', 'Aumentar o BPM'], 1, 'Contraste de densidade e pausa sustenta o interesse do ouvinte.'),
      q('Ao usar um sample de terceiros em lançamento comercial, é necessário:', ['Apenas citar o artista', 'Obter licença/autorização adequada dos detentores de direitos', 'Reduzir o volume', 'Alterar o BPM'], 1, 'Apropriação sonora exige liberação dos direitos autorais e conexos.'),
      q('Em beat destinado a rap, reservar espaço espectral para a voz significa:', ['Deixar a faixa inteira vazia', 'Evitar que baixo e melodiaocupem com intensidade a faixa de presença vocal', 'Remover a bateria', 'Aumentar o ganho do sample'], 1, 'A inteligibilidade do vocal depende de hierarquia espectral.')
    ])
];