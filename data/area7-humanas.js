import { c, m, l, q } from './helpers.js';

const BIB_HUM = [
  'Kuhn, T. S. A Estrutura das Revoluções Científicas. São Paulo: Perspectiva.',
  'Halliday, D., Resnick, R. & Walker, J. Fundamentals of Physics. 11ª ed. Wiley, 2018.',
  'Atkins, P. & de Paula, J. Atkins’ Physical Chemistry. 11ª ed. Oxford University Press, 2018.',
  'Stewart, J. Calculus: Early Transcendentals. 9ª ed. Cengage, 2020.',
  'Giddens, A. Sociologia. 8ª ed. Penso, 2012.'
];

export default [
  c('introducao-a-psicologia', 'Introdução à Psicologia', 'Básico', 60,
    'Método, áreas, processos cognitivos, afetivos, comportamentais e desenvolvimento humano.',
    'O curso apresenta a psicologia como ciência empírica do comportamento e dos processos mentais, percorrendo métodos de pesquisa, abordagens teóricas, desenvolvimento, cognição, emoção, personalidade e saúde mental.',
    'A psicologia oferece instrumentos para compreender a si mesmo e aos outros com rigor, distinguindo evidência de impressão e evitando diagnósticos informais.',
    ['Distinguir abordagens e métodos de pesquisa psicológica', 'Descrever etapas do desenvolvimento humano', 'Explicar processos de aprendizagem, memória e emoção', 'Aplicar noções de saúde mental com responsabilidade'],
    'Iniciantes em psicologia, educadores, gestores de pessoas e profissionais de saúde e comunicação.',
    ['Pensamento científico', 'Leitura de comportamento em contexto', 'Ética e respeito à diversidade', 'Autoconhecimento crítico'],
    'Nenhum pré-requisito. Conteúdo educacional, não habilita à prática clínica ou diagnóstica.',
    'Relatório de observação sistemática: formular pergunta, definir variáveis, registrar comportamento em contexto e discutir limites éticos e metodológicos.',
    BIB_HUM,
    [
      m('Ciência e método', 'Estabelece o estatuto empírico da disciplina.', [
        l('Objeto da psicologia e suas áreas', 25, 'A psicologia investiga comportamento e processos psicológicos em níveis que vão de mecanismos neurobiológicos a fenômenos sociais e culturais.'),
        l('Métodos: observação, experimento, correlato e estudo de caso', 35, 'Cada método responde a perguntas distintas, e apenas o experimento com randomização permite inferência causal mais robusta.'),
        l('Validade, confiabilidade e viés', 35, 'Instrumentos devem medir de modo consistente o que propõem medir, com controle de vieses de amostragem, expectativa e interpretação.'),
        l('Ética e direitos do participante', 25, 'Consentimento informado, confidencialidade, não dano e direito de retirada são requisitos de toda investigação com pessoas.')
      ]),
      m('Desenvolvimento e aprendizagem', 'Acompanha a construção de capacidades ao longo da vida.', [
        l('Desenvolvimento cognitivo e linguagem', 35, 'O pensamento e a linguagem transformam-se por interação entre maturação, experiência e mediação social em estágios e transições.'),
        l('Apego, socialização e contexto familiar', 35, 'Relações iniciais e práticas de cuidado moldam regulação emocional e modelos de relação, sem determinar de modo rígido o futuro.'),
        l('Condicionamento e aprendizagem social', 35, 'Associação, reforço e aprendizagem por observação explicam como comportamentos são adquiridos, mantidos e extinguidos.'),
        l('Adolescência, maturidade e envelhecimento', 30, 'Cada fase apresenta tarefas, mudanças e recursos próprios, compreendidas em contexto histórico e cultural.')
      ]),
      m('Processos psicológicos', 'Examina cognição, afeto e personalidade.', [
        l('Atenção, percepção e memória', 40, 'Atenção seleciona informação limitada, percepção organiza estímulos em significado e memória codifica, consolida e recupera experiências.'),
        l('Emoção, motivação e regulação', 40, 'Emoções envolvem avaliação, resposta corporal e expressão, e sua regulação depende de repertório e contexto.'),
        l('Personalidade e diferenças individuais', 35, 'Padrões relativamente estáveis de pensamento, sentimento e ação resultam de interação entre disposições, história e situação.'),
        l('Psicologia social: atitudes, grupos e influência', 40, 'Conformidade, obediência, identidade social e vieses cognitivos moldam julgamentos e comportamentos coletivos.')
      ]),
      m('Saúde, clínica e ética', 'Introduz aplicações com limites claros.', [
        l('Estresse, coping e promoção de saúde', 35, 'A avaliação do estímulo e dos recursos disponíveis modula a resposta ao estresse, que pode ser mitigada por hábitos e apoio social.'),
        l('Transtornos mentais e estigma', 35, 'Classificações descritivas orientam pesquisa e cuidado, mas não substituem avaliação profissional nem justificam rótulos pejorativos.'),
        l('Abordagens terapêuticas: panorama', 35, 'Terapias cognitivo-comportamentais, humanísticas, sistêmicas e outras diferem em foco e método, com evidências distintas por problema.'),
        l('Limites do conhecimento psicológico', 25, 'Correlações populacionais não determinam o indivíduo, e informação educativa não equivale a diagnóstico ou tratamento.')
      ])
    ],
    [
      q('Qual método permite maior controle sobre variáveis e inferência causal?', ['Estudo de caso', 'Experimento com randomização e grupo controle', 'Correlação simples', 'Observação naturalística'], 1, 'A randomização equilibra confundidores e permite isolar o efeito da variável manipulada.'),
      q('A validade de um instrumento refere-se à sua capacidade de:', ['Ser aplicado rapidamente', 'Medir efetivamente o construto que se propõe medir', 'Produzir sempre o mesmo resultado', 'Agradar ao participante'], 1, 'Validade diz respeito à precisão do que é medido; confiabilidade à consistência.'),
      q('Correlação entre duas variáveis permite concluir que:', ['Uma causa a outra', 'Há associação estatística, sem estabelecer causalidade por si só', 'Ambas são idênticas', 'Não há terceira variável'], 1, 'Variáveis de confusão e causalidade reversa podem explicar a associação.'),
      q('O consentimento informado em pesquisa exige:', ['Apenas assinatura sem explicação', 'Informação compreensível sobre objetivos, riscos, benefícios e direito de retirada', 'Ocultar o objetivo para evitar viés', 'Dispensar confidencialidade'], 1, 'A autonomia do participante é requisito ético central.')
    ]),

  c('sociologia', 'Sociologia', 'Básico', 55,
    'Sociedade, instituições, socialização, estratificação, tipos sociais e método sociológico.',
    'O curso apresenta a sociologia como análise das relações sociais e das instituições, combinando clássicos e perspectivas contemporâneas para examinar como normas, poder e desigualdade se organizam.',
    'A sociologia treina o olhar para além da experiência individual, situando comportamentos e instituições em estruturas e processos históricos.',
    ['Explicar o objeto e o método sociológico', 'Analisar socialização, papéis e instituições', 'Descrever formas de estratificação e desigualdade', 'Interpretar mudança social e conflito'],
    'Estudantes de ciências humanas, educadores, profissionais de políticas públicas e comunicação.',
    ['Imaginação sociológica', 'Análise institucional', 'Leitura de desigualdade', 'Método de pesquisa social'],
    'Nenhum pré-requisito.',
    'Análise sociológica de um fenômeno cotidiano: identificar atores, normas, instituições, desigualdades e interpretar com pelo menos duas perspectivas teóricas.',
    BIB_HUM,
    [
      m('Objeto e método', 'Define a perspectiva sociológica.', [
        l('A imaginação sociológica e o fato social', 25, 'A sociologia conecta experiências pessoais a padrões coletivos, tratando normas e instituições como realidades externas ao indivíduo.'),
        l('Métodos quantitativos e qualitativos', 30, 'Pesquisas por survey, entrevista em profundidade, observação e análise documental respondem a perguntas complementares sobre a vida social.'),
        l('Teóricos clássicos: Durkheim, Weber e Marx', 40, 'Fato social e coesão, ação social e racionalização, e conflito de classes oferecem lentes distintas para interpretar a modernidade.'),
        l('Ética e reflexividade na pesquisa', 25, 'O pesquisador situado deve considerar poder, anonimato e efeitos de sua presença no contexto investigado.')
      ]),
      m('Socialização e instituições', 'Analisa como a sociedade se reproduz e se transforma.', [
        l('Socialização, normas e papéis sociais', 30, 'Aprendizagem de normas e expectativas ocorre em família, escola, trabalho e mídia, produzindo tanto conformidade quanto resistência.'),
        l('Instituições: família, escola, Estado e religião', 35, 'Instituições organizam funções sociais duradouras, com regras, hierarquias e legitimidades que variam historicamente.'),
        l('Grupos, redes e capital social', 30, 'Pertencimento e vínculos distribuem informação, oportunidades e apoio, moldando trajetórias individuais e coletivas.'),
        l('Cultura, símbolos e identidade', 30, 'Sistemas de sentido e práticas culturais construem fronteiras de pertencimento e são continuamente renegociados.')
      ]),
      m('Desigualdade e poder', 'Examina a distribuição de recursos e oportunidades.', [
        l('Estratificação, classe, raça e gênero', 40, 'Posições sociais combinam renda, escolaridade, ocupação, raça, gênero e região, produzindo desigualdades estruturais e intersectadas.'),
        l('Poder, dominacão e hegemonia', 35, 'Poder não se limita à coerção: inclui capacidade de definir agenda, legitimar normas e moldar o senso comum.'),
        l('Trabalho, profissões e divisão social do trabalho', 35, 'A organização do trabalho transforma-se com tecnologia e mercado, alterando qualificação, precariedade e valor social.'),
        l('Movimentos sociais e conflito', 35, 'Ações coletivas disputam reconhecimento e recursos, reorganizando normas e instituições ao longo do tempo.')
      ]),
      m('Mudança e contemporaneidade', 'Situa o presente em processo histórico.', [
        l('Modernidade, urbanização e globalização', 35, 'Industrialização, cidades e fluxos globais reconfiguram vínculos, tempo, trabalho e identidades.'),
        l('Tecnologias digitais e sociabilidade', 35, 'Plataformas alteram formação de opinião, capital social e visibilidade, sem apagar desigualdades pré-existentes.'),
        l('Anomia, desvio e controle social', 30, 'Normas são construídas e sancionadas; o desvio revela limites e disputas de definição do que é aceitável.'),
        l('Sociologia aplicada e políticas públicas', 30, 'Diagnóstico social fundamentado orienta intervenções, desde que respeite a diversidade e a participação dos afetados.')
      ])
    ],
    [
      q('O conceito de "fato social", associado a Durkheim, refere-se a:', ['Opiniões individuais isoladas', 'Formas de agir, pensar e sentir exteriores ao indivíduo e com poder de coerção', 'Apenas leis escritas', 'Preferências de consumo'], 1, 'Os fatos sociais possuem exterioridade e coercividade em relação à consciência individual.'),
      q('A partir de Weber, a "ação social" é caracterizada por:', ['Ausência de sentido', 'Sentido que o agente atribui à própria conduta em relação a outros', 'Apenas comportamento instintivo', 'Determinação econômica exclusiva'], 1, 'A compreensão do sentido atribuído pelo ator é central ao método weberiano.'),
      q('A interseccionalidade em sociologia examina:', ['Apenas a renda', 'Como diferentes eixos de desigualdade combinam-se na experiência social', 'Apenas a escolaridade', 'Somente a idade'], 1, 'Classe, raça, gênero e outros eixos não atuam de modo independente.'),
      q('A estratificação social designa:', ['A divisão de tarefas dentro de uma família', 'A distribuição desigual de recursos, posições e oportunidades entre grupos', 'Um tipo de parentesco', 'A ordenação de cidades'], 1, 'Descreve hierarquias estruturadas entre posições sociais.')
    ]),

  c('filosofia', 'Filosofia', 'Básico', 55,
    'Argumentação, lógica, epistemologia, metafísica, ética, filosofia política e história do pensamento.',
    'O curso introduz a prática filosófica por meio da análise de argumentos e de grandes questões: o que podemos conhecer, o que existe, como devemos agir e como organizar a vida coletiva.',
    'Mais do que memorizar doutrinas, a filosofia exercita a capacidade de examinar pressupostos, distinguir conceitos e avaliar a coerência de razões.',
    ['Analisar argumentos, premissas e conclusões', 'Identificar falácias e pressupostos ocultos', 'Distinguir questões empíricas, lógicas e éticas', 'Relacionar correntes filosóficas a seus contextos'],
    'Iniciantes em filosofia, estudantes de todas as áreas e qualquer pessoa interessada em raciocínio crítico.',
    ['Rigor argumentativo', 'Leitura conceitual', 'Reflexão ética e política', 'Historicidade das ideias'],
    'Nenhum pré-requisito.',
    'Ensaio argumentativo de 2 páginas sobre questão ética ou epistemológica com tese, premissas, objeções, resposta e referências.',
    BIB_HUM,
    [
      m('Método e lógica', 'Ferramentas para avaliar razões.', [
        l('O que é filosofar: problema, conceito e argumento', 25, 'Filosofar consiste em problematizar evidências e conceitos aparentemente óbvios, formulando teses e oferecendo razões.'),
        l('Premissas, conclusões e validade', 30, 'Um argumento é válido quando a conclusão decorre das premissas, e sólido quando válido e com premissas verdadeiras.'),
        l('Falácias formais e informais', 30, 'Homem de palha, falsa dicotomia, apelo à autoridade e generalização apressada substituem razões por atalhos retóricos.'),
        l('Distinções conceituais e contraexemplos', 25, 'Testar uma definição contra casos-limite revela ambiguidades e afina o significado dos termos.')
      ]),
      m('Conhecimento e realidade', 'Investiga os limites do conhecer.', [
        l('Racionalismo, empirismo e síntese kantiana', 40, 'A discussão sobre a origem do conhecimento opõe razão e experiência e leva à distinção entre condições de possibilidade e conteúdo empírico.'),
        l('Verdade, justificação e ceticismo', 35, 'O ceticismo questiona a certeza e exige critérios de justificação, distinguindo verdade de crença bem-justificada.'),
        l('Ciência, falsabilidade e paradigmas', 35, 'A filosofia da ciência examina como hipóteses são testadas e como quadros teóricos orientam pesquisa e interpretação.'),
        l('Realidade, substância e fenômeno', 30, 'A metafísica discute o que existe independentemente da percepção e a relação entre aparência e estrutura.')
      ]),
      m('Ética e vida boa', 'Reflete sobre o agir.', [
        l('Deontologismo, consequencialismo e virtudes', 40, 'Avaliar ações por dever, por consequências ou por caráter oferece critérios distintos que podem entrar em conflito.'),
        l('Liberdade, responsabilidade e dignidade', 35, 'A imputabilidade moral depende de autonomia e conhecimento, e a dignidade recusa tratar pessoas meramente como meio.'),
        l('Ética aplicada: bioética, tecnologia e ambiente', 35, 'Decisões concretas exigem ponderar benefícios, riscos, consentimento, justiça e deveres para com futuras gerações.'),
        l('Moral, direito e conflito de normas', 30, 'Nem toda exigência moral é exigibilidade jurídica, e a obediência a uma norma injusta é problema filosófico clássico.')
      ]),
      m('Filosofia política e história', 'Situa o pensamento no tempo.', [
        l('Contrato social, soberania e legitimidade', 35, 'A autoridade política é questionada quanto à sua origem, ao consentimento dos governados e aos limites do poder.'),
        l('Justiça, igualdade e liberdade', 35, 'Concepções de justiça distribuem direitos e ônus segundo critérios de mérito, necessidade, igualdade ou liberdade.'),
        l('Antiguidade, modernidade e contemporaneidade', 30, 'Problemas e vocabulários mudam com o contexto histórico, sem que questões fundamentais desapareçam.'),
        l('Leitura de texto filosófico', 30, 'Identificar tese, contexto, objeções e rigor conceitual permite dialogar com obras clássicas sem anacronismo.')
      ])
    ],
    [
      q('Um argumento é considerado sólido (sound) quando:', ['É válido e todas as suas premissas são verdadeiras', 'É longo ecomplexo', 'Concorda com a maioria', 'Usa termos técnicos'], 0, 'Solidez combina validade lógica e verdade das premissas.'),
      q('A falácia do "homem de palha" consiste em:', ['Atacar a pessoa em vez do argumento', 'Deturpar a posição do adversário para refutá-la mais facilmente', 'Generalizar a partir de um caso', 'Apelar à emoção'], 1, 'Refuta-se uma versão simplificada ou distorcida, não a tese real.'),
      q('O princípio da falsabilidade, associado a Popper, exige que uma hipótese científica:', ['Seja imune a críticas', 'Possua consequências observáveis que possam refutá-la', 'Seja sempre confirmada', 'Não use matemática'], 1, 'A testabilidade e a possibility de refutação distinguem hipóteses empíricas.'),
      q('O consequencialismo avalia a moralidade de uma ação principalmente por:', ['A intenção do agente', 'Suas consequências', 'A conformidade a um dever absoluto', 'A tradição da comunidade'], 1, 'O utilitarismo é a forma mais conhecida de consequencialismo.')
    ]),

  c('historia-geral', 'História Geral', 'Básico', 65,
    'Da Antiguidade à contemporaneidade: civilizações, Estado, economia, guerras, revoluções eglobalização.',
    'O curso percorre os grandes processos históricos mundiais com ênfase em fontes, periodização e interpretação, articulando política, economia, cultura e sociedade.',
    'História não é lista de datas, mas investigação do passado a partir de fontes criticadas; compreender processos longos esclarece o presente.',
    ['Aplicar crítica de fontes e noções de periodização', 'Descrever formações Antigas, Medievais e Modernas', 'Analisar revoluções, impérios e conflitos', 'Relacionar processos globais ao mundo contemporâneo'],
    'Estudantes de História, ciências humanas, professores e interessados em formação histórica geral.',
    ['Crítica de fontes', 'Visão de longa duração', 'Interpretação historiográfica', 'Contextualização'],
    'Nenhum pré-requisito.',
    'Análise historiográfica de um evento: comparar duas fontes de épocas ou perspectivas distintas, identificar vieses e construir síntese fundamentada.',
    BIB_HUM,
    [
      m('Método e Antiguidade', 'Estabelece rigor e percorre as primeiras civilizações.', [
        l('fontes primárias, secundárias e crítica histórica', 25, 'Autoria, datação, finalidade, público e cadeia de transmissão determinam o que uma fonte pode e não pode sustentar.'),
        l('Mesopotâmia, Egito e civilizações asiáticas', 35, 'Agricultura irrigada, escrita, Estado e religião estruturam as primeiras formas de urbanização e administração.'),
        l('Grécia: pólis, democracia e filosofia', 35, 'A organização da pólis e a disputa pública de argumentos produziram conceitos políticos e epistemológicos duradouros.'),
        l('Roma: República, Império e direito', 35, 'A expansão romana disseminou infraestrutura, cidadania e tradição jurídica, além de transformar o Mediterrâneo.')
      ]),
      m('Idade Média e expandão', 'Analisa transformações do mundo medieval.', [
        l('Império Bizantino, Islã e redes de comércio', 40, 'O mundo medieval conectou Europa, África e Ásia por rotas comerciais, tradução de saberes e disputas religiosas.'),
        l('Feudalismo, Igreja e monarquias', 35, 'Relações de vassalagem, propriedade da terra e autoridade eclesiástica organizaram a vida política e social europeia.'),
        l('Cruzadas, pestes e crise do século XIV', 35, 'Guerras, epidemias e fome alteraram demografia, economia e legitimidade das instituições medievais.'),
        l('Renascimento e humanismo', 30, 'O resgate de textos clássicos e o humanismo deslocaram o foco do conhecimento e transformaram arte e educação.')
      ]),
      m('Era Moderna', 'Percorre Estado, capitalismo e revoluções.', [
        l('Expansão marítima e colonização', 40, 'Rotas oceânicas conectaram continentes, viabilizaram impérios coloniais e reconfiguraram trocas, populações e ecossistemas.'),
        l('Reforma religiosa, absolutismo e Iluminismo', 40, 'Disputas religiosas, centralização estatal e novas ideias sobre razão e direitos transformaram a política europeia.'),
        l('Revoluções Industriais e capitalismo', 40, 'Mecanização, fábrica, ferrovias e urbanização alteraram produção, trabalho, classe e relação com o ambiente.'),
        l('Revoluções Americana e Francesa', 40, 'Independência, cidadania, constituições e direitos civis redefiniram a legitimidade do poder e os conflitos políticos.')
      ]),
      m('Século XX e contemporaneidade', 'Interpreta guerras, descolonização e globalização.', [
        l('Guerras Mundiais e Holocausto', 40, 'Conflitos totais, mobilização industrial e crimes contra a humanidade reconfiguraram Estados e normas internacionais.'),
        l('Revolução Russa, fascismo e Guerra Fria', 40, 'Ideologias concorrentes, planejamento econômico e bipolaridade moldaram a política global por décadas.'),
        l('Descolonização e movimentos de direitos civis', 35, 'A formação de novos Estados e a luta por igualdade racial, de gênero e social ampliaram o conceito de cidadania.'),
        l('Globalização, instituições e desafios contemporâneos', 35, 'Fluxos financeiros, digitais e migratórios, junto à crise climática e desigualdade, definem o presente em disputa.')
      ])
    ],
    [
      q('A crítica interna de uma fonte histórica examina:', ['Apenas o estado de conservação do papel', 'Autoria, data, intenção, contexto e coerência do conteúdo', 'Somente o preço do documento', 'A tradução moderna'], 1, 'A análise interna avalia a confiabilidade do conteúdo e o ponto de vista do autor.'),
      q('A Revolução Industrial transformou principalmente:', ['Apenas a moda', 'Os modos de produção, o trabalho, a urbanização e as relações de classe', 'Somente a religião', 'A escrita cuneiforme'], 1, 'A mecanização e a fábrica reorganizaram a economia e a sociedade.'),
      q('A periodização histórica é:', ['Uma divisão natural e imutável do tempo', 'Uma ferramenta interpretativa construída segundo critérios temáticos', 'Uma lista de reis', 'Uma previsão do futuro'], 1, 'Diferentes abordagens periodizam o passado conforme o problema investigado.'),
      q('A DESCOLONIZAÇÃO do século XX envolveu:', ['A expansão de impérios europeus', 'A conquista de independência por povos colonizados e reconfiguração do sistema internacional', 'Apenas tratados comerciais', 'O retorno ao feudalismo'], 1, 'Processos políticos, sociais e armados encerraram formalmente impérios coloniais.')
    ]),

  c('historia-do-brasil', 'História do Brasil', 'Básico', 65,
    'Da colonização à República: economia, escravidão, Estado, revoluções, industrialização e democracia.',
    'O curso percorre a formação histórica brasileira articulando economia, poder, sociedade e cultura, com atenção à colonialidade, à escravidão, às revoluções e à construção republicana.',
    'Compreender a História do Brasil exige confrontar fontes e interpretações sobre continuidades e rupturas que moldam as desigualdades e instituições atuais.',
    ['Analisar a colonização e a economia açucareira e mineradora', 'Explicar a escravidão e suas consequências estruturais', 'Interpretar Independência, Império e República', 'Relacionar industrialização, autoritarismo e democracia'],
    'Estudantes de ciências humanas, professores e cidadãos interessados em formação histórica nacional.',
    ['Crítica de fontes', 'Visão estrutural e de longa duração', 'Interpretação historiográfica', 'Contextualização regional'],
    'Nenhum pré-requisito.',
    'Ensaio de interpretação histórica sobre um tema (escravidão, Independência ou industrialização) com confronto de duas fontes e fundamentação historiográfica.',
    BIB_HUM,
    [
      m('Colônia', 'Analisa a formação territorial, econômica e social.', [
        l('Povos indígenas e chegada dos portugueses', 30, 'A colonização envolveu encontros, conflitos, alianças, epidemias e apropriação de terras, transformando profundamente as populações originárias.'),
        l('Economia açucareira, engenho e escravidão', 40, 'A produção de açúcar no Nordeste estruturou latifúndio, monocultura e trabalho escravizado, com impactos duradouros na sociedade.'),
        l('Ciclo do ouro, Minas Gerais e urbanização', 35, 'A mineração deslocou o centro econômico e político, ampliou a presença administrativa e diversificou a vida urbana.'),
        l('Administração colonial, metrópole e resistências', 35, 'Sistema de governo, tributos e monopólios gerou tensões expressas em revoltas e movimentos de resistência indígena, quilombola e popular.')
      ]),
      m('Independência e Império', 'Examina a construção do Estado nacional.', [
        l('Crise do sistema colonial e Independência', 35, 'Fatores externos e internos, inclusive a resistência à transferência da corte, levaram à ruptura com Portugal em 1822.'),
        l('Primeiro Reinado, Regência e revoltas provinciais', 35, 'Disputas entre poder central e províncias e conflitos sobre escravidão e sucessão marcaram a consolidação do Império.'),
        l('Segundo Reinado: parlamentarismo, café e guerra do Paraguai', 40, 'A economia cafeeira, o sistema parlamentar e a guerra ampliaram o Estado e aprofundaram contradições sociais.'),
        l('Abolição, Lei Áurea e crise do Império', 35, 'A pressão abolicionista, a insuficiência de políticas de inclusão e a disputa militar e política levaram à queda da monarquia.')
      ]),
      m('República e industrialização', 'Percorre transformações do século XX.', [
        l('Proclamação da República e Constituição de 1891', 35, 'A mudança de regime introduziu federalismo e separação de poderes, mantendo fortes continuidades oligárquicas.'),
        l('República oligárquica, coronelismo e política dos governadores', 35, 'O poder regional e o voto aberto sustentaram arranjos de poder que limitaram a participação popular.'),
        l('Revolução de 1930, Estado Novo e trabalhismo', 40, 'Centralização, intervenção econômica e legislação trabalhista redefiniram a relação entre Estado, capital e trabalho.'),
        l('Industrialização, JK e a questão agrária', 40, 'Substituição de importações, infraestrutura e investimento estatal aceleraram a industrialização sem resolver a concentração fundiária.')
      ]),
      m('Autoritarismo e democracia', 'Interpreta o Brasil contemporâneo.', [
        l('Golpe de 1964, ditadura militar e resistência', 40, 'O regime autoritário combinou planejamento econômico, censura e repressão, enfrentado por movimentos e sociedade civil.'),
        l('Redemocratização e Constituição de 1988', 35, 'A Constituição ampliou direitos sociais, civis e ambientais e consolidou o Estado de Direito democrático.'),
        l('Estabilização econômica, neoliberalismo e desigualdade', 35, 'Planos de estabilização e abertura econômica alteraram inflação e produção, sem eliminar desigualdades estruturais.'),
        l('Políticas sociais, ambientais e desafios atuais', 35, 'Saúde, educação, previdência, ambiental e governança permanecem em disputa, exigindo análise histórica informada.')
      ])
    ],
    [
      q('A economia açucareira colonial caracterizou-se por:', ['Pequena propriedade e trabalho livre', 'Latifúndio, monocultura e trabalho escravizado', 'Industrialização e sindicatos', 'Mineração exclusiva'], 1, 'O engenho combinou grande propriedade, capital e escravidão.'),
      q('A Constituição de 1988 é comumente associada a:', ['A manutenção da monarquia', 'Ampliação de direitos civis, sociais e ambientais após o regime militar', 'O fim da República', 'A instituição do parlamentarismo'], 1, 'Foi o marco legal da redemocratização e da ampliação de garantias.'),
      q('O coronelismo na Primeira República referia-se a:', ['Uma patente militar', 'O poder local de grandes proprietários articulado com a política estadual', 'Um partido industrial', 'Uma reforma agrária'], 1, 'O poder coronelista sustentava o voto de cabresto e os arranjos oligárquicos.'),
      q('A Lei Áurea de 1888 determinou:', ['A independência do Brasil', 'A abolição formal da escravidão', 'A proclamação da República', 'A criação do Banco Central'], 1, 'Aboliu legalmente a escravidão, sem políticas reparatórias abrangentes.')
    ]),

  c('ciencia-politica', 'Ciência Política', 'Intermediário', 100,
    'Poder, Estado, regimes, sistemas eleitorais, partidos, instituições, políticas públicas e teoria democrática.',
    'O curso analisa o fenômeno político com critérios empíricos e normativos: conceitos de poder e legitimidade, desenho institucional, sistemas de governo e eleitorais, comportamento político e formulação de políticas.',
    'Ciência Política permite examinar como decisões coletivas são tomadas, quem participa e com que efeitos, separando descrição institucional de juízo partidário.',
    ['Distinguir poder, autoridade e legitimidade', 'Comparar sistemas de governo e eleitorais', 'Analisar partidos, eleitores e grupos de interesse', 'Avaliar políticas públicas e qualidade democrática'],
    'Estudantes de ciências humanas, servidores, jornalistas, ativistas e interessados em instituições democráticas.',
    ['Análise institucional', 'Método empírico', 'Teoria normativa', 'Leitura de conjuntura'],
    ['Noções de história e sociologia recomendadas.'],
    'Análise comparativa de um sistema de governo e de uma política pública, com indicadores de desempenho, atores, incentivos e recomendações.',
    BIB_HUM,
    [
      m('Conceitos e Estado', 'Delimita o objeto político.', [
        l('Poder, autoridade, legitimidade e soberania', 30, 'Poder é capacidade de influenciar decisões, autoridade é poder reconhecido como legítimo e soberania é a suprema autoridade sobre um território.'),
        l('Origem e formas do Estado', 35, 'O Estado moderno consolidou monopólio da coerção, burocracia, território e soberania por caminhos históricos diversos.'),
        l('Constitucionalismo, direitos e separação de poderes', 35, 'Constituições limitam o poder e distribuem funções entre órgãos, com mecanismos de controle e proteção de direitos.'),
        l('Método em Ciência Política', 30, 'Análise institucional, modelos de escolha racional, comparacao e estudo de caso combinam-se conforme a pergunta.')
      ]),
      m('Instituições e regimes', 'Compara arranjos de poder.', [
        l('Presidencialismo, parlamentarismo e semipresidencialismo', 40, 'Cada sistema distribui de modo diverso a relação entre chefe de Estado, chefe de governo e legislativo, afetando governabilidade.'),
        l('Sistemas eleitorais: majoritário e proporcional', 40, 'A regra de conversão de votos em assentos influencia número de partidos, representatividade e formação de coalizões.'),
        l('Federalismo e divisão de competências', 35, 'A distribuição de recursos e atribuições entre níveis de governo cria coordenação, autonomia e potenciais conflitos.'),
        l('Autoritarismo, totalitarismo e democracia', 40, 'Regimes diferem por pluralismo, participação, limites ao poder e proteção de direitos individuais.')
      ]),
      m('Atores e comportamento', 'Examina quem disputa e como.', [
        l('Partidos políticos e sistemas partidários', 35, 'Partidos agregam interesses, selecionam candidatos e organizam o debate, com graus variáveis de disciplina e programa.'),
        l('Comportamento eleitoral e opinião pública', 40, 'Identidade, interesses econômicos, informação, vieses e contexto comunicativo influenciam votos e aprovação.'),
        l('Grupos de interesse, lobby e captura', 35, 'Organizações influenciam decisões por informação, mobilização e recursos, exigindo transparência e equidade de acesso.'),
        l('Mídia, agenda e desinformação', 35, 'O enquadramento de temas e a circulação de informações falsas afetam a formação da agenda e a qualidade do debate.')
      ]),
      m('Políticas públicas e democracia', 'Avalia resultados e qualidade.', [
        l('Ciclo de política pública', 35, 'Agenda, formulação, implementação, avaliação e realimentação formam um processo iterativo atravessado por conflitos.'),
        l('Eficiência, equidade e efetividade', 35, 'Avaliar uma política exige distinguir execução, impacto e distribuição de benefícios entre grupos.'),
        l('Controle horizontal, social e accountability', 35, 'Tribunais, legislativo, órgãos de controle, imprensa e cidadãos exercem funções de fiscalização e responsabilização.'),
        l('Crise democrática e reformas institucionais', 35, 'Desconfiança, polarização e concentração de poder desafiam democracias e exigem diagnóstico empírico e propostas viáveis.')
      ])
    ],
    [
      q('Um sistema eleitoral proporcional busca principalmente:', ['Eliminar partidos', 'Converter assentos de forma aproximadamente proporcional aos votos recebidos', 'Garantir maioria absoluta automática', 'Reduzir o número de eleitores'], 1, 'A proporcionalidade amplia a representação de minorias partidárias.'),
      q('No presidencialismo, o chefe do Executivo:', ['Depende exclusivamente da confiança do Legislativo para permanecer', 'É eleito em regra separadamente e exerce mandato fixo', 'É escolhido pelo Judiciário', 'Acumula a presidência do Legislativo'], 1, 'A separação de origem e mandato fixo caracteriza o modelo presidencialista.'),
      q('A legitimidade de uma autoridade decorre de:', ['Apenas da força', 'Reconhecimento normativo do direito de governar', 'Do tamanho do orçamento', 'Da idade do ocupante'], 1, 'Legitimidade é o reconhecimento da validade do poder.'),
      q('O conceito de accountability refere-se a:', ['Acumulação de poder sem controle', 'Obrigação de prestar contas e sofrer responsabilização por decisões', 'Apenas campanha eleitoral', 'Censura prévia'], 1, 'Envolve transparência, fiscalização e consequências para o exercício do poder.')
    ]),

  c('geografia', 'Geografia', 'Básico', 55,
    'Espaço geográfico, cartografia, clima, relevo, hidrografia, população e questões ambientais.',
    'O curso apresenta a geografia como ciência do espaço e da relação sociedade–natureza, integrando fundamentos físicos, cartografia e análise dos processos de ocupação e transformação territorial.',
    'Ler o espaço é indispensável para compreender clima, recursos, desigualdade regional, urbanização e desafios ambientais.',
    ['Interpretar mapas, escalas e coordenadas', 'Explicar processos de relevo, clima e hidrografia', 'Analisar distribuição populacional e urbanização', 'Relacionar atividades humanas e impactos ambientais'],
    'Estudantes de ciências humanas e exatas, professores e profissionais de planejamento e meio ambiente.',
    ['Leitura cartográfica', 'Raciocínio espacial', 'Integração física-humana', 'Consciência ambiental'],
    'Nenhum pré-requisito.',
    'Atlas comentado de região fictícia ou real: mapa com escala, legenda, camadas de relevo, clima, ocupação e diagnóstico de riscos ambientais.',
    BIB_HUM,
    [
      m('Espaço e representação', 'Introduz a linguagem cartográfica.', [
        l('Objeto da geografia e escalas de análise', 20, 'A geografia estuda a organização do espaço em escalas locais, regionais e globais, articulando processos naturais e sociais.'),
        l('Coordenadas, orientação e escala', 30, 'Latitude, longitude e escala permitem localizar e medir distâncias, sendo a escala a relação entre mapa e território.'),
        l('Tipos de mapas, projeções e legendas', 30, 'Cada projeção distorce alguma propriedade da superfície esférica, e o tipo de mapa deve corresponder ao fenômeno representado.'),
        l('Sistemas de informação geográfica (SIG)', 30, 'Camadas georreferenciadas sobrepostas permitem cruzar dados de uso do solo, relevo, infraestrutura e população.')
      ]),
      m('Ambiente físico', 'Explica os sistemas naturais.', [
        l('Tectônica, relevo e modelação', 35, 'Forças internas erguem e deformam a crosta, enquanto erosão, transporte e sedimentação esculpem a superfície.'),
        l('Atmosfera, circulação e climas', 35, 'Radiação solar, rotação, pressão, massas de ar e relevo determinam padrões climáticos e sua variabilidade.'),
        l('Hidrografia, bacias e ciclo da água', 30, 'A água circula entre evaporação, precipitação, escoamento e infiltração, organizando bacias e disponibilidade regional.'),
        l('Biomas, solos e biodiversidade', 30, 'Clima, solo e vegetação relacionam-se em biomas cuja distribuição reflete história evolutiva e ação humana.')
      ]),
      m('Sociedade e espaço', 'Analisa a ocupação e o uso do território.', [
        l('População, demografia e transição', 35, 'Natalidade, mortalidade e migração definem crescimento e estrutura etária, com diferencias regionais significativas.'),
        l('Urbanização, metrópoles e segregação', 35, 'A concentração urbana produz economias de aglomeração e também desigualdade de acesso a infraestrutura e serviços.'),
        l('Agricultura, indústria e logística', 35, 'A localização das atividades depende de recursos, mercados, transporte, energia e incentivos, remodelando o território.'),
        l('Globalização e redes territoriais', 30, 'Fluxos de capital, mercadorias e informação hierarquizam cidades e regiões sem apagar particularidades locais.')
      ]),
      m('Ambiente e gestão territorial', 'Discute impactos e planejamento.', [
        l('Desmatamento, erosão e perda de solo', 30, 'A remoção da cobertura vegetal altera ciclo hidrológico, infiltração e fertilidade, ampliando riscos de erosão.'),
        l('Mudanças climáticas e vulnerabilidade', 35, 'A intensificação do efeito estufa altera temperatura e regimes de chuva, afetando de modo desigual regiões e populações.'),
        l('Unidades de conservação e ordenamento', 30, 'Áreas protegidas, zoneamento e planos diretores equilibram uso econômico, conservação e direitos de comunidades.'),
        l('Riscos geológicos e adaptacão urbana', 30, 'Mapeamento de encostas, cheias e falhas orienta prevenção, ocupação segura e políticas de redução de desastres.')
      ])
    ],
    [
      q('Em um mapa na escala 1:100.000, 1 cm no papel corresponde a:', ['100 metros', '1 quilômetro', '10 quilômetros', '100 quilômetros'], 1, '100.000 cm equivalem a 1.000 m = 1 km.'),
      q('A erosão e o transporte de sedimentos são processos típicos de:', ['Tectônica interna', 'Modelação externa do relevo', 'Formação de magma', 'Rotação terrestre'], 1, 'Agentes externos como água, vento e gelo desgastam e redistribuem material.'),
      q('A transição demográfica descreve a mudança de:', ['Temperatura ao longo do dia', 'Taxas de natalidade e mortalidade em estágios do desenvolvimento', 'Direção dos rios', 'Composição do solo'], 1, 'Relaciona queda da mortalidade e posterior redução da natalidade à urbanização e educação.'),
      q('Um SIG (Sistema de Informação Geográfica) permite:', ['Apenas desenhar mapas à mão', 'Armazenar, cruzar e analisar camadas georreferenciadas', 'Prever terremotos com certeza', 'Substituir a escala'], 1, 'A sobreposição de camadas é a funcionalidade analítica central de um SIG.')
    ]),

  c('antropologia', 'Antropologia', 'Básico', 50,
    'Cultura, diversidade humana, parentesco, ritual, mito, etnografia e perspectivas indígenas e africanas.',
    'O curso introduz a antropologia como estudo da diversidade humana e das formas de organização da vida social e simbólica, com atenção ao método etnográfico e à crítica do etnocentrismo.',
    'A antropologia desloca o olhar do "estranho" para o próprio, revelando que toda sociedade possui regras, símbolos e instituições construídas.',
    ['Explicar o conceito antropológico de cultura', 'Aplicar princípios do método etnográfico', 'Analisar parentesco, ritual e mito', 'Praticar relativismo metodológico e crítica ao etnocentrismo'],
    'Estudantes de ciências humanas, educadores, profissionais de saúde, ONGs e comunicação.',
    ['Olhar etnográfico', 'Relativismo e alteridade', 'Leitura de símbolos', 'Ética da pesquisa'],
    'Nenhum pré-requisito.',
    'Relatório etnográfico breve de observação de uma prática cotidiana, com notas de campo, descrição densa e reflexão sobre a posição do observador.',
    BIB_HUM,
    [
      m('Cultura e método', 'Estabelece o objeto e a postura de pesquisa.', [
        l('Cultura, natureza e diversidade humana', 25, 'A antropologia recusa oposições rígidas entre natureza e cultura, examinando como significados e práticas são aprendidos e transformados.'),
        l('Etnocentrismo e relativismo metodológico', 30, 'Compreender outra sociedade exige suspender critérios da própria como medida universal, sem abrir mão da avaliação ética.'),
        l('Método etnográfico e trabalho de campo', 35, 'Observação participante, entrevistas e notas de campo buscam descrição densa e atenção ao contexto e à posição do pesquisador.'),
        l('Ética, consentimento e reciprocidade', 25, 'Pesquisa com comunidades exige respeito, transparência e benefício, evitando apropriação de saberes e imagens.')
      ]),
      m('Organização social', 'Analisa vínculos e instituições.', [
        l('Parentesco, casamento e residência', 35, 'Sistemas de parentesco organizam alianças, herança, obrigações e identidade para muito além da família nuclear.'),
        l('Economia moral, troca e reciprocidade', 35, 'Formas de troca e distribuição expressam relações sociais, prestígio e obrigações, não apenas utilidade econômica.'),
        l('Poder, chefia e liderança', 30, 'Autoridade pode assentar-se em idade, conhecimento, genealogia, carisma ou instituições, variando entre contextos.'),
        l('Comunidade, território e pertencimento', 30, 'Vínculos com o território articulam história, subsistência, espiritualidade e direitos coletivos.')
      ]),
      m('Simbolos e significados', 'Investiga a dimensão simbólica.', [
        l('Rito, símbolo e liminaridade', 35, 'Rituais marcam transições e reafirmam ou contestam ordens sociais por meio de gestos, objetos e narrativas.'),
        l('Mito e cosmologia', 35, 'Mitos oferecem modelos de explicação e ação sobre o mundo, não sendo equivalentes a "crenças falsas".'),
        l('Linguagem, categoria e classificação', 30, 'A forma como uma língua nomeia e classifica o mundo molda a percepção e a transmissão de conhecimento.'),
        l('Corpo, identidade e performatividade', 30, 'Práticas corporais, vestuário e gestos comunicam pertencimento, gênero, idade e status em cada contexto.')
      ]),
      m('Antropologia contemporânea', 'Conecta clássicos e questões atuais.', [
        l('Perspectivas clássicas e críticas', 35, 'Evolucionismo, funcionalismo, estruturalismo e antropologia interpretativa são lidos hoje também pela crítica colonial e decolonial.'),
        l('Povos indígenas e conhecimentos tradicionais', 35, 'Cosmologias e práticas de manejo ambiental possuem lógica própria e exigem reconhecimento de direitos e autoria.'),
        l('Diásporas, migração e hibridez', 30, 'Deslocamentos produzem novas formas de pertencimento sem apagar memórias e vínculos translocais.'),
        l('Aplicações: saúde, educação e políticas', 30, 'A escuta etnográfica melhora mediação cultural e formulação de políticas respectivas à diversidade.')
      ])
    ],
    [
      q('O etnocentrismo consiste em:', ['Estudar outras culturas com método', 'Avaliar outras culturas tomando a própria como parâmetro superior', 'Recusar qualquer comparação', 'Apoiar diversidade linguisticamente'], 1, 'É a tendência de hierarquizar culturas a partir dos próprios valores.'),
      q('O relativismo metodológico na antropologia significa:', ['Que toda prática é moralmente aceitável', 'Suspender o próprio referencial para compreender o sentido local das práticas', 'Negar a existência de direitos universais', 'Apenas coletar dados numéricos'], 1, 'É uma regra de inteligibilidade da pesquisa, não uma renúncia à ética.'),
      q('A descrição densa, conceito associado a Geertz, busca:', ['Medir a altura de populações', 'Interpretar camadas de significado nas ações observadas', 'Listar apenas objetos', 'Eliminar o contexto'], 1, 'Interpretar o que uma ação significa para os próprios atores.'),
      q('O que caracteriza o trabalho de campo etnográfico?', ['Apenas leitura de estatísticas', 'Imersão prolongada com observação participante e registro de notas de campo', 'Experimento em laboratório', 'Questionário fechado exclusivo'], 1, 'A presença no contexto e a reflexividade são marcas do método.')
    ]),

  c('matematica-aplicada', 'Matemática Aplicada', 'Intermediário', 130,
    'Modelagem, álgebra linear, otimização, equações diferenciais, probabilidade e métodos numéricos.',
    'O curso apresenta ferramentas matemáticas usadas para modelar fenômenos reais em engenharia, economia, biologia e computação, equilibrando formulação teórica e interpretação de resultados.',
    'A matemática aplicada começa na escolha de variáveis e hipóteses; um modelo útil é aquele cujas simplificações são explícitas e cujas previsões podem ser testadas.',
    ['Formular modelos matemáticos a partir de problemas concretos', 'Aplicar álgebra linear e decomposições', 'Resolver problemas de otimização com restrições', 'Analisar equações dinâmicas e incerteza'],
    'Estudantes de engenharia, computação, economia, física e ciências de dados.',
    ['Modelagem e abstração', 'Cálculo e álgebra aplicados', 'Interpretação de soluções', 'Validação de premissas'],
    ['Cálculo diferencial e integral e álgebra linear básica.'],
    'Relatório de modelagem: escolher sistema real, definir variáveis e hipóteses, resolver modelo, analisar sensibilidade e declarar limites de validade.',
    BIB_HUM,
    [
      m('Modelagem e álgebra linear', 'Representa sistemas multivariados.', [
        l('Ciclo da modelagem e análise dimensional', 30, 'Definir variáveis, unidades, hipóteses e domínio de validade precede qualquer resolução e impede resultados fisicamente absurdos.'),
        l('Matrizes, sistemas lineares e postos', 40, 'Sistemas lineares modelam equilíbrios e fluxos; posto e determinante indicam existência e unicidade de soluções.'),
        l('Autovalores, diagonalização e decomposições', 45, 'Estruturas espectrais revelam modos de crescimento, estabilidade e direções principais em dados e dinâmicas.'),
        l('Espaços vetoriais e projeções', 40, 'Projeções ortogonais fundamentam mínimos quadrados, compressão e aproximação de funções.')
      ]),
      m('Otimização', 'Encontra melhores decisões sob restrições.', [
        l('Funções objetivo, restrições e convexidade', 40, 'Problemas convexos garantem que ótimo local é global, propriedade decisiva para confiabilidade computacional.'),
        l('Derivadas parciais e condições de otimalidade', 40, 'Gradiente nulo e matriz Hessiana caracterizam pontos críticos, com condições de KKT para restrições.'),
        l('Programação linear e geometria de vértices', 40, 'Em problemas lineares, o ótimo ocorre em vértice do politopo factível, explorado pelo método simplex.'),
        l('Aproximação por mínimos quadrados', 40, 'Minimizar soma de erros ao quadrado ajusta modelos a dados observacionais com solução algebraicamente tratável.')
      ]),
      m('Dinâmica e incerteza', 'Trata evolução temporal e aleatoriedade.', [
        l('Equações diferenciais ordinárias e equilíbrio', 45, 'Modelos dinâmicos descrevem taxas de variação, e a análise de pontos de equilíbrio e estabilidade antecipa comportamento de longo prazo.'),
        l('Sistemas acoplados e retroalimentação', 40, 'Interações entre variáveis podem gerar oscilações, crescimento exponencial ou amortecimento, dependendo dos parâmetros.'),
        l('Probabilidade e variáveis aleatórias', 40, 'Distribuições, esperança e variância quantificam incerteza e sustentam decisões sob risco.'),
        l('Teorema limite e simulação de Monte Carlo', 40, 'Quando solução analítica é intratável, amostragem aleatória controlada estima distribuições de resultados.')
      ]),
      m('Métodos numéricos e comunicação', 'Torna modelos computáveis.', [
        l('Erro, condicionamento e estabilidade numérica', 40, 'Problemas mal condicionados amplificam pequenos erros de entrada, exigindo algoritmos estáveis e interpretação cautelosa.'),
        l('Métodos iterativos e convergência', 40, 'Newton, gradiente e Jacobi aproximam soluções com critérios de parada e ordem de convergência.'),
        l('Interpolação e integração numérica', 35, 'Aproximar funções e integrais permite tratar dados discretos e equações sem solução fechada.'),
        l('Apresentação e validação de modelo', 30, 'Comparar previsões com dados independentes e comunicar limitações é tão importante quanto resolver as equações.')
      ])
    ],
    [
      q('Em programação linear, o ótimo de uma função linear sobre região politópica limitada ocorre:', ['Sempre no centro', 'Em pelo menos um vértice da região factível', 'Fora da região', 'Em todos os pontos'], 1, 'A linearidade da objetivo e das restrições garante ótimo em vértice.'),
      q('Uma matriz mal condicionada implica que:', ['Seus elementos são todos nulos', 'Pequenas perturbações na entrada podem causar grandes mudanças na solução', 'Não possui determinante', 'Sempre é simétrica'], 1, 'O número de condição mede amplificação de erro.'),
      q('A análise de estabilidade de um ponto de equilíbrio em EDO examina:', ['A cor do gráfico', 'O comportamento de trajetórias próximas ao longo do tempo', 'Apenas o valor inicial', 'O número de parâmetros'], 1, 'A estabilidade depende da resposta a pequenas perturbações.'),
      q('A análise dimensional de uma equação serve para:', ['Aumentar a precisão numérica', 'Detectar inconsistências entre unidades antes de calculá-la', 'Eliminar variáveis', 'Substituir a validação experimental'], 1, 'Grandezas de dimensões incompatíveis não podem ser somadas ou igualadas.')
    ]),

  c('fisica-geral', 'Física Geral', 'Intermediário', 140,
    'Mecânica, conservação, termodinâmica, ondulatória, eletricidade, magnetismo e introdução à física moderna.',
    'O curso desenvolve a compreensão dos princípios fundamentais da física por meio de leis quantitativas, problemas de modelagem e análise de unidades e ordens de grandeza.',
    'Física é ciência experimental que constrói modelos idealizados: saber quando uma lei se aplica é tão essencial quanto aplicá-la corretamente.',
    ['Aplicar leis de Newton e princípios de conservação', 'Analisar processos térmicos e ciclos', 'Descrever ondas, interferência e óptica', 'Resolver circuitos eanálise de campos'],
    'Estudantes de engenharia, ciências exatas, tecnologia e professores de física.',
    ['Modelagem física', 'Conservação e simetria', 'Análise dimensional', 'Resolução de problemas'],
    ['Álgebra, trigonometria e noções de cálculo.'],
    'Relatório de modelagem física: escolher sistema, desenhar diagrama de forças ou esquema, estabelecer equações, verificar unidades e comparar ordem de grandeza.',
    BIB_HUM,
    [
      m('Mecânica e conservação', 'Fundamenta o movimento e suas leis.', [
        l('Cinemática: posição, velocidade e aceleração', 35, 'A descrição do movimento distingue grandezas vectoriais de escalares e relaciona a variação temporal com derivadas.'),
        l('Leis de Newton e diagramas de forças', 45, 'A segunda lei relaciona força resultante e aceleração, exigindo identificar todas as interações e o referencial inercial.'),
        l('Trabalho, energia e potência', 40, 'A conservação de energia mecânica simplifica problemas com forças conservativas e revela dissipação quando não se conserva.'),
        l('Momentum, impulse e colisões', 40, 'A conservação do momento linear vale quando a força externa resultante é nula, aplicando-se a colisões elásticas e inelásticas.'),
        l('Rotação, torque e momento de inércia', 45, 'A dinâmica rotacional espelha a linear, com torque, momento de inércia e conservação de momento angular.')
      ]),
      m('Termodinâmica e fluidos', 'Analisa calor, trabalho e matéria.', [
        l('Temperatura, calor e primeiro princípio', 40, 'Energia interna varia por calor e trabalho, exigindo convenção de sinais e distinção entre estado e processo.'),
        l('Segundo princípio, entropia e máquinas térmicas', 45, 'A entropia limita a conversão de calor em trabalho e define rendimento máximo teórico dos ciclos térmicos.'),
        l('Gases ideais e cinética molecular', 40, 'A equação de estado relaciona pressão, volume e temperatura, com validade restrita a baixas densidades e alta temperatura.'),
        l('Hidrostática e dinâmica de fluidos', 40, 'Pressão em profundidade, empuxo e conservação de vazão explicam fenômenos de fluidos em repouso e em movimento.')
      ]),
      m('Ondas, óptica e campos', 'Estuda perturbações e interações à distância.', [
        l('Oscilações e ondas mecânicas', 40, 'Amostra, frequência, comprimento de onda e velocidade relacionam-se, e a superposição gera interferência e ondas estacionárias.'),
        l('Acústica e efeito Doppler', 35, 'A percepção de frequência altera-se com movimento relativo de fonte e observador, com aplicações em diagnóstico e medição.'),
        l('Eletrostática, campo e potencial', 45, 'Carga gera campo e potencial elétrico, e a lei de Gauss simplifica cálculos em configurações simétricas.'),
        l('Circuitos de corrente contínua', 40, 'Leis de Ohm e Kirchhoff determinations correntes e tensões em redes resistivas, com potência dissipada em cada elemento.'),
        l('Magnetismo e indução eletromagnética', 45, 'Correntes geram campos magnéticos e variação de fluxo induz força eletromotriz, base de geradores e transformadores.')
      ]),
      m('Física moderna', 'Introduza escalas extremas.', [
        l('Relatividade especial e invariância da luz', 40, 'A velocidade da luz invariante implica dilatação do tempo e contração do comprimento em referenciais em movimento relativo.'),
        l('Efeito fotoelétrico e dualidade onda-partícula', 40, 'A quantização da luz explica a emissão de elétrons e abre o caminho para a mecânica quântica.'),
        l('Modelos atômicos e espectros', 40, 'Níveis discretos de energia explicam linhas espectrais e a interação de átomos com radiação.'),
        l('Física nuclear e radioatividade', 35, 'Decaimento exponencial, fissão e fusão envolvem energias de escala nuclear, com aplicações e responsabilidades.')
      ])
    ],
    [
      q('A conservação do momento linear em um sistema decorre diretamente de:', ['Força externa resultante nula', 'Temperatura constante', 'Ausência de atrito interno apenas', 'Volume constante'], 0, 'A variação do momento total iguala o impulso das forças externas.'),
      q('O segundo princípio da termodinâmica estabelece que:', ['A energia se conserva sempre', 'A entropia de um sistema isolado não diminui', 'Calor não pode fluir', 'Máquinas têm rendimento infinito'], 1, 'Processos espontâneos em sistemas isolados aumentam ou mantêm a entropia.'),
      q('A lei de Faraday descreve:', ['A força entre cargas em repouso', 'A indução de força eletromotriz por variação de fluxo magnético', 'A conservação de carga', 'A resistência de um condutor'], 1, 'Variação temporal de fluxo magnético gera campo elétrico não conservativo.'),
      q('O efeito fotoelétrico evidencia principalmente:', ['A natureza exclusivamente ondulatória da luz', 'A quantização da energia luminosa em fótons', 'A ausência de carga do elétron', 'A conservação de momento angular'], 1, 'A energia do fóton depende da frequência e explica a existência de frequência de limiar.')
    ]),

  c('quimica-geral', 'Química Geral', 'Intermediário', 130,
    'Estrutura atômica, ligações, estequiometria, termodinâmica, cinética, equilíbrio, ácidos e bases.',
    'O curso estabelece a relação entre estrutura molecular e reatividade, desenvolvendo cálculos estequiométricos e interpretação de equilíbrios e velocidades de reação.',
    'A química é a ciência das transformações da matéria: prever o que ocorre exige balanço de massa, conservação de carga e compreensão dos mecanismos.',
    ['Aplicar estequiometria e cálculos de concentração', 'Explicar ligações e geometria molecular', 'Analisar termodinâmica e espontaneidade de reações', 'Resolver equilíbrios ácido-base e cinética'],
    'Estudantes de engenharia, biomedicina, farmácia, ciências de materiais e tecnologia.',
    ['Raciocínio molecular', 'Cálculo estequiométrico', 'Interpretação de equilíbrios', 'Segurança laboratorial'],
    ['Matemática básica e noções de física.'],
    'Relatório de análise química: balancear reação, calcular rendimento, discutir parâmetros de equilíbrio e propor condições de controle de processo.',
    BIB_HUM,
    [
      m('Matéria e estrutura', 'Conecta átomos e propriedades.', [
        l('Modelos atômicos, orbitais e tabela periódica', 35, 'A distribuição eletrônica em orbitais explica periodicidade de raio, energia de ionização e eletronegatividade.'),
        l('Ligação iônica, covalente e metálica', 40, 'A diferença de eletronegatividade e a natureza dos elétrons compartilhados determinam tipo de ligação e propriedades macroscópicas.'),
        l('Geometria molecular, polaridade e forças intermoleculares', 40, 'A repulsão entre pares eletrônicos define a geometria, que junto à polaridade governa ponto de fusão, ebulição e solubilidade.'),
        l('Estados físicos e propriedades coligativas', 35, 'Pressão de vapor, ebulição, osmose e congelamento dependem da quantidade de partículas dissolvidas.')
      ]),
      m('Reações e balanço', 'Quantifica transformações.', [
        l('Balanceamento e estequiometria', 35, 'Coeficientes expressam proporções molares que permitem prever massas, volumes e rendimento de reagentes e produtos.'),
        l('Reagente limitante, rendimento e pureza', 35, 'O reagente limitante fixa a quantidade máxima de produto, e o rendimento real difere do teórico por perdas e reações paralelas.'),
        l('Soluções, diluição e concentração', 35, 'Molaridade, molalidade e fração molar são formas distintas de expressar composição, adequadas a diferentes condições.'),
        l('Reações redox e balanceamento por elétrons', 40, 'Transferência de elétrons sustenta corrosão, baterias e eletrólise, exigindo conservação simultânea de massa e carga.')
      ]),
      m('Energia e velocidade', 'Explica o porquê e o quão rápido.', [
        l('Termoquímica e entalpia', 40, 'Reações exotérmicas liberam calor e endotérmicas absorvem, com variação de entalpia calculada por leis de Hess.'),
        l('Entropia, energia livre e espontaneidade', 40, 'ΔG = ΔH − TΔS combina enthalpia e entropia para indicar equilíbrio e espontaneidade à temperatura dada.'),
        l('Cinética química e energia de ativação', 40, 'A equação de Arrhenius relaciona temperatura e constante de velocidade, e catalisadores reduzem a barreira sem alterar o equilíbrio.'),
        l('Mecanismos e etapas determinantes', 35, 'A etapa lenta controla a velocidade global, e intermediários não aparecem no balanço líquido.')
      ]),
      m('Equilíbrio e aplicações', 'Trata sistemas reativos em uso.', [
        l('Equilíbrio químico e princípio de Le Chatelier', 40, 'Concentração, pressão e temperatura deslocam o equilíbrio na direção que compensa a perturbação imposta.'),
        l('Ácidos, bases e pH', 40, 'Modelos de Brønsted–Lowry e constantes de dissociação quantificam acidez, e tampões resistem a pequenas adições de ácido ou base.'),
        l('Solubilidade e produto iônico (Kps)', 35, 'A precipitação ocorre quando o produto iônico ultrapassa Kps, permitindo separações e controle de quality de água.'),
        l('Química orgânica e polímeros: panorama', 35, 'Grupos funcionais e cadeias carbônicas determinam reatividade e propriedades de materiais, fármacos e combustíveis.')
      ])
    ],
    [
      q('O reagente limitante de uma reação é aquele que:', ['Tem maior massa', 'Se esgota primeiro e limita a quantidade máxima de produto', 'Possui maior massa molar', 'Não participa da reação'], 1, 'Define o rendimento teórico máximo.'),
      q('Um catalisador altera uma reação ao:', ['Deslocar o equilíbrio para os produtos', 'Reduzir a energia de ativação e aumentar a velocidade', 'Aumentar a entalpia da reação', 'Ser sempre consumido'], 1, 'Acelera o caminho reacional sem mudar ΔG nem a posição de equilíbrio.'),
      q('Pelo princípio de Le Chatelier, aumentar a pressão em um equilíbrio gasoso favorece:', ['O lado com maior número de mols de gás', 'O lado com menor número de mols de gás', 'Nenhum lado sempre', 'Apenas os reagentes'], 1, 'O sistema desloca-se para reduzir o número de partículas gasosas.'),
      q('Uma solução tampão é caracterizada por:', ['pH sempre igual a 7', 'Resistir a variações de pH mediante pequenas adições de ácido ou base', 'Não conter água', 'Conduzir eletricidade perfeitamente'], 1, 'Combina ácido fraco e sua base conjugada (ou o inverso).')
    ]),

  c('calculo-diferencial-e-integral', 'Cálculo Diferencial e Integral', 'Intermediário', 150,
    'Limites, continuidade, derivadas, aplicações, integração, teorema fundamental e equações diferenciais introdutórias.',
    'O curso constrói os conceitos de variação instantânea e acumulação a partir de limites, estabelecendo técnicas de diferenciação e integração e sua interpretação geométrica, física e econômica.',
    'Cálculo é a linguagem da mudança contínua: dominá-lo permite modelar taxas, otimizar grandezas e acumular quantidades de modo rigoroso.',
    ['Avaliar limites e analisar continuidade', 'Calcular derivadas e aplicar a otimização e taxas', 'Integrar funções e interpretar área e acumulação', 'Aplicar teorema fundamental e EDOs simples'],
    'Estudantes de engenharia, ciências exatas, economia e computação.',
    ['Raciocínio de limite', 'Interpretação geométrica e física', 'Técnica algébrica', 'Modelagem de variação'],
    ['Álgebra e funções elementares; trigonometria recomendada.'],
    'Projeto de modelagem contínua: formular função de custo ou movimento, derivar para otimizar, integrar para acumular e validar resultado numericamente.',
    BIB_HUM,
    [
      m('Limites e continuidade', 'Fundamenta a análise.', [
        l('Conceito de limite e limite lateral', 30, 'O limite descreve o comportamento da função ao aproximar-se de um ponto, independentemente do valor definido nele.'),
        l('Continuidade e descontinuidades', 30, 'Uma função é contínua quando limite, valor definido e aproximação coincidem, propriedade necessária para o teorema do valor intermediário.'),
        l('Assíntotas e comportamento no infinito', 30, 'O estudo de limites no infinito caracteriza crescimento, decaimento e retas assíntotas.'),
        l('Teorema do valor intermediário', 25, 'Funções contínuas assumem todos os valores entre dois valores atingidos, base de métodos de busca de raízes.')
      ]),
      m('Diferenciação', 'Quantifica variação instantânea.', [
        l('Taxa média, taxa instantânea e derivada', 35, 'A derivada é o limite da razão incremental quando o intervalo tende a zero, interpretada como inclinação da reta tangente.'),
        l('Regras de derivação e derivadas elementares', 40, 'Soma, produto, quociente e regra da cadeia permitem derivar funções compostas sistematicamente.'),
        l('Derivação implícita e logarítmica', 35, 'Técnicas úteis para relações não explicitadas e para tratar expoentes variáveis.'),
        l('Aplicações: otimização, taxas relacionadas e concavidade', 45, 'Derivada nula identifica pontos críticos, a segunda derivada informa concavidade, e a modelagem converte problemas em maximização ou minimização.')
      ]),
      m('Integração', 'Acumula quantidades contínuas.', [
        l('Soma de Riemann e integral definida', 35, 'A integral definida é o limite de somas de áreas de retângulos sob o gráfico, generalizando acumulação de grandezas.'),
        l('Teorema fundamental do cálculo e primitivas', 40, 'Conecta derivação e integração, permitindo calcular integrais definidas por antiderivadas.'),
        l('Técnicas: substituição, partes e frações parciais', 45, 'Cada técnica aproveita uma estrutura algébrica específica do integrando.'),
        l('Aplicações: área, volume, trabalho e valor médio', 40, 'A escolha do elemento de integração e dos limites traduz a geometria ou o processo físico em cálculo correto.')
      ]),
      m('Extensões e modelagem', 'Leva o cálculo a sistemas dinâmicos.', [
        l('Integrais impróprias e convergência', 30, 'Intervalos infinitos ou singularidades exigem análise de limite para decidir se a integral existe.'),
        l('Equações diferenciais separáveis', 40, 'Relacionar uma função à sua derivada modela crescimento, decaimento e resfriamento, resolvidos por separação de variáveis.'),
        l('Aproximação numérica: retângulos, trapézios e Simpson', 35, 'Quando não há primitiva elementar, métodos numéricos estimam a integral com erro controlável.'),
        l('Síntese de modelagem contínua', 35, 'Definir variáveis, escrever equação de taxa, resolver e interpretar unidades fecha o ciclo de aplicação.')
      ])
    ],
    [
      q('A derivada de uma função em um ponto representa:', ['A área sob a curva', 'A inclinação da reta tangente e a taxa instantânea de variação', 'O valor máximo global', 'A média dos valores'], 1, 'Definição geométrica e física da derivada.'),
      q('O teorema fundamental do cálculo estabelece que:', ['Toda função é derivável', 'A integral definida pode ser calculada por uma primitiva nos extremos', 'Derivada e integral são independentes', 'Limites não existem'], 1, '∫ₐᵇ f(x)dx = F(b) − F(a) quando F′ = f.'),
      q('Para uma função contínua, a existência de derivada nula em um ponto garante:', ['Máximo global obrigatório', 'Ponto crítico, cuja natureza exige análise adicional', 'Descontinuidade', 'Integral infinita'], 1, 'Pode ser máximo, mínimo ou ponto de inflexão horizontal.'),
      q('A integral definida de uma taxa de variação ao longo de um intervalo fornece:', ['A derivada da taxa', 'A variação total acumulada da grandeza', 'O valor da função no início', 'A assíntota'], 1, 'A acumulação da taxa recupera o total do período.')
    ]),

  c('estatistica', 'Estatística', 'Intermediário', 120,
    'Estatística descritiva, probabilidade, distribuições, inferência, testes de hipótese e regressão.',
    'O curso apresenta os métodos para organizar dados, quantificar incerteza e tirar conclusões sobre populações a partir de amostras, com atenção a pressupostos e à interpretação correta de resultados.',
    'Estatística é a disciplina da incerteza medida: números só sustentam conclusões quando o desenho amostral, o modelo e as limitações são declarados.',
    ['Calcular e interpretar medidas de tendência e dispersão', 'Aplicar regras de probabilidade e distribuições', 'Construir intervalos de confiança e testar hipóteses', 'Ajustar e interpretar modelos de regressão'],
    'Estudantes de ciências exatas, humanas, saúde, negócios e pesquisadores iniciantes.',
    ['Pensamento inferencial', 'Cálculo e interpretação', 'Verificação de pressupostos', 'Comunicação de incerteza'],
    ['Matemática básica e noções de conjuntos.'],
    'Análise estatística completa de conjunto de dados: descrição, gráficos, intervalo de confiança, teste de hipótese, regressão e relatório de limitações.',
    BIB_HUM,
    [
      m('Descrição e organização', 'Resume dados sem perder informação relevante.', [
        l('Tipos de variáveis, população e amostra', 25, 'Variáveis qualitativas e quantitativas, discretas e contínuas exigem representações e medidas adequadas.'),
        l('Tabelas de frequência e gráficos', 30, 'Histogramas, boxplots e gráficos de barras revelam forma, dispersão e outliers que a média esconde.'),
        l('Tendência central: média, mediana e moda', 30, 'A escolha entre média e mediana depende da assimetria e da presença de valores extremos.'),
        l('Dispersão: amplitude, variância, desvio e IQR', 35, 'A variabilidade é tão informativa quanto o centro, e o desvio padrão tem unidade interpretável em relação à média.')
      ]),
      m('Probabilidade e distribuições', 'Modela aleatoriedade.', [
        l('Espaço amostral, eventos e axiomas', 30, 'Probabilidade quantifica incerteza sob regras consistentes, distinguindo eventos independentes de mutuamente exclusivos.'),
        l('Probabilidade condicional e independência', 35, 'P(A|B) atualiza a crença com nova informação e é base do teorema de Bayes, com aplicações em diagnóstico e classificação.'),
        l('Variáveis aleatórias, esperança e variância', 35, 'A distribuição descreve valores possíveis e suas probabilidades, permitindo calcular valor esperado e dispersão.'),
        l('Distribuições binomial, Poisson e normal', 40, 'Cada modelo descreve um tipo de fenômeno e possui pressupostos que devem ser verificados antes do uso.')
      ]),
      m('Inferência', 'Generaliza com cautela.', [
        l('Amostragem, erro amostral e distribuição amostral', 35, 'A qualidade da amostra determina a validade da inferência, e a distribuição da média amostral viabiliza aproximações.'),
        l('Estimação pontual e intervalos de confiança', 40, 'O intervalo expressa imprecisão amostral; nível de confiança descreve o procedimento de construção a longo prazo.'),
        l('Testes de hipótese: erro tipo I, tipo II e poder', 45, 'Hipóteses são formuladas antes da análise, e significância não equivale a tamanho de efeito nem a verdade da alternativa.'),
        l('Testes para médias, proporções e qui-quadrado', 40, 'A escolha do teste depende do tipo de variável, do número de grupos e do atendimento aos pressupostos.')
      ]),
      m('Relações e modelos', 'Analisa associações.', [
        l('Correlação, covariância e causalidade', 35, 'A correlação mede associação linear e é sensível a outliers, não estabelecendo direção causal.'),
        l('Regressão linear simples e múltipla', 45, 'Mínimos quadrados estima coeficientes, cuja interpretação exige controle de confundidores e análise de resíduos.'),
        l('Pressupostos, R² e diagnóstico de resíduos', 40, 'Linearidade, homocedasticidade e independência devem ser examinadas; alto R² não garante modelo válido.'),
        l('Comunicação estatística responsável', 30, 'Reportar amostra, método, efeito, incerteza e limitações evita conclusões infladas ou seletivas.')
      ])
    ],
    [
      q('Em uma distribuição fortemente assimétrica com outliers, qual medida de centro é mais robusta?', ['Média', 'Mediana', 'Amplitude', 'Moda sempre'], 1, 'A mediana não é deslocada por valores extremos.'),
      q('Um erro tipo I em teste de hipótese consiste em:', ['Não rejeitar uma hipótese nula falsa', 'Rejeitar uma hipótese nula verdadeira', 'Calcular mal a média', 'Aumentar a amostra'], 1, 'É o falso positivo, controlado pelo nível de significância α.'),
      q('O valor de p em um teste é:', ['A probabilidade de a hipótese nula ser verdadeira', 'A probabilidade de observar resultado tão ou mais extremo sob a hipótese nula', 'O tamanho do efeito', 'A potência do teste'], 1, 'Definição frequentista do p-value, condicionada à hipótese nula.'),
      q('Em regressão linear, um alto coeficiente de determinação R² implica que:', ['A causalidade está provada', 'Os pressupostos do modelo estão automaticamente satisfeitos', 'Grande parte da variação é explicada pelo modelo ajustado', 'Não há outliers'], 2, 'R² mede ajuste, não validade causal nem ausência de viés.')
    ]),

  c('eletricidade-eletronica', 'Eletricidade e Eletrônica', 'Intermediário', 140,
    'Circuitos CC/CA, componentes, semicondutores, diodos, transistores, amplificadores e instrumentação.',
    'O curso apresenta do básico ao intermediário a análise e o projeto de circuitos elétricos e eletrônicos, incluindo medição, segurança, retificação, amplificação e lógica digital.',
    'Eletrônica transforma sinais e energia com precisão; projetar exige compreender tanto a teoria de circuitos quanto o comportamento real dos componentes.',
    ['Analisar circuitos CC com leis de Ohm e Kirchhoff', 'Caracterizar.componentes passivos e semicondutores', 'Projetar retificadores e fontes estabilizadas', 'Analisar amplificadores e circuitos lógicos básicos'],
    'Estudantes de engenharia elétrica, eletrônica, mecatrônica, técnicos e hobistas com base técnica.',
    ['Análise de circuitos', 'Medição e instrumentação', 'Projeto e simulação', 'Segurança elétrica'],
    ['Física geral e álgebra; noções de cálculo recomendadas.'],
    'Projeto de fonte de alimentação regulada: dimensionamento de transformador, retificação, filtragem, regulação, cálculo de dissipação e plano de teste.',
    BIB_HUM,
    [
      m('Circuitos e medição', 'Domina as leis fundamentais.', [
        l('Tensão, corrente, potência e lei de Ohm', 30, 'A relação V = R·I e P = V·I quantifica funcionamento e dissipação, exigindo atenção a limites de corrente e potência dos componentes.'),
        l('Leis de Kirchhoff e análise de malhas e nós', 40, 'Conservação de carga e energia permite resolver redes complexas de modo sistemático.'),
        l('Associações de resistores e divisores', 30, 'Série e paralelo alteram resistência equivalente e distribuição de tensão e corrente, base de dividores e sensores.'),
        l('Instrumentos: multímetro, osciloscópio e segurança', 35, 'Medir tensão em paralelo, corrente em série e respeitar categorias de segurança evita danos e acidentes.')
      ]),
      m('Corrente alternada e passivos', 'Trata sinais variáveis no tempo.', [
        l('Senoides, RMS, frequência e fasores', 40, 'Em CA, valores eficazes e defasagem exigem representação fasorial para somar tensões e correntes.'),
        l('Capacitores, indutores e impedância', 45, 'A oposição de capacitores e indutores depende da frequência, permitindo filtragem, acoplamento e ressonância.'),
        l('Circuitos RLC e ressonância', 40, 'Em ressonância, reatância inductiva e capacitiva cancelam-se, com aplicações em sintonia e filtros.'),
        l('Transformadores e potência em CA', 35, 'A relação de espiras converte tensão e corrente, e fator de potência distingue potência ativa, reativa e aparente.')
      ]),
      m('Semicondutores e fontes', 'Constrói blocos eletrônicos.', [
        l('Junção PN e diodo', 35, 'A junção conduz preferencialmente em um sentido, viabilizando retificação, proteção e referência de tensão.'),
        l('Retificadores, filtros e regulação', 45, 'Ponte retificadora, capacitor de filtragem e regulador linear ou chaveado convertem CA em CC estável com ripple controlado.'),
        l('Transistor BJT e MOSFET como chave e amplificador', 45, 'O controle de corrente ou tensão de gate/base permite comutação eficiente e amplificação de sinais.'),
        l('Amplificadores operacionais: conceitos básicos', 40, 'Configurações inversora, não inversora e seguidora implementam ganho, soma, filtragem e comparação.')
      ]),
      m('Digital e aplicações', 'Conecta eletrônica a sistemas.', [
        l('Níveis lógicos, portas e álgebra booleana', 35, 'Combinacões AND, OR, NOT e NAND implementam funções lógicas simplificáveis por leis de Boolean e mapas de Karnaugh.'),
        l('Sensores, condicionamento e aquisição', 35, 'Termistores, LDR, sensores de corrente e pontes convertem grandezas físicas em sinais legíveis por ADCs.'),
        l('Modulação PWM e controle de potência', 35, 'Comutação rápida com largura de pulso variável controla motores, LEDs e fontes com alta eficiência.'),
        l('Montagem, prototipagem e depuração', 30, 'Breadboard, simulação, medição de sinais e revisão de alimentação reduzem erro e risco na construção.')
      ])
    ],
    [
      q('Em um divisor de tensão com dois resistores iguais em série sobre 10 V, a tensão sobre cada um é:', ['10 V', '5 V', '2,5 V', '20 V'], 1, 'A tensão divide-se proporcionalmente às resistências; valores iguais dividem ao meio.'),
      q('A impedância de um capacitor em um circuito CA:', ['É constante em todas as frequências', 'Diminui com o aumento da frequência', 'Aumenta com a frequência', 'É sempre infinita'], 1, 'Xc = 1/(2πfC), portanto cai quando a frequência cresce.'),
      q('Qual componente é empregado para retificar corrente alternada?', ['Resistor', 'Diodo', 'Capacitor', 'Transformador apenas'], 1, 'A junção PN permite passagem predominante em um sentido.'),
      q('A potência ativa em CA com fator de potência cos φ é dada por:', ['V × I', 'V × I × cos φ', 'V / I', 'I² / R'], 1, 'Apenas a componente em fase contribui para trabalho útil.')
    ]),

  c('ciencia-dos-materiais', 'Ciência dos Materiais', 'Avançado', 180,
    'Estrutura atômica e cristalina, defeitos, diagramas de fase, propriedades mecânicas, polimeros e cerâmicas.',
    'O curso relaciona estrutura em múltiplas escalas a propriedades e desempenho de metais, cerâmicas, polímeros e compósitos, incluindo processamento e seleção de materiais.',
    'A escolha de um material para uma aplicação é decisão de engenharia que equilibra propriedades, processabilidade, custo, durabilidade e impacto ambiental.',
    ['Descrever estruturas cristalinas e defeitos', 'Interpretar diagramas de fase e transformações', 'Analisar propriedades mecânicas, térmicas e elétricas', 'Selecionar materiais e processos para requisitos de projeto'],
    'Estudantes de engenharia de materiais, mecânica, produção, aeroespacial e designers de produto.',
    ['Relação estrutura–propriedade', 'Leitura de diagramas', 'Seleção fundamentada', 'Pensamento de processo'],
    ['Química geral, física geral e noções de cálculo.'],
    'Relatório de seleção de material: definir requisitos de projeto, comparar candidatos por propriedades e custo, analisar tratamento térmico e justificar escolha.',
    BIB_HUM,
    [
      m('Estrutura e defeitos', 'Explica a arquitetura interna dos sólidos.', [
        l('Redes cristalinas, células unitárias e índices de Miller', 40, 'A disposição periódica de átomos define densidade, planos de densidade e direções preferenciais de deformação.'),
        l('Estruturas amorfas e semicristalinas', 30, 'A ausência de ordem de longo alcance caracteriza vidros e polímeros amorfos, com propriedades distintas dos cristais.'),
        l('Defeitos pontuais, lineares e de superfície', 40, 'Vacâncias, átomos intersticiais e discordâncias controlam difusão, resistência mecânica e ductilidade.'),
        l('Difusão e sua dependência térmica', 35, 'O transporte atômico obedece a lei de Arrhenius e viabiliza tratamentos térmicos, ligas e sinterização.')
      ]),
      m('Fases e transformações', 'Interpreta diagramas de equilíbrio.', [
        l('Diagramas de fase binários e regra das fases', 45, 'Linhas de liquidus, solidus e solvus delimitam fases em função de composição e temperatura.'),
        l('Diagrama ferro–carbono e aços', 45, 'A transformação entre ferrita, austenita, cementita e perlita explica a efeito do teor de carbono nas propriedades.'),
        l('Solidificação, segregação e microestrutura', 35, 'Velocidade de resfriamento e nucleação determinam tamanho de grão e distribuição de fases.'),
        l('Tratamentos térmicos: recozimento, têmpera e revenimento', 40, 'Ciclos controlados de aquecimento e resfriamento ajustam dureza, tenacidade e tensões internas.')
      ]),
      m('Propriedades e comportamento', 'Relaciona microestrutura e desempenho.', [
        l('Deformação elástica e plástica; curva tensão–deformação', 45, 'Módulo de elasticidade, limite de escoamento, resistência máxima e alongamento caracterizam o comportamento mecânico.'),
        l('Endurecimento por trabalho, solução e precipitação', 40, 'Barreriras ao movimento de discordâncias aumentam resistência, frequentemente reduzindo ductilidade.'),
        l('Fratura, fadiga e creep', 45, 'Falhas podem ocorrer abaixo do limite estático por propagação de trincas sob carga cíclica ou deformação lenta em alta temperatura.'),
        l('Propriedades térmicas, elétricas, magnéticas e ópticas', 35, 'Elétrons livres, fônons e estrutura de bandas explicam condução, isolamento e resposta a campos.')
      ]),
      m('Classes de materiais e projeto', 'Aplica conhecimento à seleção.', [
        l('Metais e ligas: estrutura e aplicações', 30, 'Aço, alumínio, titânio e ligas de cobre combinam ductilidade, condutividade e resistência ajustáveis por composição e processo.'),
        l('Cerâmicas e vidros', 35, 'Ligações iônicas e covalentes conferem dureza, resistência térmica e química, mas menor tenacidade à fratura.'),
        l('Polímeros e compósitos', 40, 'Cadeias moleculares e reforços permitem combinar baixa densidade, tenacidade e rigidez específica.'),
        l('Seleção, fabricação e sustentabilidade', 35, 'Matriz de requisitos, processos disponíveis, ciclo de vida e reciclabilidade orientam escolha responsável.')
      ])
    ],
    [
      q('As discordâncias em um cristal metálico são defeitos:', ['Puntiformes', 'Lineares, cujo movimento permite deformação plástica', 'De volume', 'Exclusivamente eletrônicos'], 1, 'O movimento de discordâncias explica a ductilidade metálica a tensões bem abaixo da resistência teórica.'),
      q('O que o diagrama de fase ferro–carbono permite estimar?', ['Apenas o preço do aço', 'Fases presentes em função de temperatura e teor de carbono', 'A condutividade elétrica', 'O módulo de Young exato'], 1, 'O diagrama descreve equilíbrio de fases e orienta tratamentos térmicos.'),
      q('A fadiga de um material ocorre:', ['Somente em temperaturas muito altas', 'Por propagação de trinca sob cargas cíclicas, mesmo abaixo do limite de escoamento', 'Apenas por corrosão química', 'Somente em polímeros'], 1, 'Ciclos repetidos acumulam dano local e podem levar à ruptura súbita.'),
      q('A têmpera do aço visa principalmente:', ['Aumentar a ductilidade', 'Obter martensita e elevar dureza por resfriamento rápido', 'Remover carbono', 'Reduzir a densidade'], 1, 'O resfriamento rápido impede difusão e forma estrutura metaestável dura, geralmente seguida de revenimento.')
    ])
];