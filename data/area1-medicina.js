import { c, m, l, q } from './helpers.js';

const BIB_MED = [
  'Guyton, A. C. & Hall, J. E. Textbook of Medical Physiology. 14ª ed. Elsevier, 2020.',
  'Moore, K. L., Dalley, A. F. & Agur, A. M. R. Clinically Oriented Anatomy. 9ª ed. Wolters Kluwer, 2022.',
  'Kumar, V., Abbas, A. K. & Aster, J. C. Robbins & Cotran Pathologic Basis of Disease. 10ª ed. Elsevier, 2020.',
  'Ross, M. H. & Pawlina, W. Histology: A Text and Atlas. 8ª ed. Wolters Kluwer, 2020.',
  'Brunton, L. L., Hilal-Dandan, R. & Knollmann, B. C. Goodman & Gilman’s The Pharmacological Basis of Therapeutics. 14ª ed. McGraw-Hill, 2022.'
];

export default [
  c('fundamentos-de-medicina', 'Fundamentos de Medicina', 'Profissionalizante', 420,
    'Formação integrada nas ciências básicas e clínicas que sustentam o raciocínio médico: estrutura, função, mecanismos de doença, evidência e saúde coletiva.',
    'Este curso oferece uma travessia sistemática pelo corpus de conhecimento que fundamenta a prática médica contemporânea, articulando anatomia, fisiologia, biologia celular, histologia, bioquímica, microbiologia, imunologia, patologia, farmacologia introdutória, epidemiologia e saúde coletiva em uma sequência progressiva. A progressão parte da organização do organismo sadio para examinar os mecanismos de agravo e, por fim, a construção do raciocínio clínico baseado em evidências. Cada disciplina combina fundamentação teórica, análise de casos didáticos e exercícios de integração conceitual.',
    'A formação médica exige mais que acumulação de fatos: requer a capacidade de encadear níveis de organização biológica e de transformar dados em hipóteses testáveis. Este curso organiza esse encadeamento de modo explícito, preparando o estudante para formações avançadas em ciências da saúde e para leitura crítica da literatura biomédica.',
    ['Integrar conceitos de anatomia, fisiologia e bioquímica para explicar funções do organismo sadio', 'Descrever mecanismos patogênicos elementares e suas manifestações clínicas', 'Interpretar dados epidemiológicos e princípios de saúde coletiva', 'Formular hipóteses clínicas estruturadas a partir de sinais, sintomas e exames', 'Avaliar criticamente evidências científicas e reconhecer limites da atuação educacional'],
    'Estudantes de ciências da saúde, graduados em biologia ou áreas afins, profissionais da área de cuidado em formação continuada e interessados em compreender rigorosamente os fundamentos da medicina. Não habilita ao exercício profissional da medicina.',
    ['Leitura integrada de múltiplos níveis de organização biológica', 'Raciocínio fisiopatológico e formulação de hipóteses', 'Interpretação de exames laboratoriais e parametria clínica básica', 'Aplicação de conceitos de evidência e epidemiologia à decisão', 'Comunicação técnica e ética de informações em saúde'],
    'Recomenda-se familiaridade com biologia celular e química orgânica no nível do ensino médio. Não há pré-requisito formal de graduação.',
    'Elaboração de um dossiê clínico-integrado fictício: a partir de um quadro apresentado, o estudante deve construir a cadeia anatomo-fisiológica, propor mecanismo patogênico, listar exames justificados, discutir opções terapêuticas em termos farmacológicos e apresentar uma revisão crítica baseada em evidências.',
    BIB_MED,
    [
      m('Introdução às ciências médicas e organização do organismo', 'Estabelece o método científico, a terminologia e a hierarquia estrutural que sustentam todo o percurso formativo.', [
        l('Objeto e método das ciências médicas', 45, 'A medicina combina conhecimento biológico, método científico e juízo clínico; a distinção entre descrição, mecanismo e intervenção organiza a investigação e a prática baseada em evidências.'),
        l('Níveis de organização e planos anatômicos', 45, 'Do molecular ao organísmico, cada nível acrescenta propriedades emergentes; os planos sagital, coronal e transversal e os termos de direção padronizam a localização de estruturas.'),
        l('Composição corporal e meio interno', 50, 'Água, eletrólitos, proteínas e compartimentos líquidos distribuem-se entre intracelular e extracelular, cuja estabilidade depende de trocas reguladas através de membranas.'),
        l('Homeostase, retroalimentação e reserva funcional', 50, 'Sensores, centros integradores e efetores mantêm variáveis dentro de faixas fisiológicas; a reserva funcional explica por que alterações iniciais podem permanecer assintomáticas.'),
        l('Introdução ao raciocínio clínico e à segurança do estudante', 40, 'Anamnese, exame físico e investigação compõem hipóteses ordenadas por probabilidade; o estudante deve reconhecer os limites éticos e legais de uma formação educacional.')
      ]),
      m('Anatomia sistêmica e histologia aplicada', 'Estuda a arquitetura dos aparelhos e dos tecidos, estabelecendo a base estrutural da função e da lesão.', [
        l('Tecidos epiteliais e conectivos', 55, 'Epitélios revestem e secretam com polaridade e renovação controlada; tecidos conectivos sustentam e conectam por meio de fibras colágenas, elásticas e matriz extracelular.'),
        l('Tecido muscular e tecido nervoso', 55, 'Músculo esquelético, cardíaco e liso convertem energia em contração por mecanismos distintos, enquanto neurônios e células gliais processam e transmitem sinais elétricos e químicos.'),
        l('Aparelho locomotor: ossos, articulações e músculos', 60, 'O sistema esquelético oferece sustentação, proteção e reserva mineral; articulações e grupos musculares convertem comandos nervosos em movimento com alavancas e eixos definidos.'),
        l('Sistema cardiovascular e circulação sistêmica', 60, 'Câmaras cardíacas, válvulas e leitos vasculares organizam dois circuitos em série; a pressão, o débito e a resistência periférica determinam a perfusão tecidual.'),
        l('Aparelho respiratório e trocas gasosas', 55, 'Vias aéreas conduzem e condicionam o ar até os alvéolos, onde a barreira alvéolo-capilar permite difusão de O2 e CO2 segundo gradientes de pressão parcial.')
      ]),
      m('Fisiologia integrada e regulação', 'Analisa os mecanismos de controle dos sistemas humanos e sua integração diante de estímulos internos e externos.', [
        l('Potencial de membrana e sinalização celular', 60, 'Gradientes iônicos mantidos pela bomba Na+/K+ e canais seletivos geram potenciais elétricos, base da excitabilidade neuronal e muscular e da sinalização endocrine.'),
        l('Regulação nervosa e autonômica', 60, 'Sistema nervoso central e perifério integram informação por arcos reflexos; simpático e parassimpático modulam órgãos com efeitos frequentemente opostos e tônico basal.'),
        l('Regulação hormonal e eixos endócrinos', 55, 'Hormônios atuam em receptores específicos com retroalimentação negativa, como o eixo hipotálamo-pituitária-adrenal, coordenando respostas metabólicas e de estresse.'),
        l('Função renal,_volume e equilíbrio ácido-base', 60, 'Filtração, reabsorção e secreção nefrônicas ajustam volume, eletrólitos e pH; sistemas tampão, pulmão e rim mantêm o pH plasmático em faixa estreita.'),
        l('Digestão, absorção e metabolismo energético', 55, 'Enzimas digestivas e transportadores intestinais convertem alimentos em substratos absorvíveis, distribuídos e oxidados para síntese de ATP e homeostasis glicêmica.')
      ]),
      m('Mecanismos de doença, agentes e defesa', 'Introduz patologia, microbiologia, imunologia e bioquímica clínica como linguagem explicativa das alterações mórbidas.', [
        l('Lesão celular, adaptação e death celular', 60, 'Estresse celular produz adaptações reversíveis ou lesão irreversível por necrose e apoptose, com padrões morfológicos e liberação de conteúdo que desencadeia inflamação.'),
        l('Inflamação aguda e crônica e reparo', 60, 'Resposta vascular e celular localiza e elimina o agente agressor; quando persistente, recruta macrófagos e linfócitos e pode evoluir para fibrose e perda de função.'),
        l('Microbiologia e relação hospedeiro-agente', 55, 'Bactérias, vírus, fungos e parasitas exploram mecanismos de adesão, invasão e evasão; a expressão clínica depende da virulência e da suscetibilidade do hospedeiro.'),
        l('Imunidade inata, adaptativa e hipersensibilidade', 60, 'Reconhecimento de padrões e apresentação de antígenos ativam respostas efetoras; falhas de tolerância ou respostas desproporcionais causam autoimunidade e alergia.'),
        l('Bioquímica clínica e marcadores laboratoriais', 55, 'Enzimas, eletrólitos, lipídios, glicemia e gases sanguíneos traduzem processos metabólicos em grandezas mensuráveis, cuja interpretação exige referência ao contexto clínico.')
      ]),
      m('Saúde coletiva, evidência e síntese clínica', 'Conecta o indivíduo à população e consolida o método de formulação e teste de hipóteses.', [
        l('Epidemiologia descritiva e medidas de frequência', 55, 'Incidência, prevalência e mortalidade quantificam a distribuição de agravos por pessoa, tempo e lugar, orientando vigilância e formulação de hipóteses etiológicas.'),
        l('Desenhos de estudo e medidas de associação', 60, 'Estudos transversais, de coorte, caso-controle e ensaios clínicos diferem em capacidade inferencial; risco relativo, razão de chances e vieses condicionam a interpretação.'),
        l('Farmacologia introdutória e segurança terapêutica', 60, 'Farmacocinética e farmacodinâmica relacionam dose, concentração e efeito; janela terapêutica, interações e reações adversas orientam a avaliação crítica de prescrições.'),
        l('Determinantes sociais e promoção de saúde', 50, 'Condições de moradia, educação, saneamento e acesso a serviços moldam perfis de risco e resultados em saúde, exigindo intervenções em nível populacional.'),
        l('Integração: construção de uma hipótese clínica fundamentada', 70, 'A síntese articula dados clínicos, fisiopatologia, epidemiologia e evidência para ordenar hipóteses e definir investigação complementar com critérios explícitos.')
      ])
    ],
    [
      q('Qual nível de organização explica diretamente a manutenção do pH plasmático por tampão bicarbonato, ventilação e excreção renal?', ['Nível molecular isolado', 'Integração entre níveis molecular, orgânico e sistêmico', 'Apenas o nível anatômico', 'Nível populacional'], 1, 'O equilíbrio ácido-base depende de reações químicas, da função pulmonar e da regulação renal, demonstrando a natureza integrada da homeostase.'),
      q('Em um estudo que acompanha expostos e não expostos ao longo do tempo para estimar incidência de um agravo, qual desenho é empregado?', ['Transversal', 'Caso-controle', 'Coorte', 'Relato de caso'], 2, 'O estudo de coorte parte da exposição e segue os participantes no tempo, permitindo calcular incidência e risco relativo.'),
      q('A diferença fundamental entre necrose e apoptose reside em qual aspecto?', ['Apenas na duração', 'Na Preservação da membrana e na ausência de resposta inflamatória na apoptose, processo programado', 'Na presença de DNA em ambas', 'Nenhuma diferença relevante'], 1, 'A apoptose é morte programada com contenção do conteúdo celular e mínima inflamação; a necrose rompe a membrana e dispara inflamação.'),
      q('Segundo a relação dose–resposta, a janela terapêutica corresponde ao intervalo entre:', ['A dose letal e a dose zero', 'A dose mínima eficaz e a dose mínima tóxica', 'A meia-vida e a biodisponibilidade', 'A absorção e a excreção'], 1, 'A janela terapêutica é a faixa de doses ou concentrações que produzem efeito desejado sem toxicidade inaceitável.')
    ], 1),

  c('anatomia-humana', 'Anatomia Humana', 'Intermediário', 140,
    'Estudo sistemático e topográfico do corpo humano com ênfase nas relações espaciais relevantes para a interpretação clínica.',
    'A disciplina percorre os aparelhos e regiões do corpo humano em dupla leitura: sistêmica, que acompanha cada aparelho do tronco aos membros, e topográfica, que examina as relações entre estruturas em planos e regiões definidas. Terminologia anatômica normalizada, planos de corte, inervação, vascularização e marcos palpáveis são integrados ao longo de todo o curso.',
    'A anatomia é a gramática da prática clínica e de numerosas profissões da saúde: sem referenciais espaciais precisos, exames, procedimentos e descrições de lesões perdem rigor.',
    ['Aplicar terminologia anatômica e planos de referência com precisão', 'Identificar origem, trajeto, inserção e ação dos principais grupos musculares', 'Descrever vascularização e inervação regionais', 'Relacionar marcos superficiais a estruturas profundas', 'Interpretar imagens anatômicas em diferentes planos'],
    'Estudantes de saúde, fisioterapia, educação física, biomedicina e artes que necessitem de base anatômica confiável.',
    ['Orientação espacial e leitura de planos de corte', 'Identificação de estruturas e suas relações', 'Correlação entre anatomia e função mecânica', 'Leitura de terminologia técnica normalizada'],
    'Biologia celular e noções de histologia recomendadas.',
    'Atlas comentado de uma região anatômica à escolha, com pranchas esquemáticas, lista de marcos palpáveis, trajetos neurovasculares e correlações clínicas justificadas.',
    BIB_MED,
    [
      m('Fundamentos e terminologia', 'Constrói o vocabulário e o sistema de referências espaciais indispensáveis a toda descrição anatômica.', [
        l('Posição anatômica e termos de direção', 30, 'A posição anatômica de referência padroniza medial/lateral, proximal/distal, anterior/posterior e superior/inferior, eliminando ambiguidades na descrição de localizações.'),
        l('Planos, eixos e cortes anatômicos', 35, 'Planos sagital, coronal e transversal e seus eixos perpendiculares definem como o corpo é seccionado e lido em imagem radiológica ou dissecção.'),
        l('Cavidades, serosas e compartimentos', 35, 'Cavidades dorsal e ventral abrigam órgãos envoltos por membranas serosas com lâminas parietal e visceral, cujo espaço virtual permite deslizamento e acumulação patológica.'),
        l('Sistemas de nomeação e variações anatômicas', 30, 'A Terminologia Anatomica Internacional unifica denominações, enquanto variações de trajeto e irrigação devem ser reconhecidas como possibilidades e não exceções raras.')
      ]),
      m('Tronco: parede, tórax e abdome', 'Examina a arquitetura estrutural do tronco e as relações entre parede, cavidades e conteúdo visceral.', [
        l('Coluna vertebral e medular', 45, 'Vértebras, discos e ligamentos protegem a medula e permitem mobilidade segmentar; a curvatura fisiológica distribui cargas e o canal vertebral delimita o trajeto radicular.'),
        l('Parede torácica e musculatura respiratória', 40, 'Costelas, esterno, diafragma e músculos intercostais formam a caixa torácica cuja expansão altera pressões intratorácicas e move o ar.'),
        l('Coração, mediastino e grandes vasos', 50, 'No mediastino médio, o coração situa-se entre os pulmões com ápice voltado anteroinferiormente; raiz aórtica, artéria pulmonar e veias cavas estabelecem relações fixas.'),
        l('Parede abdominal, peritônio e regiões', 45, 'Músculos retos e oblíquos sustentam a parede; o peritônio delimita cavidade e recessos, e os nove quadrantes ou quatro regiões orientam a semiotopografia abdominal.')
      ]),
      m('Cabeça, pescoço e sistema nervoso central', 'Estuda a base do crânio, o pescoço e a organização macroscópica do encéfalo e dos nervos cranianos.', [
        l('Crânio, face e fossas', 45, 'Neurocrânio e viscerocrânio articulam-se por suturas; órbitas, cavidade nasal e seios paranasais são cavidades com paredes e comunicações definidas.'),
        l('Músculos da mastigação e expressão facial', 35, 'Inervados respectivamente pelo trigêmeo e pelo facial, esses grupos executam movimentos mandibulares e miméticos com trajetos e forças distintos.'),
        l('Encéfalo, ventrículos e meninges', 50, 'Cérebro, cerebelo e tronco encefálico repousam sobre a base do crânio envoltos por meninges, com circulação de líquido cefalorraquidiano nos ventrículos e espaço subaracnoideo.'),
        l('Pescoço: triângulos, carótidas e laringe', 45, 'Esternocleidomastoideo divide o pescoço em triângulos que organizam o acesso a artérias carótidas, veia jugular, traqueia, laringe e glândula tireoide.')
      ]),
      m('Membros superior e inferior', 'Detalha esqueleto apendicular, articulações, grupos musculares e trajetos neurovasculares dos membros.', [
        l('Cintura escapular e ombro', 40, 'Escápula, clavícula e úmero articulam-se na glenoumeral, estabilidade dependente do manguito rotador e da cápsula, com risco de luxação inferior.'),
        l('Braço, antebraço e mão', 50, 'Compartimentos flexor e extensor abrigam músculos com inervação radial, mediana e ulnar; a mão combina ossos carpalas, metacarpais e falanges em arcos funcionais.'),
        l('Cintura pélvica e quadril', 40, 'Osso do quadril resulta da fusão de ílio, ísquio e pubis; a articulação coxofemoral transfere o peso do tronco aos membros inferiores com ampla estabilidade.'),
        l('Joelho, tornozelo e pé', 50, 'Ligamentos cruzados e meniscos estabilizam o joelho; o tornozelo e os arcos do pé distribuem carga e permitem marcha eficiente sobre terrenos irregulares.')
      ])
    ],
    [
      q('Qual plano de corte divide o corpo em partes anterior e posterior?', ['Sagital', 'Coronal (frontal)', 'Transversal', 'Obliquo'], 1, 'O plano coronal é vertical e perpendicular ao sagital, separando anterior de posterior.'),
      q('Qual nervo inerva os músculos da expressão facial?', ['Trigêmeo (V)', 'Facial (VII)', 'Glossofaríngeo (IX)', 'Acessório (XI)'], 1, 'O nervo facial (VII) comanda a musculatura mimética; o trigêmeo inerva a mastigação.'),
      q('O manguito rotador é formado por quais músculos?', ['Supraespinhal, infraespinhal, redondo menor e subescapular', 'Deltoide, bíceps e tríceps', 'Peitoral maior e latíssimo', 'Romboides e trapézio'], 0, 'Esses quatro músculos estabilizam a cabeça do úmero na cavidade glenoide.'),
      q('Qual estrutura separa a cavidade torácica da abdominal?', ['Pleura', 'Diafragma', 'Pericárdio', 'Omento menor'], 1, 'O diafragma é o músculo respiratório principal e o limite anatômico entre tórax e abdome.')
    ]),

  c('fisiologia-humana', 'Fisiologia Humana', 'Intermediário', 140,
    'Mecanismos de funcionamento integrado dos sistemas do organismo, com foco em regulação, transporte e adaptação.',
    'O curso examina como células, tecidos e aparelhos cooperam para manter o meio interno, desde os princípios eletrofisiológicos até a integração cardiorrespiratória, renal, digestiva e endócrina. A abordagem privilegia circuitos de controle, curvas de resposta e causas de desregulação.',
    'Compreender fisiologia é condição para interpretar sinais clínicos, exames e efeitos de intervenções sem recorrer a memorização desconectada de mecanismos.',
    ['Explicar mecanismos de transporte e sinalização celular', 'Analisar circuitos de retroalimentação e sua dinâmica', 'Interpretar variáveis cardiorrespiratórias e renais', 'Relacionar regulação hormonal e metabolismo', 'Prever consequências de alterações em um elo regulatório'],
    'Estudantes de ciências da saúde e biologia que queiram consolidar a base funcional do organismo.',
    ['Análise de circuitos de controle', 'Interpretação de curvas e parâmetros fisiológicos', 'Integração multissistêmica', 'Formulação de previsões mecanísticas'],
    'Anatomia básica e bioquímica introdutória.',
    'Relatório de simulação fisiológica: escolher uma variável homeostática, descrever seu circuito completo e prever respostas a três perturbações distintas com justificativa mecanística.',
    BIB_MED,
    [
      m('Princípios gerais e sinalização', 'Apresenta os conceitos de meio interno, transporte e comunicação celular que fundamentam os sistemas seguintes.', [
        l('Meio interno e compartimentos corporais', 35, 'O líquido extracelular banha as células e é renovado pela circulação; a osmolaridade e o volume desses compartimentos determinam o fluxo de água e solutos.'),
        l('Transporte através de membranas', 40, 'Difusão simples, facilitada, osmose e transporte ativo primário e secundário movem substâncias com seletividade e consumo energético distintos.'),
        l('Receptores e transdução de sinal', 40, 'Ligantes ligam-se a receptores de membrana, citoplasmáticos ou nucleares e desencadeiam cascatas com amplificação, dessensibilização e terminação controlada.'),
        l('Dinâmica dos sistemas de controle', 35, 'Ganho, latência, histerese e saturação determinam a qualidade da regulação; retorno negativo estabiliza, enquanto retorno positivo amplifica eventos circumscritos.')
      ]),
      m('Sistema nervoso e muscular', 'Examina excitabilidade, propagação e contração como base da resposta rápida do organismo.', [
        l('Potenciais de repouso e ação', 45, 'A permeabilidade seletiva a K+ e Na+ e a bomba eletrogênica estabelecem o repouso; o potencial de ação propagasse sem atenuação pela abertura sequencial de canais voltage-gated.'),
        l('Sinapses e integração neuronal', 45, 'Transmissão química converte sinal elétrico em liberação de neurotransmissor, cuja somação espacial e temporal decide se o neurônio pós-sináptico disparará.'),
        l('Acoplamento excitação-contração', 45, 'A despolarização da fibra muscular libera Ca2+ do retículo sarcoplasmático, permitindo interação actina-miosina e encurtamento pelo ciclo de pontes cruzadas.'),
        l('Controle motor e reflexos', 40, 'Arcos reflexos monossinápticos e polissinápticos integram fusos neuromusculares e órgãos tendíneos para regular tônus, postura e movimento voluntário.')
      ]),
      m('Circulação e respiração', 'Articula bomba cardíaca, leitos vasculares e trocas gasosas na manutenção da perfusão e da oxigenação.', [
        l('Ciclo cardíaco e débito', 50, 'Sístole e diástole alternam-se em sequência elétrica e mecânica coordenada; débito cardíaco resulta da frequência multiplicada pelo volume sistólico.'),
        l('Hemodinâmica: pressão, fluxo e resistência', 50, 'A relação ΔP = Q × R governa o fluxo laminar; resistência depende fortemente do raio vascular, e a autorregulação ajusta o calibre conforme a necessidade metabólica.'),
        l('Mecânica ventilatória e volumes pulmonares', 45, 'Gradientes de pressão intrapleural e alveolar movem o ar; complacência e resistência elástica determinam o trabalho respiratório e os volumes mensuráveis.'),
        l('Difusão, transporte de gases e regulação ventilatória', 50, 'Hemoglobina transporta O2 com curva de dissociação sigmoidal influenciada por pH, CO2 e temperatura; quimiorreceptores centrais e periféricos ajustam a ventilação.')
      ]),
      m('Rim, digestão e metabolismo', 'Estuda a regulação do volume, da composição iônica e do aporte energético.', [
        l('Filtração glomerular e clearance', 50, 'A pressão hidrostática glomerular favorece a filtração, oposta pela pressão oncótica e capsular; a taxa de filtração é estimada por marcadores como creatinina e inulina.'),
        l('Reabsorção tubular e concentração urinária', 50, 'Segmentos nefrônicos reabsorvem água e solutos por transporte específico; o gradiente medular e a ADH permitem concentrar ou diluir a urina conforme a homeostase.'),
        l('Motilidade, secreção e absorção digestiva', 45, 'Reflexos nervosos e hormônicos coordenam peristalse e secreções; vilosidades e transportadores intestinais transferem nutrientes para o sangue e a linfa.'),
        l('Metabolismo da glicose e termorregulação', 45, 'Insulina e glucagon antagonizam-se no controle glicêmico; o hipotálamo integra sinais térmicos e comanda vasodilatação, sudorese e termogênese.')
      ])
    ],
    [
      q('De acordo com a relação hemodinâmica ΔP = Q × R, o que ocorre com o fluxo se o raio de um vaso é reduzido à metade, mantida a pressão?', ['Diminui para metade', 'Diminui para cerca de 1/16', 'Permanece constante', 'Aumenta para o dobro'], 1, 'Pela lei de Poiseuille, R ∝ 1/r⁴; reduzir o raio à metade multiplica a resistência por 16 e reduz o fluxo para 1/16.'),
      q('Qual mecanismo gera o potencial de ação neuronal?', ['Bomba Na+/K+ sozinha', 'Abertura sequencial de canais de Na+ e K+ dependentes de voltagem', 'Difusão passiva de proteínas', 'Transporte de Ca2+ pela mitocôndria'], 1, 'A despolarização abre canais de Na+ e a repolarização subsequente depende da abertura de canais de K+.'),
      q('A curva de dissociação da hemoglobina deslocada para a direita indica:', ['Maior afinidade por O2', 'Menor afinidade por O2, favorecendo liberação nos tecidos', 'Auscência de cooperatividade', 'Redução do CO2 sanguíneo'], 1, 'Aumento de CO2, H+, temperatura e 2,3-DPG reduz a afinidade e facilita a entrega de O2.'),
      q('Qual hormônio aumenta a reabsorção de água no ducto coletor?', ['Aldosterona', 'Hormônio antidiurético (ADH)', 'Glucagon', 'Tiroxina'], 1, 'A ADH insere aquaporinas no ducto coletor, aumentando a permeabilidade à água.')
    ]),

  c('histologia-biologia-celular', 'Histologia e Biologia Celular', 'Intermediário', 110,
    'Estrutura e dinâmica das células, tecidos e matriz extracelular, com técnicas de preparação e leitura microscópica.',
    'O curso articula biologia celular e histologia: primeiro examina organelas, membranas, ciclo celular e comunicação; depois percorre os tecidos fundamentais e a organização microscópica de órgãos, incluindo princípios de microscopia e preparação de amostras.',
    'A interpretação de lâminas, biópsias e testes citológicos depende do domínio da morfologia celular e tecidual em seus estados normal e adaptativo.',
    ['Identificar organelas e correlacionar estrutura e função', 'Explicar ciclo celular, diferenciação e morte programada', 'Classificar tecidos fundamentais e suas matrizes', 'Aplicar princípios de preparação histológica e microscopia', 'Descrever alterações adaptativas e degenerativas elementares'],
    'Estudantes de biomedicina, medicina, farmácia, odontologia e ciências biológicas.',
    ['Leitura morfológica e correlacao estrutura-função', 'Técnicas de processamento de amostras', 'Análise de proliferação e diferenciação', 'Interpretação de alterações teciduais'],
    'Biologia celular do ensino médio e noções de química.',
    'Caderno de identificação de lâminas digitais: classificar dez preparações, descrever critérios morfológicos usados e associar cada tecido à sua função no órgão de origem.',
    BIB_MED,
    [
      m('Biologia celular e membranas', 'Estabelece a arquitetura molecular e funcional da célula e de seus compartimentos.', [
        l('Membrana plasmática e tráfego vesicular', 40, 'A bicamada lipídica com proteínas integrais e periféricas regula a passagem de substâncias e participa de endocitose, exocitose e renovação de domínios de membrana.'),
        l('Núcleo, cromatina e síntese de RNA', 40, 'Envoltório nuclear poroso separa transcrição da tradução; cromatina eucromática e heterocromática refletem níveis distintos de atividade gênica.'),
        l('Organelas do metabolismo e síntese', 45, 'Mitocôndrias geram ATP por fosforilação oxidativa, retículo rugoso e liso sintetizam proteínas e lipídios, e Golgi modifica e endereça produtos.'),
        l('Citoesqueleto, adesão e motilidade', 40, 'Microtúbulos, microfilamentos e filamentos intermediários sustentam a forma, organizam o transporte intracelular e viabilizam migração e divisão.')
      ]),
      m('Ciclo celular, diferenciação e morte', 'Examina a dinâmica da vida celular e os mecanismos de renovação tecidual.', [
        l('Ciclo celular e pontos de checagem', 45, 'Fases G1, S, G2 e M são controladas por ciclinas e quinases dependentes de ciclina, com pontos de checagem que impedem replicação de DNA danificado.'),
        l('Diferenciação e células-tronco', 40, 'Células-tronco mantêm autorrenovação e geram progênitores com destino limitado; sinais do microambiente e fatores de transcrição orientam a especialização.'),
        l('Apoptose, necrose e autofagia', 45, 'A apoptose ativa caspases em processo programado e silencioso; a necrose decorre de lesão aguda com ruptura de membrana, e a autofagia recicla componentes celulares.'),
        l('Senescência e adaptações celulares', 35, 'Hipertrofia, hiperplasia, hipotrofia e metaplasia representam respostas adaptativas; a senescência limita a proliferação e altera o secretoma tecidual.')
      ]),
      m('Tecidos fundamentais', 'Classifica e descreve os quatro tecidos básicos e suas variedades.', [
        l('Tecido epitelial: classificação e polaridade', 45, 'Epitélios classificam-se por número de camadas e forma celular, exibindo domínios apical, lateral e basal sustentados por membrana basal e junções intercelulares.'),
        l('Tecido conectivo: fibras, células e matriz', 45, 'Fibroblastos, adipócitos e células imunes habitam uma matriz de colágeno, elastina e substância fundamental que determina resistência e elasticidade.'),
        l('Tecidos cartilaginoso e ósseo', 45, 'Condrócitos em lacunas e matriz avascular caracterizam a cartilagem; o osso é tecido conectivo mineralizado, vascularizado e em remodeling contínuo por osteoblastos e osteoclastos.'),
        l('Tecido muscular e tecido nervoso', 45, 'Fibras musculares estriadas e lisas expressam actina e miosina em arranjos distintos; neurônios e glia formam circuitos com sinapses e mielinização variável.')
      ]),
      m('Técnicas e leitura histológica', 'Introduz o processamento de amostras e a interpretação de preparações.', [
        l('Fixação, inclusão e microtomia', 40, 'Formaldeído preserva morfologia e epitopos; desidratação, inclusão em parafina e cortes finos permitem análise em microscopia óptica com mínima distorção.'),
        l('Colorações de rotina e imuno-histoquímica', 45, 'Hematoxilina cora núcleos e eosina o citoplasma; anticorpos marcados revelam a localização de proteínas específicas com controles positivos e negativos.'),
        l('Microscopia óptica, eletrônica e morfometria', 40, 'Resolução, aumento e contraste limitam o que pode ser observado; morfometria quantifica áreas, densidades e diâmetros com critérios reprodutíveis.'),
        l('Integração: leitura sistemática de uma lâmina', 45, 'A leitura organiza-se da menor ampliação à maior, identificando arquitetura, proporção entre compartimentos, celularidade e alterações em relação ao padrão normal.')
      ])
    ],
    [
      q('Qual organela é responsável pela maior parte da síntese de ATP por fosforilação oxidativa?', ['Retículo endoplasmático liso', 'Complexo de Golgi', 'Mitocôndria', 'Lisossomo'], 2, 'A cadeia transportadora de elétrons e a ATP sintase localizam-se na membrana interna mitocondrial.'),
      q('A fase S do ciclo celular corresponde a:', ['Divisão do citoplasma', 'Síntese (replicação) do DNA', 'Crescimento pré-mitótico', 'Quiescência'], 1, 'Na fase S o material genético é duplicado antes da mitose.'),
      q('Qual característica diferencia o tecido cartilaginoso do tecido ósseo?', ['Presença de colágeno', 'Avascularidade e ausência de mineralização na cartilagem hialina', 'Presença de células', 'Origem mesenquimal'], 1, 'A cartilagem é avascular e não mineralizada, enquanto o osso é vascularizado e mineralizado.'),
      q('Na coloração de H&E, a hematoxilina cora predominantemente:', ['Citoplasma', 'Núcleos', 'Fibras colágenas', 'Gordura'], 1, 'A hematoxilina é básica e liga-se a ácidos nucleicos, corando núcleos em azul-púrpura.')
    ]),

  c('microbiologia', 'Microbiologia', 'Básico', 75,
    'Morfologia, fisiologia, genética e interação de microrganismos com o hospedeiro e o ambiente.',
    'O curso apresenta a diversidade microbiana — bactérias, arqueas, fungos, vírus e protozoários — e seus métodos de estudo, cultivamento, identificação e controle, com atenção à resistência antimicrobiana e à microbiota humana.',
    'Microrganismos sustentam processos ecológicos e também causam infecções; compreender sua biologia é essencial para saúde, alimentos, ambiente e biotecnologia.',
    ['Classificar e descrever grupos microbianos principais', 'Aplicar métodos de cultura, coloração e identificação', 'Explicar mecanismos de patogenicidade e virulência', 'Interpretar testes de sensibilidade antimicrobiana', 'Descrever o papel da microbiota e da resistência microbiana'],
    'Estudantes de ciências da saúde, biologia, farmácia e tecnologia de alimentos.',
    ['Técnicas assepticas e laboratoriais', 'Identificação morfológica e bioquímica', 'Interpretação de perfis de sensibilidade', 'Raciocínio sobre ecologia microbiana'],
    'Noções de biologia celular e química geral.',
    'Protocolo de identificação microbiana: a partir de um quadro hipotético, escolher amostragem, meios de cultura, colorações e testes bioquímicos sequenciais, justificando cada etapa e os critérios de biossegurança.',
    BIB_MED,
    [
      m('Diversidade e morfologia microbiana', 'Apresenta os grupos de microrganismos e as bases da sua classificação e observação.', [
        l('Bactérias: morfologia, parede e estruturas', 35, 'Bactérias procarióticas apresentam parede peptidoglicana que diferencia Gram-positivas e Gram-negativas, além de cápsulas, flagelos, pili e esporos com papéis na adesão e sobrevivência.'),
        l('Arqueas e sua posição filogenética', 25, 'Arqueas compartilham aparência procariótica mas diferem em lipídios de membrana, parede e maquinaria de transcrição, sendo abundantes em ambientes extremos e no trato digestivo.'),
        l('Fungos: leveduras, hifas e esporos', 30, 'Fungos eucarióticos com parede de quitina organizam-se como leveduras ou micélio, reproduzindo-se por esporos e participando de processos de decomposição e fermentação.'),
        l('Vírus, viroides e príons', 35, 'Vírus são agentes acelulares com genoma DNA ou RNA encapsulado, obrigatoriamente dependentes de célula hospedeira; príons são proteínas conformacionais infecciosas.')
      ]),
      m('Cultivo, esterilização e identificação', 'Descreve os métodos laboratoriais e os critérios de biossegurança.', [
        l('Meios de cultura e condições de crescimento', 35, 'Meios nutricionais, seletivos e diferenciais associados a temperatura, pH, oxigenação e umidade determinam quais grupos se desenvolvem e como são distinguidos.'),
        l('Coloração de Gram e técnicas de rotina', 35, 'A retenção do complexo cristal-violeta–iodo após álcool separa bactérias Gram-positivas das Gram-negativas, orientando a escolha de meios e testes complementares.'),
        l('Testes bioquímicos e identificação', 40, 'Fermentação de carboidratos, enzimas catalase, oxidase e urease, associados a perfis sorológicos ou moleculares, compõem a identificação progressiva de isolados.'),
        l('Esterilização, desinfecção e níveis de biossegurança', 35, 'Autoclave, filtração e agentes químicos reduzem carga microbiana conforme o alvo; classificações de risco definem barreiras físicas e práticas de contenção.')
      ]),
      m('Genética e evolução microbiana', 'Explica a variabilidade e a adaptação rápida dos microrganismos.', [
        l('Replicação, transcrição e regulação gênica', 35, 'O operon lactose ilustra regulação transcricional responsiva ao substrato, permitindo economia energética e ajuste rápido do metabolismo ao ambiente.'),
        l('Transferência horizontal de genes', 40, 'Conjugação, transformação e transdução disseminam genes entre células, inclusive de resistência, acelerando a adaptação além da mutação vertical.'),
        l('Resistência antimicrobiana e mecanismos', 40, 'Inativação enzimática, alteração de alvo, efluxo ativo e redução de permeabilidade conferem resistência, cuja seleção é favorecida por uso inadequado de antimicrobianos.'),
        l('Biofilmes e comunidade microbiana', 35, 'Células aderidas em matriz polissacarídica apresentam gradientes de nutrientes e maior tolerância a antimicrobianos, dificultando erradicação em superfícies e dispositivos.')
      ]),
      m('Hospedeiro, infecção e ecologia', 'Conecta o microrganismo ao hospedeiro e aos ecossistemas.', [
        l('Adesão, invasão e fatores de virulência', 40, 'Adesinas, toxinas, enzimas degradativas e cápsulas determinam a capacidade de colonizar, penetrar barreiras e lesar tecidos do hospedeiro.'),
        l('Microbiota humana e colonização', 35, 'Comunidades residentes em pele, intestino e mucosas competem por nichos e produzem metabólitos, educando o sistema imune e resistindo à colonização por patógenos.'),
        l('Antibiograma e escolha terapêutica', 40, 'Discos ou diluições em meios padronizados estimam concentração inibitória mínima; o perfil interpretado por pontos de corte orienta a seleção com base em local da infecção e farmacocinética.'),
        l('Microrganismos em alimentos e ambiente', 35, 'Fermentação, controle de contaminação e ciclos biogeoquímicos de carbono, nitrogênio e enxofre demonstram o papel econômico e ecológico da microbiologia.')
      ])
    ],
    [
      q('A coloração de Gram distingue bactérias com base principalmente em qual estrutura?', ['Presença de flagelos', 'Composição e espessura da parede celular', 'Forma do núcleo', 'Presença de cápsula'], 1, 'A retenção do complexo de cristal-violeta depende da camada de peptidoglicano e da membrana externa.'),
      q('Qual processo de transferência horizontal envolve a captação de DNA livre do ambiente?', ['Conjugação', 'Transdução', 'Transformação', 'Transposição'], 2, 'Na transformação, a célula competente incorpora DNA extracelular livre.'),
      q('Qual mecanismo de resistência reduz a concentração intracelular do antimicrobiano?', ['Inativação enzimática', 'Bomba de efluxo', 'Alteração do ribossomo', 'Aumento da síntese de folato'], 1, 'Bombas de efluxo transportam ativamente o fármaco para fora da célula.'),
      q('Por que biofilmes apresentam maior tolerância a antimicrobianos?', ['Porque não contêm DNA', 'Pela barreira da matriz, gradientes metabólicos e estado de baixa replicação', 'Porque são sempre Gram-positivos', 'Pela ausência de água'], 1, 'A matriz limita penetração e células em camadas profundas crescem lentamente, reduzindo o alvo de fármacos que dependem de divisão.')
    ]),

  c('imunologia', 'Imunologia', 'Intermediário', 120,
    'Sistema imune inato e adaptativo, reconhecimento de antígenos, tolerância, hipersensibilidades e aplicações diagnósticas.',
    'O curso percorre a arquitetura de órgãos linfoides, as células e moléculas do sistema imune, a geração de diversidade de receptores, a apresentação de antígenos e a regulação da resposta, concluding com imunopatologias e técnicas imunológicas.',
    'Imunologia sustenta vacinação, diagnóstico, transplante, oncologia e terapias biológicas, além de explicar doenças autoimunes e alérgicas.',
    ['Distinguir imunidade inata e adaptativa e seus componentes', 'Explicar geração de diversidade e seleção de linfócitos', 'Descrever apresentação de antígenos e ativação T/B', 'Classificar hipersensibilidades e mecanismos de tolerância', 'Interpretar princípios de vacinas e ensaios imunológicos'],
    'Estudantes de biomedicina, medicina, farmácia e ciências biológicas.',
    ['Leitura de cascatas de sinalização', 'Análise de mecanismos de tolerância', 'Interpretação de ensaios sorológicos', 'Raciocínio sobre imunopatologia'],
    'Biologia celular, histologia e noções de genética.',
    'Mapa imunológico de caso: diante de uma situação de exposição a antígeno, desenhar a sequência de reconhecimento, apresentação, proliferação, efetores e memória, apontando onde ocorre cada mecanismo de regulação.',
    BIB_MED,
    [
      m('Componentes do sistema imune', 'Introduz órgãos, células e mediadores da defesa.', [
        l('Órgãos linfoides primários e secundários', 35, 'Medula óssea e timo geram e selecionam linfócitos; linfonodos, baço e tecido linfoide associado a mucosas são locais de ativação e memória.'),
        l('Barreiras físicas e imunidade inata', 40, 'Pele, mucosas, complemento, fagócitos e células NK reconhecem padrões moleculares conservados por receptores como os Toll-like, sem necessidade de sensibilização prévia.'),
        l('Células apresentadoras de antígenos', 40, 'Células dendríticas, macrófagos e linfócitos B processam proteínas e apresentam peptídeos em moléculas MHC de classe I ou II aos linfócitos T.'),
        l('Citocinas, quimiocinas e inflamação', 35, 'Mediadores solúveis recrutam células, ativam efetores e resolvem a resposta; o perfil de citocinas orienta a polarização Th1, Th2, Th17 ou Treg.')
      ]),
      m('Reconhecimento e diversidade', 'Explica como o sistema reconhece um universo de antígenos com restrição MHC.', [
        l('Rearranjo V(D)J e diversidade de receptores', 45, 'Recombinação de segmentos génicos BCR/TCR, diversidade de junção e combinação de cadeias geram milhões de especificidades a partir de um genoma limitado.'),
        l('Seleção positiva e negativa no timo', 40, 'Timócitos que reconhecem MHC com afinidade adequada sobrevivem; os que reagem fortemente a antígenos próprios são eliminados ou derivam para T reguladores.'),
        l('Apresentação via MHC I e MHC II', 45, 'Células nucleadas apresentam peptídeos endógenos em MHC I a CD8+, enquanto apresentadoras profissionais exibem antígenos exógenos em MHC II a CD4+.'),
        l('Ativação de linfócitos B e maturação de anticorpos', 45, 'Ativação dependente de T exige coestimulação e citocinas; no centro germinativo ocorrem hipermutação somática e troca de classe, gerando afinidade e memória.')
      ]),
      m('Efetores, memória e regulação', 'Descreve as vias de eliminação e os freios da resposta.', [
        l('Resposta humoral e classes de imunoglobulinas', 45, 'IgM domina a resposta inicial, IgG atravessa placenta e opsoniza, IgA protege mucosas e IgE participa da defesa antiparasitária e da alergia.'),
        l('Resposta celular mediada por linfócitos T', 45, 'Linfócitos CD8+ citotóxicos eliminam células infectadas por perforina/granzimas; CD4+ coordenam macrófagos e auxiliam a resposta humoral.'),
        l('Sistema complemento e opsonização', 40, 'Cascata ativada por vias clássica, alternativa ou da lectina gera C3b (opsonina), C5a (quimiocina) e complexo de ataque à membrana.'),
        l('Tolerância imune e resolução', 40, 'Deleção clonal, anergia, supressão por Treg e checkpoints como PD-1/PD-L1 impedem dano tecidual e mantêm tolerância a antígenos próprios e comensais.')
      ]),
      m('Imunopatologia e aplicações', 'Articula fundamentos a doenças, vacinas e técnicas diagnósticas.', [
        l('Hipersensibilidades tipos I a IV', 45, 'IgE mediata imediata, anticorpos IgM/IgG citotóxicos, imunocomplexos e reação tardia celular constituem quatro mecanismos distintos de dano imune.'),
        l('Autoimunidade e imunodeficiências', 40, 'Quebra de tolerância produz doenças autoimunes; defeitos genéticos ou adquiridos em componentes da resposta predispõem a infecções recorrentes.'),
        l('Vacinas, adjuvantes e imunidade de grupo', 40, 'Antígenos atenuados, inativados, subunitários ou de mRNA induzem memória com segurança e potência moduladas por adjuvantes; cobertura populacional reduz transmissão.'),
        l('Ensaios imunológicos: ELISA, fluxo e imunofluorescence', 40, 'Anticorpos marcados quantificam antígenos ou anticorpos com sensibilidade e especificidade controladas por calibragem, blanks e controles.')
      ])
    ],
    [
      q('Qual molécula apresenta peptídeos de origem endógena aos linfócitos T CD8+?', ['MHC classe I', 'MHC classe II', 'IgM', 'C3b'], 0, 'MHC I é expresso por células nucleadas e apresenta peptídeos processados do citosol a CD8+.'),
      q('A troca de classe de imunoglobulinas (por exemplo, IgM para IgG) ocorre principalmente:', ['No timo, durante seleção negativa', 'No centro germinativo, sob influência de citocinas e CD40L', 'Na medula antes do rearranjo V(D)J', 'No fígado fetal'], 1, 'A recombinacao de troca de classe depende de sinalização CD40 e citocinas do linfócito T auxiliar.'),
      q('Qual tipo de hipersensibilidade é mediada por imunocomplexos depositados em tecidos?', ['Tipo I', 'Tipo II', 'Tipo III', 'Tipo IV'], 2, 'A hipersensibilidade tipo III resulta de depósito de complexos antígeno-anticorpo e ativação de complemento.'),
      q('A função principal da proteína C3b do complemento é:', ['Lise direta de bactérias', 'Opsonização e amplificação da cascata', 'Inibição da fagocitose', 'Transporte de oxigênio'], 1, 'C3b reveste microrganismos para reconhecimento por fagócitos e forma convertases que amplificam a cascata.')
    ]),

  c('farmacologia', 'Farmacologia', 'Intermediário', 130,
    'Princípios de farmacocinética, farmacodinâmica, receptores, interações e bases racionais da terapêutica.',
    'O curso estabelece as relações quantitativas entre administração, concentração no organismo e efeito farmacológico, percorrendo grandes classes de fármacos e os critérios de segurança, titulação e monitoramento.',
    'A farmacologia é a ponte entre a ciência molecular e a decisão terapêutica; sua compreensão permite avaliar prescrições e reações adversas com base em mecanismo e evidência.',
    ['Aplicar modelos farmacocinéticos a esquemas posológicos', 'Interpretar curvas dose–resposta e índice terapêutico', 'Explicar mecanismos de agonismo, antagonismo e sinalização', 'Identificar interações farmacocinéticas e farmacodinâmicas', 'Avaliar critérios de segurança e farmacovigilância'],
    'Estudantes de medicina, farmácia, biomedicina e enfermagem em formação Superior.',
    ['Cálculo e interpretação de parâmetros PK/PD', 'Análise de risco-benefício', 'Leitura de bulas e literatura terapêutica', 'Raciocínio sobre interações'],
    'Fisiologia humana e bioquímica básica.',
    'Plano de avaliação terapêutica: para um caso fictício, estimar ajuste posológico por função renal, prever uma interação relevante, definir parâmetros monitoramento e justificar alternativas.',
    BIB_MED,
    [
      m('Princípios farmacocinéticos', 'Estuda o percurso do fármaco pelo organismo ao longo do tempo.', [
        l('Absorção, biodisponibilidade e vias de administração', 40, 'Biodisponibilidade é a fração da dose que alcança a circulação sistêmica na forma ativa, influenciada por via, dissolução, first-pass e propriedades físico-químicas.'),
        l('Distribuição, volume aparente e ligação proteica', 40, 'O volume de distribuição relaciona dose e concentração plasmática; a ligação a albumina e a perfusão tecidual limitam a fração livre disponível para o alvo.'),
        l('Metabolismo: fases I e II e citocromo P450', 45, 'Reações de oxidação, redução e hidrólise seguidas de conjugação aumentam a excreção; polimorfismos e inibição/indução de CYP alteram a exposição sistêmica.'),
        l('Excreção, meia-vida e estado de equilíbrio', 45, 'Depuração e meia-vida determinam o tempo para atingir steady-state (~4 a 5 meias-vidas) e o intervalo de dose necessário para manter concentração terapêutica.')
      ]),
      m('Farmacodinâmica e receptores', 'Analisa como os fármacos produzem efeitos e como sua intensidade é quantificada.', [
        l('Receptores, afinidade e eficácia', 40, 'Agonistas possuem afinidade e eficácia intrínseca; antagonistas têm afinidade sem eficácia, e agonistas parciais produzem efeito máximo inferior ao do agonista completo.'),
        l('Curvas dose–resposta, EC50 e Emax', 40, 'A curva sigmoidal log-dose versus efeito caracteriza potência (EC50) e eficácia (Emax), grandezas independentes que não devem ser confundidas na escolha terapêutica.'),
        l('Antagonismo competitivo, não competitivo e irreversible', 40, 'O antagonista competitivo desloca a curva para a direita sem reduzir Emax; o não competitivo ou irreversível reduz a resposta máxima disponível.'),
        l('Índice terapêutico e margem de segurança', 35, 'A razão entre dose tóxica e dose eficaz expressa a margem terapêutica; fármacos de janela estreita exigem titulação e monitoramento de concentração.')
      ]),
      m('Grandes classes e mecanismos', 'Aplica os princípios gerais a sistemas efetores de uso frequente.', [
        l('Autonômicos: colinérgicos e adrenérgicos', 45, 'A estimulação muscarínica e α/β-adrenérgica reproduz ou modula o tônus autonômico, com efeitos distintos em frequência cardíaca, broncodilatação e secreções.'),
        l('Analgésicos, anti-inflamatórios e acetilsalicílico', 45, 'Inibição de COX-1/COX-2 reduz prostaglandinas e inflamação, mas difere em seletividade, efeito antiagregante e risco gastrintestinal ou cardiovascular.'),
        l('Antimicrobianos e seleção de resistência', 45, 'Inibição de parede, ribossomo, ácido nucleico ou folato exige conjugação com farmacocinética no sítio de infecção e respeito aos esquemas para limitar resistência.'),
        l('Cardiovasculares: diuréticos, IECA e betabloqueadores', 45, 'Cada classe atua sobre um determinante da pressão ou do débito cardíaco, com efeitos compensatórios e contraindicações decorrentes da fisiologia do sistema.')
      ]),
      m('Segurança, interações e farmacovigilância', 'Integra o uso racional ao monitoramento contínuo de riscos.', [
        l('Interações farmacocinéticas e farmacodinâmicas', 40, 'Inibição enzimática, indução, deslocamento proteico e soma de efeitos sobre o mesmo alvo produzem alterações previsíveis de exposição ou de toxicidade.'),
        l('Reações adversas, eventos e causalidade', 40, 'Reações dose-dependentes, idiossincráticas e tardias exigem critérios de imputabilidade (como Naranjo) para distinguir efeito do fármaco de coincidência clínica.'),
        l('Ajuste em populações especiais', 40, 'Insuficiência renal ou hepática, gravidez, infância e senescência alteram depuração e volume de distribuição, exigindo revisão posológica individualizada.'),
        l('Farmacovigilância e leitura crítica de evidência', 35, 'Notificação espontânea, estudos de coorte e ensaios randomizados fornecem níveis distintos de evidência sobre segurança e eficácia no mundo real.')
      ])
    ],
    [
      q('Um antagonista competitivo puro sobre a curva dose–resposta de um agonista produz:', ['Redução do Emax sem deslocamento', 'Deslocamento para a direita sem alterar Emax', 'Aumento da potência', 'Ativação basal do receptor'], 1, 'O aumento da concentração do agonista supera o antagonista competitivo, preservando Emax.'),
      q('A meia-vida de eliminação é o tempo necessário para:', ['Atingir a concentração máxima', 'Reduzir a concentração plasmática à metade', 'Eliminar 100% da dose', 'Dobrar a dose de manutenção'], 1, 'Definição farmacocinética de t½; após 4–5 meias-vidas atinge-se o estado de equilíbrio.'),
      q('Qual consequência é esperada da inibição do CYP3A4 por um fármaco coadministrado?', ['Aceleração do metabolismo de substratos', 'Aumento da exposição de substratos de CYP3A4', 'Redução da ligação a albumina', 'Aumento da excreção renal'], 1, 'A inibição reduz a depuração metabólica e eleva concentrações dos substratos.'),
      q('A eficácia intrínseca de um fármaco corresponde a:', ['A dose necessária para 50% do efeito', 'A capacidade máxima de produzir efeito após ocupar o receptor', 'A fração absorvida após administração oral', 'A meia-vida plasmática'], 1, 'Eficácia (Emax) é a resposta máxima alcançável, distinta de potência (EC50).')
    ]),

  c('patologia-geral', 'Patologia Geral', 'Intermediário', 120,
    'Mecanismos de lesão, adaptação, inflamação, reparo, neoplasia e distúrbios circulatórios.',
    'O curso organiza a linguagem da patologia a partir da célula lesada até as alterações de órgãos e sistemas, articulando morfologia macroscópica e microscópica aos mecanismos moleculares e às consequências funcionais.',
    'Patologia é a disciplina que conecta etiologia a manifestação clínica: sem ela, sinais e exames permanecem desprovidos de mecanismo explicativo.',
    ['Diferenciar adaptações reversíveis de lesão irreversível', 'Descrever padrões de necrose e apoptose', 'Explicar fases e mediadores da inflamação e do reparo', 'Interpretar princípios de neoplasia e classificação tumoral', 'Analisar distúrbios hemodinâmicos e suas consequências'],
    'Estudantes de medicina, biomedicina, farmácia e odontologia.',
    ['Correlação morfologia–mecanismo', 'Leitura de descrições patológicas', 'Encadeamento etiologia-patogênese-manifestação', 'Análise de risco e prognóstico'],
    'Histologia, biologia celular e fisiologia básica.',
    'Dossiê patológico integrado: a partir de uma descrição macro e microscópica fictícia, inferir o mecanismo de lesão, a provável etiologia, as complicações esperadas e os exames que confirmariam a hipótese.',
    BIB_MED,
    [
      m('Adaptação e lesão celular', 'Estabelece o espectro de respostas celulares ao estresse.', [
        l('Causas de lesão e estresse celular', 35, 'Hipóxia, agentes físicos, químicos, infecciosos e imunológicos convergem em poucas vias finais: depleção de ATP, entrada de cálcio, estresse oxidativo e dano de DNA.'),
        l('Hipertrofia, hiperplasia, hipotrofia e metaplasia', 40, 'Adaptações aumentam ou reduzem massa e número celular ou substituem um epitélio por outro mais resistente, sendo reversíveis se o estímulo cessar.'),
        l('Degeneração e acúmulo intracelular', 35, 'Esteatose, hidropisia e depósitos de lipofuscina ou amiloide refletem desequilíbrio entre produção, metabolização e remoção de substâncias.'),
        l('Necrose: tipos e evolução', 45, 'Coagulativa, liquefativa, caseosa, gordurosa e gangrenosa distinguem-se por padrão de proteólise e contexto etiológico, com reabsorção, organização ou calcificação.'),
        l('Apoptose e suas vias de ativação', 40, 'Vias intrínseca (mitocondrial) e extrínseca (receptores de morte) convergem na ativação de caspases, eliminando células sem ruptura de membrana e inflamação.')
      ]),
      m('Inflamação e reparo', 'Analisa a resposta tecidual à agressão e a restauração da integridade.', [
        l('Inflamação aguda: vascular e celular', 45, 'Vasodilatação, aumento de permeabilidade e marginação de neutrófilos produzem rubor, calor, tumor, dor e perda de função em minutos a horas.'),
        l('Mediadores químicos e resolução', 40, 'Histamina, prostaglandinas, leucotrienos, complemento e citocinas coordenam a resposta; lipoxinas e resolvinas promovem a resolução ativa.'),
        l('Inflamação crônica e granuloma', 45, 'Persistência do agente sustenta infiltração mononuclear, destruição tecidual e fibrose; o granuloma epitelioide cerca agentes de difícil eliminação.'),
        l('Regeneração, fibrose e cicatrização', 45, 'A capacidade proliferativa do tecido e a integridade da membrana basal definem regeneração ou reparo por cicatriz colágena com remodelação prolongada.')
      ]),
      m('Distúrbios hemodinâmicos e neoplasia', 'Examina consequências da alteração de fluxo e do crescimento celular desordenado.', [
        l('Congestão, edema e hemorragia', 40, 'Aumento de pressão hidrostática, redução oncótica ou aumento de permeabilidade deslocam líquido para o interstício; extravasamento hemático produz equimoses, hematomas ou petéquias.'),
        l('Isquemia e infarto', 45, 'A redução de perfusão provoca depleção energética reversível ou necrose isquêmica; o padrão coagulativo ou liquefativo depende do tecido e da disponibilidade de colaterais.'),
        l('Trombose, êmbolo e isquemia embólica', 40, 'Lesão endotelial, estase e hipercoagulabilidade (triade de Virchow) formam trombos, cuja fragmentação pode ocluir leito à distância.'),
        l('Neoplasia: hiperplasia, displasia e câncer', 50, 'Alterações genéticas acumuladas conferem crescimento autônomo, invasão e metastase; a progressão de displasia a carcinoma in situ ilustra a perda gradual de controle.')
      ]),
      m('Método patológico e integração clínica', 'Apresenta a prática diagnóstica e a leitura de relatórios.', [
        l('Exame macroscópico e microscópico', 35, 'Descrição de tamanho, cor, consistência e margens orienta a amostragem; a análise microscópica avalia arquitetura, citologia e mitoses em campos selecionados.'),
        l('Imuno-histoquímica e marcadores tumorais', 40, 'Anticorpos contra antígenos específicos auxiliam na determinação de origem tecidual, subtipo e expressão de alvos terapêuticos.'),
        l('Biópsia, citologia e critérios de adequacy', 40, 'Técnica de coleta, fixação e quantidade de material condicionam a confiabilidade; uma amostra não representativa não permite excluir lesão.'),
        l('Síntese diagnóstica e correlação clínico-patológica', 40, 'O laudo integra morfologia, imunoperfil e dados clínicos, distinguindo achados descritivos de conclusões diagnósticas e limitações da amostra.')
      ])
    ],
    [
      q('Qual evento é característico da necrose e ausente na apoptose?', ['Ativação de caspases', 'Ruptura de membrana com extravasamento e inflamação', 'Fragmentação nuclear controlada', 'Conservação do ATP'], 1, 'A necrose libera conteúdo intracelular e desencadeia resposta inflamatória; a apoptose mantém a membrana intacta até a fagocitose.'),
      q('A tríade de Virchow descreve fatores que favorecem:', ['Apoptose', 'Trombose', 'Metaplasia', 'Regeneração óssea'], 1, 'Lesão endotelial, estase sanguínea e hipercoagulabilidade são os três fatores clássicos da trombose.'),
      q('No infarto miocárdico, o tipo predominante de necrose é:', ['Liquefativa', 'Coagulativa', 'Caseosa', 'Gangrenosa úmida'], 1, 'O miocárdio sofre necrose coagulativa isquêmica, com preservação inicial da arquitetura tecidual.'),
      q('Displasia corresponde a:', ['Crescimento ordenado dependente de hormônio', 'Alteração citológica e arquitetural adquirida, potencialmente precursora de neoplasia', 'Aumento do número de células em órgão normal', 'Depósito de cálcio em tecido necrótico'], 1, 'A displasia é uma alteração atípica não invasiva, frequentemente considerada lesão precursora.')
    ]),

  c('bioquimica-clinica', 'Bioquímica Clínica', 'Intermediário', 110,
    'Bases moleculares do metabolismo, enzimas, proteínas plasmáticas e interpretação de marcadores laboratoriais.',
    'O curso conecta reações bioquímicas e regulação metabólica à prática laboratorial: enzimas, proteínas, lipídios, carboidratos, eletrólitos, gases e marcadores de função orgânica são examinados quanto ao método de dosagem e ao significado clínico.',
    'A interpretação responsável de um resultado laboratorial exige conhecer o método analítico, a origem biológica do analito e as condições pré-analíticas que podem alterá-lo.',
    ['Interpretar cinética enzimática e regulação metabólica', 'Explicar o significado de enzimas e proteínas plasmáticas', 'Analisar perfis glicêmico, lipídico e de função renal/hepática', 'Reconhecer interferências pré-analíticas e analíticas', 'Integrar resultados bioquímicos ao contexto fisiopatológico'],
    'Estudantes de biomedicina, farmácia, medicina e tecnologia em laboratório clínico.',
    ['Leitura quantitativa de exames', 'Compreensão de métodos analíticos', 'Controle de qualidade laboratorial', 'Integração metabólica'],
    'Química orgânica e fisiologia humana básica.',
    'Relatório de interpretação laboratorial: analisar um painel fictício de química clínica, identificar padrões coerentes, listar causas pré-analíticas a excluir e formular hipóteses fisiopatológicas ordenadas.',
    BIB_MED,
    [
      m('Proteínas, enzimas e métodos', 'Fundamenta a leitura dos ensaios e da regulação metabólica.', [
        l('Estrutura de proteínas e propriedades físico-químicas', 35, 'Sequência, estruturas secundária, terciária e quaternária determinam carga, solubilidade e atividade; desnaturação altera função sem romper ligações peptídicas.'),
        l('Cinética enzimática e inibição', 45, 'A cinética de Michaelis-Menten relaciona velocidade, Km e Vmax; inibidores competitivos aumentam Km aparente, enquanto não competitivos reduzem Vmax.'),
        l('Espectrofotometria e ensaios enzimáticos', 40, 'A lei de Beer-Lambert vincula absorbância à concentração; reações acopladas permitem quantificar analitos por variação de absorbância ao longo do tempo.'),
        l('Fase pré-analítica e controle de qualidade', 35, 'Jejum, colheita, anticoagulante, temperatura e tempo até processamento afetam resultados; controles internos e externos monitoram exatidão e precisão.')
      ]),
      m('Metabolismo energético e glicídios', 'Examina as vias que sustentam a produção e a regulação de energia.', [
        l('Glicólise, ciclo de Krebs e fosforilação oxidativa', 50, 'Glicólise converte glicose em piruvato no citosol; acetil-CoA oxida no ciclo de Krebs e os elétrons gerados alimentam a cadeia respiratória mitocondrial.'),
        l('Gluconeogênese, glicogenólise e homeostasis glicêmica', 45, 'Fígado e rim produzem glicose a partir de lactato, glicerol e aminoácidos; insulina e glucagon ajustam a alocação entre armazenamento e liberação.'),
        l('Glicemia, hemoglobina glicada e tolerância', 40, 'Glicemia reflete o momento da colheita, enquanto HbA1c integra a exposição média dos últimos dois a três meses, dependendo da sobrevida hemácia.'),
        l('Distúrbios do metabolismo de carboidratos', 40, 'Deficiência de insulina, resistência periférica e defeitos enzimáticos produzem padrões distintos de hiperglicemia, acidose e acumulo de intermediários.')
      ]),
      m('Lipídios, proteínas e função orgânica', 'Articula analitos às funções hepática, renal e cardíaca.', [
        l('Lipoproteínas e perfil lipídico', 45, 'Quilomicrons, VLDL, LDL e HDL transportam triacilgliceróis e colesterol; a interpretação de LDL e HDL considera risco global e não apenas valores isolados.'),
        l('Proteínas plasmáticas e síntese hepática', 40, 'Albumina, transferrina e fatores de coagulação refletem capacidade sintética e estado nutricional, com meias-vidas distintas que afetam a velocidade de variação.'),
        l('Marcadores de lesão hepatocelular e colestase', 45, 'ALT e AST indicam lesão de hepatócitos ou músculo; fosfatase alcalina, GGT e bilirrubinas orientam a diferenciação entre padrão hepatocelular e colestático.'),
        l('Nitrogênio, creatinina e taxa de filtração', 45, 'Ureia depende também de aporte proteico e hidratação; creatinina, ajustada por idade, sexo e massa muscular,para a estimativa da taxa de filtração glomerular.')
      ]),
      m('Eletrólitos, gases e integração', 'Completa o painel bioquímico de rotina e a síntese diagnóstica.', [
        l('Sódio, potássio, cloreto e cálcio', 45, 'Sódio reflete sobretudo o balanço hídrico relativo; potássio é determinante da excitabilidade cardíaca, e cálcio ionizado é a fração metabolicamente ativa.'),
        l('Gasometria, pH e distúrbios ácido-base', 50, 'PaCO2 representa o componente respiratório e bicarbonate o metabólico; a avaliação sistemática de pH, CO2 e HCO3- classifica acidoses e alcaloses e identifica compensação.'),
        l('Marcadores cardíacos e inflamatórios', 40, 'Troponinas refletem necrose miocárdica com cinética de liberação e depuração definidas; proteína C reativa é marcador inespecífico de inflamação aguda.'),
        l('Integração de painéis e raciocínio laboratorial', 40, 'A leitura conjunta de eletrólitos, função renal, gasometria e enzimas permite distinguir causas primárias de alterações compensatórias e orientar confirmação.')
      ])
    ],
    [
      q('Um inibidor competitivo de enzima altera qual parâmetro da cinética de Michaelis-Menten?', ['Reduz Vmax e mantém Km', 'Aumenta Km aparente e mantém Vmax', 'Aumenta ambos', 'Não altera nenhum'], 1, 'A competitividade é superada por aumento de substrato, recuperando Vmax com maior Km aparente.'),
      q('Qual marcador reflete a glicemia média aproximada dos últimos 2 a 3 meses?', ['Glicemia em jejum', 'Hemoglobina glicada (HbA1c)', 'Insulina basal', 'Lactato'], 1, 'A glicação irreversível da hemoglobina acumula-se ao longo da vida média das hemácias.'),
      q('Elevação isolada de ALT com bilirrubina e fosfatase alcalina normais sugere prioritariamente:', ['Colestase biliar', 'Lesão hepatocelular', 'Hemólise', 'Insuficiência renal'], 1, 'ALT é mais específica de hepatócito; o padrão sem alteração de colestase aponta lesão hepatocelular.'),
      q('Na gasometria, um pH baixo com PaCO2 elevada caracteriza:', ['Alcalose metabólica', 'Acidose respiratória', 'Acidose metabólica compensada', 'Alcalose respiratória'], 1, 'CO2 dissolvido gera ácido carbônico; sua retenção reduz o pH, definindo acidose respiratória.')
    ]),

  c('neurociencias', 'Neurociências', 'Intermediário', 130,
    'Biologia do sistema nervoso: neuroanatomia, eletrofisiologia, neuroquímica, cognição e bases de transtornos.',
    'O curso integra escalas de análise — molecular, celular, de circuitos e comportamental — para explicar como o sistema nervoso processa informação, controla o corpo e sustenta funções cognitivas e afetivas.',
    'Neurociência é um campo interdisciplinar que exige articular evidência de imagem, eletrofisiologia, anatomia e psicologia sem reducionismo.',
    ['Descrever a organização anatômica e funcional do SNC', 'Explicar potencial de ação, sinapses e plasticidade', 'Relacionar neuromediadores a circuitos e comportamentos', 'Interpretar princípios de neuroimagem e lesão focal', 'Avaliar modelos de cognição e de transtornos neuropsiquiátricos'],
    'Estudantes de medicina, psicologia, biomedicina, fonoaudiologia e ciências cognitivas.',
    ['Integração multiescala', 'Leitura de circuitos neurais', 'Interpretação de evidência de neuroimagem', 'Raciocínio mecanístico sobre comportamento'],
    'Biologia celular e fisiologia geral.',
    'Estudo de circuito: escolher uma função (por exemplo, controle motor ou memória de trabalho), mapear suas principais estruturas, vias e neuromediadores e discutir como uma lesão focal alteraria o desempenho.',
    BIB_MED,
    [
      m('Células e sinalização neural', 'Estabelece os mecanismos celulares da computação neural.', [
        l('Neurônios, glia e arquitetura de circuitos', 40, 'Neurônios recebem, integram e transmitem sinais por dendritos e axônios, enquanto astrócitos, oligodendrócitos e microglia sustentam metabolismo, mielina e defesa.'),
        l('Potencial de ação e propagação axonal', 40, 'Canais de sódio e potássio dependentes de voltagem regeneram o sinal ao longo do axônio; a mielinização permite condução saltatória e maior velocidade.'),
        l('Sinapses químicas e elétricas', 45, 'Na sinapse química, chegada de Ca2+ dispara liberação vesicular de neurotransmissor, cuja ligação a receptores pós-sinápticos gera potenciais excitatórios ou inibitórios.'),
        l('Neurotransmissores e receptores', 45, 'Glutamato e GABA são os principais mediadores excitatório e inibitório; dopamina, serotonina, acetilcolina e noradrenalina modulam circuitos por receptores metabotrópicos.')
      ]),
      m('Organização do sistema nervoso', 'Percorre estruturas centrais e periféricas e suas vias.', [
        l('Medula, tronco e vias ascendentes/descendentes', 45, 'A medula integra reflexos e conduz vias sensitivas e motoras; o tronco encefálico abriga núcleos autonômicos que regulam respiração, frequência cardíaca e vigília.'),
        l('Córtex cerebral, lobos e áreas funcionais', 45, 'Lobos frontal, parietal, temporal e occipital organizam funções executivas, somatossensação, linguagem, memória e visão em redes distribuídas e hierárquicas.'),
        l('Gânglios da base e cerebelo', 45, 'Gânglios da base selecionam e iniciam programas motores via circuitos de retroalimentação; o cerebelo ajusta precisão, coordenação e aprendizado motor preditivo.'),
        l('Sistema nervoso autônomo e entérico', 40, 'Simpático, parassimpático e plexos entéricos regulam órgãos internos em interação com o eixo hipotálamo-pituitária-adrenal e o estado emocional.')
      ]),
      m('Plasticidade, cognição e emoção', 'Conecta mecanismos sinápticos a funções psicológicas.', [
        l('Potenciação de longo prazo e aprendizado', 45, 'Ativação repetida e coincidente fortalece sinapses por mecanismos dependentes de NMDA e Ca2+, modelo celular de plasticidade associativa e memória.'),
        l('Atenção, memória de trabalho e funções executivas', 45, 'Redes frontoparietais mantêm e manipulam informação temporariamente, inibindo respostas automáticas e orientando comportamento dirigido a objetivos.'),
        l('Amígdala, hipocampo e processamento emocional', 45, 'A amígdala avalia relevância emocional e modula consolidação de memórias; o hipocampo codifica contextos espaciais e episódicos em diálogo com o córtex.'),
        l('Linguagem e lateralização', 40, 'Áreas de Broca e Wernicke, conectadas pelo fascículo arqueado, sustentam produção e compreensão, com participação de redes bilaterais e neuroplasticidade.')
      ]),
      m('Métodos e bases de transtornos', 'Introduz instrumentos de investigação e modelos de disfunção.', [
        l('Eletroencefalografia e potenciais evocados', 40, 'EEG regula atividade elétrica cortical com alta resolução temporal baixa espacial; potenciais evocados isolam respostas tempo-bloqueadas a estímulos específicos.'),
        l('Ressonância funcional e conectividade', 45, 'BOLD estima variação hemodinâmica associada à atividade neuronal; a análise de conectividade examina coordenação entre regiões, com cuidado quanto a inferências causais.'),
        l('Lesões focais e neuropsicologia', 40, 'Estudo de pacientes com lesões delimitadas permite testar a contribuição de regiões específicas, exigindo atenção à preservação de redes e à compensação.'),
        l('Modelos neurobiológicos de transtornos', 45, 'Depressão, ansiedade, epilepsia e doenças neurodegenerativas envolvem disfunção de circuitos e neuromediadores, explicada por modelos integrados e não por uma única causa.')
      ])
    ],
    [
      q('Qual divisor iônico inicia a liberação vesicular de neurotransmissor na sinapse química?', ['Na+', 'K+', 'Ca2+', 'Cl-'], 2, 'A chegada do potencial de ação abre canais de Ca2+ dependentes de voltagem no terminal pré-sináptico.'),
      q('O receptor NMDA é particularmente importante na potenciação de longo prazo porque:', ['É um canal de cloreto inibitório', 'Permite entrada de Ca2+ quando despolarizado e ligado a glutamato', 'Bomba sódio para fora da célula', 'Sintetiza mielina'], 1, 'O bloqueio por Mg2+ é removido pela despolarização, permitindo fluxo de Ca2+ que aciona cascatas plásticas.'),
      q('A condução saltatória em axônios mielinizados depende de:', ['Aumento do diâmetro do dendrito', 'Concentração de canais de Na+ nos nós de Ranvier', 'Ausência de potenciais de ação', 'Ligação de GABA à mielina'], 1, 'A regeneração do potencial de ação ocorre nos nós de Ranvier, entre segmentos mielinizados isolantes.'),
      q('Qual estrutura é central à codificação de contextos episódicos e espaciais?', ['Cerebelo', 'Hipocampo', 'Tronco encefálico', 'Núcleo caudado'], 1, 'O hipocampo participa da formação de memórias declarativas e representa mapas espaciais e contextuais.')
    ]),

  c('saude-publica', 'Saúde Pública', 'Intermediário', 105,
    'Organização dos sistemas de saúde, promoção, vigilância, planejamento e políticas públicas baseadas em evidências.',
    'O curso examina a saúde como fenômeno coletivo e direito social, abordando modelos de atenção, determinantes sociais, vigilância epidemiológica, avaliação de serviços e formulação de políticas.',
    'Formar profissionais capazes de ler indicadores populacionais e propor intervenções efetivas é condição para reduzir desigualdades e melhorar a qualidade da atenção.',
    ['Analisar determinantes sociais e desigualdades em saúde', 'Interpretar indicadores e sistemas de informação em saúde', 'Descrever modelos de organização da atenção', 'Planejar ações de promoção, prevenção e vigilância', 'Avaliar políticas e programas com critérios epidemiológicos'],
    'Profissionais e estudantes de saúde, gestores públicos e interessados em políticas sociais.',
    ['Leitura de indicadores populacionais', 'Planejamento de intervenções coletivas', 'Avaliação de serviços e políticas', 'Comunicação em saúde'],
    'Noções de epidemiologia e biologia humana.',
    'Plano de intervenção comunitária: diagnosticar um agravo em uma população fictícia com base em indicadores, definir prioridades, propor ações intersetoriais e indicadores de avaliação.',
    BIB_MED,
    [
      m('Conceitos e determinantes da saúde', 'Define o objeto da saúde coletiva e seus determinantes.', [
        l('Evolução do conceito de saúde e promoção', 35, 'A saúde deixou de ser definida apenas como ausência de doença para abranger condições físicas, mentais e sociais, com foco em promoção de recursos e autonomia.'),
        l('Determinantes sociais e equidade', 40, 'Renda, escolaridade, saneamento, trabalho e acesso a serviços distribuem riscos de modo desigual; equidade exige atenção diferenciada a quem apresenta maior vulnerabilidade.'),
        l('Carga de doença e transição epidemiológica', 40, 'A composição de mortalidade e morbidade desloca-se de agravos infecciosos para doenças crônicas e lesões, alterando a demanda por serviços e o perfil de vigilância.'),
        l('Participação social e controle comunitário', 30, 'Conselhos, conferências e organizações comunitárias aportam conhecimento local e fortalecem a legitimidade e a efetividade das decisões em saúde.')
      ]),
      m('Sistemas e modelos de atenção', 'Analisa a organização institucional da assistência.', [
        l('Atenção primária e coordenação do cuidado', 45, 'A atenção primária resolve a maior parte das demandas, coordena encaminhamentos e mantém vínculo longitudinal, reduzindo internações evitáveis e fragmentação.'),
        l('Redes de atenção e níveis de complexidade', 40, 'Serviços especializados, hospitalares e de urgência articulam-se em redes regionalizadas, cuja eficiência depende de fluxos de referência e contra-referência.'),
        l('Vigilância em saúde e sistemas de informação', 45, 'Notificação compulsória, vigilância sanitária, ambiental e epidemiológica alimentam bancos de dados que orientam detecção precoce e resposta rápida.'),
        l('Qualidade, segurança do paciente e avaliação', 40, 'Indicadores de estrutura, processo e resultado, auditoria e protocolos clínicos permitem monitorar acesso, efetividade e eventos adversos.')
      ]),
      m('Promoção, prevenção e educação em saúde', 'Estuda estratégias de mudança de risco e de fortalecimento de recursos.', [
        l('Prevenção primária, secundária e terciária', 35, 'Vacinação e controle de exposições evitam a doença; rastreamento detecta casos iniciais; reabilitação e cuidado continuado reduzem complicações.'),
        l('Educação em saúde e alfabetização em saúde', 40, 'Informação compreensível e participativa amplia a capacidade de decidir sobre cuidado, adesão e uso adequado de serviços, especialmente em grupos vulneráveis.'),
        l('Comunicação de risco e enfrentamento de surtos', 40, 'Mensagens claras, tempestivas e coerentes entre autoridades reduzem pânico e desinformação, exigindo transparência sobre incertezas e canais de escuta.'),
        l('Intersetorialidade e políticas urbanas', 35, 'Saneamento, moradia, transporte e educação afetam a saúde tanto quanto serviços clínicos, exigindo articulação entre setores e metas compartilhadas.')
      ]),
      m('Planejamento e gestão de políticas', 'Integra diagnóstico, priorização e avaliação.', [
        l('Diagnóstico situacional e definição de prioridades', 40, 'Análise de indicadores, demanda e capacidade instalada fundamenta a escolha de problemas pela magnitude, gravidade, factibilidade e equidade.'),
        l('Programação, orçamento e alocação de recursos', 40, 'Metas quantificadas, cronograma e estimativa de custos conectam o plano ao orçamento e tornam possível o acompanhamento territorial.'),
        l('Monitoramento e avaliação de impacto', 40, 'Indicadores de processo e de resultado, com linha de base e populacão de referência, distinguem execução de efetividade real da intervenção.'),
        l('Ética, direitos e racionamento justo', 35, 'Decisões sobre acesso e prioridade devem ser transparentes, não discriminatórias e justificadas por critérios clínicos e de equidade amplamente debatidos.')
      ])
    ],
    [
      q('Qual nível de prevenção corresponde ao rastreamento de doença em fase assintomática?', ['Primária', 'Secundária', 'Terciária', 'Quaternária'], 1, 'A prevenção secundária busca diagnóstico e tratamento precoces para reduzir progressão e complicações.'),
      q('Um dos principais papéis da atenção primária na organização de um sistema de saúde é:', ['Realizar todos os procedimentos de alta complexidade', 'Coordenar o cuidado, manter vínculo e resolver a maior parte das demandas', 'Substituir a vigilância epidemiológica', 'Centralizar apenas internações'], 1, 'A coordenação do cuidado e a resolutividade na porta de entrada são funções centrais da atenção primária.'),
      q('A transição epidemiológica caracteriza-se tipicamente por:', ['Aumento absoluto de doenças infecciosas e queda de crônicas', 'Mudança no perfil de morbidade e mortalidade com maior peso de doenças crônicas', 'Desaparecimento de desigualdades', 'Redução da expectativa de vida'], 1, 'Com o envelhecimento e mudanças de estilo de vida, doenças crônicas não transmissíveis ganham peso relativo.'),
      q('Qual indicador mede a proporção de pessoas que procuram serviço e conseguem obter a atenção necessária?', ['Acesso efetivo / cobertura', 'Taxa de letalidade', 'Risco relativo', 'Prevalência instantânea'], 0, 'Cobertura e acesso efetivo avaliam a capacidade do sistema de responder à demanda da população.')
    ]),

  c('epidemiologia', 'Epidemiologia', 'Intermediário', 110,
    'Medidas de frequência e associação, desenhos de estudo, vieses, causalidade e aplicação à prática baseada em evidências.',
    'O curso oferece o arcabouço metodológico para quantificar a distribuição de agravos em populações e testar hipóteses sobre seus determinantes, com exercícios de cálculo e interpretação crítica de artigos.',
    'Epidemiologia é a base quantitativa da saúde pública e da medicina baseada em evidências; sem domínio de desenho e viés, conclusões aparentemente sólidas podem ser artefatos de amostragem.',
    ['Calcular e interpretar incidência, prevalência e mortalidade', 'Selecionar o desenho adequado a uma pergunta de pesquisa', 'Calcular risco relativo, razão de chances e medidas de impacto', 'Identificar vieses, confusão e modificação de efeito', 'Aplicar critérios de causalidade e avaliar qualidade de evidência'],
    'Estudantes de saúde coletiva, medicina, enfermagem, biostatística e pesquisadores iniciantes.',
    ['Quantificação de risco', 'Crítica metodológica de estudos', 'Cálculo de medidas epidemiológicas', 'Interpretação deIntervalos de confiança'],
    'Noções de matemática e estatística descritiva.',
    'Análise crítica de artigo: selecionar um estudo epidemiológico real, extrair medidas de associação e intervalos de confiança, avaliar vieses e ameaças à validade e formular conclusão cautious.',
    BIB_MED,
    [
      m('Medidas de frequência e distribuição', 'Estabelece como descrever agravos em populações.', [
        l('População, amostra e unidades de observação', 30, 'A definição precisa da população de referência, do período e da unidade (pessoa, exame ou episódio) determina a validade de qualquer medida posterior.'),
        l('Incidência, taxa e risco', 45, 'Incidência conta casos novos em população em risco durante intervalo definido; a densidade de incidência incorpora pessoa-tempo quando o seguimento é desigual.'),
        l('Prevalência e sua relação com incidência e duração', 40, 'Prevalência mede casos existentes em dado momento ou período e depende tanto da incidência quanto da duração da condição, não sendo medida de risco.'),
        l('Mortalidade, letalidade e anos de vida perdidos', 40, 'Taxa de mortalidade refere-se à população; letalidade é a proporção de casos que evoluem a óbito; indicadores sintéticos combinam morte e incapacidade.')
      ]),
      m('Desenhos de estudo', 'Apresenta as estratégias de investigação e suas forças e limites.', [
        l('Estudos descritivos: ecológicos, transversais e séries de casos', 40, 'Descrevem padrões por pessoa, tempo e lugar e geram hipóteses, mas não estabelecem sequência temporal nem controle adequado de confusão.'),
        l('Estudos de coorte', 45, 'Partem da exposição e acompanham desfechos no tempo, permitindo estimar incidência e risco relativo; são adequados a exposições raras e desfechos comuns.'),
        l('Estudos caso-controle', 45, 'Partem do desfecho e reconstruem exposição pretérita, estimando razão de chances; eficientes para desfechos raros e doenças de longa latência.'),
        l('Ensaios clínicos randomizados e revisões sistemáticas', 50, 'A randomização equilibra confundidores conhecidos e desconhecidos; revisões sistemáticas com metanálise sintetizam evidência sob critérios explícitos e reprodutíveis.')
      ]),
      m('Medidas de associação e impacto', 'Quantifica a força e a relevância de associações observadas.', [
        l('Tabela 2×2, risco relativo e razão de chances', 45, 'A montagem correta da tabela define expostos e desfechados; RR e OR comparam riscos ou chances, com interpretação distinta em coortes e caso-controle.'),
        l('Risco absoluto, redução de risco e NNT', 40, 'Diferença de risco e número necessário para tratar traduzem efeito relativo em impacto clínico absoluto, essencial para decisão informada.'),
        l('Intervalos de confiança e poder estatístico', 45, 'O intervalo expressa imprecisão amostral; largura depende de variabilidade e tamanho amostral, e um intervalo que inclui o valor nulo não afirma ausência de efeito.'),
        l('Sensibilidade, especificidade e valores preditivos', 45, 'Desempenho de um teste depende do ponto de corte e da prevalência da condição na população testada, afetando o valor preditivo positivo e negativo.')
      ]),
      m('Vieses, confusão e causalidade', 'Desenvolve o julgamento crítico sobre inferências.', [
        l('Vieses de seleção, informação e perda de seguimento', 45, 'Seleção distorcida, recordação diferencial e perdas não aleatórias podem criar ou mascarar associações, exigindo análise de sensibilidade e desenho cuidadoso.'),
        l('Confusão e controle: estratificação e ajuste', 45, 'Um confundidor associa-se à exposição e ao desfecho sem ser intermediário; estratificação, padronização e modelos multivariáveis estimam efeito ajustado.'),
        l('Modificação de efeito e interação', 35, 'Quando a magnitude da associação difere entre subgrupos, a análise estratificada é mais informativa do que um único estimador médio.'),
        l('Critérios de causalidade e evidência triangulada', 40, 'Temporalidade, força, consistência, plausibilidade biológica e dose–resposta orientam o juízo, combinando desenhos observacionais e experimentais quando ético e viável.')
      ])
    ],
    [
      q('Qual medida epidemiológica corresponde ao número de casos novos em uma população em risco durante um período?', ['Prevalência', 'Incidência', 'Letalidade', 'Razão de chances'], 1, 'Incidência quantifica ocorrência de casos novos e é a base do risco de contrair a condição.'),
      q('Em um estudo caso-controle, qual medida de associação é estimada diretamente?', ['Risco relativo', 'Razão de chances (OR)', 'Incidência acumulada', 'Risco atribuível populacional'], 1, 'Como os casos e controles são selecionados a partir do desfecho, estima-se a razão de chances de exposição.'),
      q('Um confundidor é uma variável que:', ['Está no caminho causal entre exposição e desfecho', 'Associa-se à exposição e ao desfecho, distorcendo a estimativa sem ser intermediária', 'É sempre desconhecida', 'Aumenta a sensibilidade do teste'], 1, 'O ajuste de confundidores é necessário porque eles criam associação espúria ou mascaração do efeito real.'),
      q('O valor preditivo positivo de um teste diagnóstico depende diretamente de:', ['Apenas da sensibilidade', 'Da especificidade e da prevalência da condição na população testada', 'Apenas do tamanho da amostra', 'Da taxa de incidência futura'], 1, 'Mesmo com boa sensibilidade e especificidade, baixa prevalência reduz a proporção de positivos verdadeiros entre todos os positivos.')
    ]),

  c('fundamentos-de-enfermagem', 'Fundamentos de Enfermagem', 'Básico', 80,
    'Base científica do cuidado de enfermagem: processo de enfermagem, sinais vitais, higiene, segurança e comunicação.',
    'O curso apresenta o núcleo conceitual e prático da assistência de enfermagem, estruturado no processo de enfermagem (avaliação, diagnóstico, planejamento, implementação e avaliação) e nos cuidados fundamentais à pessoa, à família e à comunidade.',
    'A enfermagem é a profissão que mais se aproxima do paciente ao longo do cuidado; rigor na observação, na documentação e na comunicação é determinante da segurança assistencial.',
    ['Aplicar o processo de enfermagem a casos clínicos', 'Mensurar e interpretar sinais vitais com técnica padronizada', 'Implementar cuidados de higiene, conforto e mobilização segura', 'Reconhecer riscos de queda, lesão por pressão e infecção', 'Registrar e comunicar informações clínicas de forma estruturada'],
    'Estudantes de enfermagem, técnicos em formação e cuidadores em capacitação institucional.',
    ['Observação clínica sistemática', 'Documentação e comunicação SBAR', 'Aplicação de protocolos de segurança', 'Cuidado centrado na pessoa'],
    'Noções de anatomia e fisiologia humanas.',
    'Plano de cuidados: a partir de um caso fictício de internação, elaborar avaliação, diagnósticos de enfermagem, intervenções prioritárias, critérios de avaliação e checklist de segurança.',
    BIB_MED,
    [
      m('Fundamentos e processo de enfermagem', 'Apresenta o método de organização do cuidado.', [
        l('História, papel e ética da enfermagem', 30, 'A enfermagem combina conhecimento científico, cuidado e defesa do paciente, orientada por princípios de autonomia, beneficência, não maleficência e justiça.'),
        l('Avaliação clínica e coleta de dados', 40, 'Anamnese, exame físico e fontes secundárias compõem um banco de dados estruturado, cuja completude condiciona todos os passos seguintes do cuidado.'),
        l('Diagnósticos de enfermagem e planejamento', 40, 'O diagnóstico descreve a resposta humana à condição de saúde; metas mensuráveis e intervenções priorizadas convertem o diagnóstico em plano executável.'),
        l('Implementação, avaliação e documentação', 35, 'Registros oportunos, objetivos e legíveis garantem continuidade entre turnos e permitem julgar se as intervenções produziram o efeito esperado.')
      ]),
      m('Sinais vitais e semiologia básica', 'Treina a medição e a interpretação de parâmetros fundamentais.', [
        l('Temperatura, pulso e pressão arterial', 45, 'Técnica de aferição, posicionamento, tamanho do manguito e repouso prévio afetam a leitura; a interpretação considera idade, estado geral e tendência serial.'),
        l('Frequência respiratória, saturação e dor', 45, 'Observação da mecânica ventilatória, oximetria e escalas de dor validadas complementam os sinais vitais na detecção precoce de deterioration.'),
        l('Balanço hídrico e peso corporal', 35, 'Registro rigoroso de ingressos e débitos e variações de peso em curto prazo antecipa sobrecarga ou déficit de volume com elevada sensibilidade.'),
        l('Comunicação estruturada e passagem de turno', 35, 'O instrumento SBAR (Situação, Background, Avaliação, Recomendação) reduz omissões e ambiguidades na comunicação entre profissionais.')
      ]),
      m('Cuidados fundamentais e segurança', 'Detalha intervenções de baixa complexidade e alta relevância.', [
        l('Higiene pessoal, banho e cuidados bucais', 35, 'Cuidados de higiene preservam integridade da pele e mucosas, previnem infecções e contribuem para conforto e dignidade, respeitando preferências e limitações.'),
        l('Mobilização, posicionamento e prevenção de lesão por pressão', 45, 'Avaliação de risco, mudança periódica de decúbito, superfícies de alívio e cuidado com pontos de apoio reduzem ischemic e lesões cutâneas.'),
        l('Prevenção de quedas e contenções', 35, 'Avaliação de risco, orientação ambiental, calçado adequado e acompanhamento reduzem eventos adversos; contenção exige prescrição, monitoramento e mínimo tempo necessário.'),
        l('Segurança de medicação e/assepse', 45, 'Conferência de prescrição, identificação do paciente, princípios de cinco certos e técnica asséptica são barreiras essenciais contra erros e infecções.')
      ]),
      m('Assistência em situações específicas', 'Aplica os fundamentos a contextos assistenciais correntes.', [
        l('Acolhimento, entrevista e relação terapêutica', 35, 'Escuta ativa, linguagem acessível e respeito à autonomia estabelecem vínculo e favorecem adesão ao plano terapêutico.'),
        l('Cuidado à pessoa com dor e desconforto', 35, 'Avaliação multidimensional, intervenções farmacológicas e não farmacológicas e reavaliação sistemática orientam o manejo humanizado da dor.'),
        l('Preparo para exames e procedimentos', 35, 'Orientação, jejum quando indicado, verificação de identidade e monitoramento durante e após o procedimento reduzem ansiedade e complicações.'),
        l('Cuidado paliativo e comunicação de más notícias', 40, 'Controle de sintomas, presença e comunicação honesta e compassiva preservam qualidade de vida e dignidade em situações de doença avançada.')
      ])
    ],
    [
      q('Qual sequência caracteriza o processo de enfermagem?', ['Diagnóstico → tratamento → alta', 'Avaliação → diagnóstico → planejamento → implementação → avaliação', 'Prescrição → execução → registro', 'Triagem → internação → medicação'], 1, 'O processo de enfermagem é cíclico e retroalimentado pela avaliação dos resultados.'),
      q('Ao comunicar uma alteração aguda de sinais vitais à equipe médica, qual ferramenta organiza a mensagem de forma segura?', ['SBAR', 'SOAP apostilado', 'Checklist de Turno', 'Escala de Braden'], 0, 'SBAR padroniza Situação, Background, Avaliação e Recomendação, reduzindo perda de informação crítica.'),
      q('A técnica correta de aferição da pressão arterial inclui:', ['Manguito de qualquer tamanho, braço apoiado ou não', 'Repouso prévio, braço ao nível do coração e manguito compatível com a circunferência', 'Leitura imediata após caminhada', 'Pulso radial auscultado sem estetoscópio'], 1, 'Tamanho inadequado do manguito e posicionamento incorreto produzem erros sistemáticos de leitura.'),
      q('A escala de Braden é utilizada para avaliar risco de:', ['Queda', 'Lesão por pressão', 'Dor aguda', 'Desidratação'], 1, 'Braden pontua mobilidade, atividade, percepção sensorial, umidade, nutrição e atrito/ cisalhamento.')
    ]),

  c('primeiros-socorros', 'Primeiros Socorros', 'Introdutório', 30,
    'Reconhecimento de emergências, avaliação primária, RCP, controle de hemorragias e imobilização até a chegada de socorro especializado.',
    'Curso de formação inicial em atendimento pré-hospitalar leigo e semiprofissional, baseado em protocolos internacionais reconhecidos de reanimação e controle de emergências que ameaçam a vida.',
    'A ação nas primeiras minutos de uma emergência pode preservar vida e reduzir sequelas; o curso enfatiza segurança do socorrista, reconhecimento precoce e acionamento imediato do serviço de emergência.',
    ['Avaliar cena, segurança e nível de consciência', 'Acionar corretamente o serviço de emergência', 'Executar RCP e utilizar DEA em parada cardiorrespiratória', 'Controlar hemorragias e manejar obstrução de via aérea', 'Imobilizar suspeitas de lesão traumática sem agravar danos'],
    'Leigos responsáveis, profissionais de segurança, educadores, monitores e equipes de atendimento que desejam formação inicial em emergências.',
    ['Avaliação primária estruturada', 'Execução de manobras de reanimação', 'Controle de sangramento e via aérea', 'Tomada de decisão sob pressão'],
    'Nenhum pré-requisito formal. Não substitui certificação profissional de socorrista ou formação médica.',
    'Simulação de cenário: avaliar uma cena de acidente com múltiplas vítimas, priorizar atendimentos, executar sequência de avaliação e comunicar informações ao serviço de emergência.',
    ['American Heart Association. Heartsaver First Aid CPR AED. AHA, 2020.', 'International Liaison Committee on Resuscitation (ILCOR). Consensus on Science and Treatment Recommendations.', 'Ministério da Saúde. Protocolos de Atendimento Pré-Hospitalar.'],
    [
      m('Reconhecimento e segurança', 'Estabelece os primeiros passos diante de uma emergência.', [
        l('Segurança da cena e acionamento do socorro', 20, 'Antes de intervir, verificar riscos para o socorrista e a vítima, isolar perigos e ligar para o serviço de emergência informando local, número de vítimas e estado.'),
        l('Avaliação primária: consciência, via aérea, respiração e circulação', 25, 'A sequência ABCDE identifica rapidamente ameaças imediatas à vida, priorizando via aérea permeável, ventilação adequada e perfusão efetiva.'),
        l('Posicionamento e avaliação secundária', 20, 'Após estabilizar funções vitais, examinar cabeça aos pés, perguntar sintomas e histórico, e monitorar alterações sem movimentação desnecessária em suspeita de trauma.'),
        l('Limites legais, consentimento e documentação', 15, 'Em situação de emergência, o socorro visa preservar vida e reduzir dano; identificar-se, respeitar recusa consciente e registrar o ocorrido.')
      ]),
      m('Parada cardiorrespiratória e reanimação', 'Detalha a resposta à emergência mais crítica.', [
        l('Reconhecimento de parada e acionamento imediato', 20, 'Vítima inconsciente sem respiração normal ou com apenas gasping exige acionamento imediato do serviço de emergência e início de compressões torácicas.'),
        l('Compressões torácicas de alta qualidade', 30, 'Compressões no centro do tórax, profundidade de 5 a 6 cm, frequência de 100 a 120 por minuto, reexpansão completa e interrupções mínimas mantêm perfusão coronariana.'),
        l('Desfibrilador automático externo (DEA)', 25, 'O DEA analisa o ritmo e orienta choque apenas em fibrilação ventricular ou taquicardia ventricular sem pulso, retomando compressões imediatamente após o choque.'),
        l('RCP em crianças, lactentes e situações especiais', 25, 'Profundidade e relação compressão-ventilação variam com a idade; em lactentes utilizam-se dois dedos ou dois polegares e considera-se obstrução de via aérea como causa frequente.')
      ]),
      m('Via aérea, hemorragias e choque', 'Aborda as demais causas evitáveis de deterioração aguda.', [
        l('Obstrução total e parcial de via aérea', 25, 'Reconhecer sinal universal de asfixia e aplicar manobras de desobstrução adequadas à idade, sem tentar retirar corpo estranho às cegas.'),
        l('Controle de hemorragias externas', 25, 'Pressão direta contínua sobre o sangramento, curativo compressivo e, quando necessário, torniquete proximal registrando o horário de aplicação.'),
        l('Reconhecimento e manejo inicial do choque', 25, 'Palidez, sudorese, taquicardia e confusão sugerem hipoperfusão; deitar a vítima, controlar sangramento, manter aquecimento e acelerar transporte.'),
        l('Queimaduras e exposição a substâncias', 25, 'Resfriar queimaduras térmicas com água corrente fresca sem aplicar gelo ou pomadas; em exposição química, remover roupas contaminadas e lavar abundantemente.')
      ]),
      m('Traumas, imobilização e transporte', 'Ensina a proteção de vítimas de acidentes.', [
        l('Suspeita de lesão de coluna e imobilização', 25, 'Manter alinhamento da cabeça, pescoço e tronco e evitar movimentação até que profissionais especializados realizem avaliação e imobilização adequada.'),
        l('Fraturas, luxações e ferimentos', 20, 'Imobilizar o membro na posição encontrada, proteger extremidades, não tentar realinhar ossos expostos e cobrir feridas com curativo limpo.'),
        l('Traumatismo cranioencefálico e convulsões', 20, 'Monitorar consciência e vômitos, proteger a cabeça e, durante convulsão, afastar objetos perigosos sem introduzir nada na boca da vítima.'),
        l('Triagem inicial em incidentes com múltiplas vítimas', 25, 'Aplicar critérios simples de prioridade (respiração, sangramento grave, consciência e capacidade de locomoção) e comunicar a situação ao comando de socorro.')
      ])
    ],
    [
      q('Qual é a frequência recomendada de compressões torácicas na RCP de adultos?', ['60 a 80 por minuto', '100 a 120 por minuto', '140 a 160 por minuto', 'O mais rápido possível'], 1, 'Protocolos internacionais recomendam 100 a 120 compressões/min com profundidade de 5 a 6 cm.'),
      q('Diante de vítima inconsciente que apresenta apenas gasping ocasional, a conduta correta é:', ['Aguardar respiração normal', 'Iniciar RCP imediatamente e acionar o DEA', 'Aplicar apenas manobra de Heimlich', 'Deitar de lado e observar'], 1, 'Gasping não é respiração normal e indica parada cardiorrespiratória.'),
      q('Em caso de hemorragia externa grave, a primeira medida é:', ['Aplicar torniquete imediatamente em todos os casos', 'Pressão direta contínua sobre o local do sangramento', 'Elevar o membro sem comprimir', 'Lavar o ferimento com água'], 1, 'A pressão direta é a primeira linha; torniquete é reservado a sangramento não controlado.'),
      q('Durante uma convulsão, o socorrista deve:', ['Segurar os membros da vítima', 'Colocar um objeto na boca para evitar mordedura', 'Proteger a cabeça e afastar objetos perigosos', 'Administrar água ao final'], 2, 'Conter movimentos ou inserir objetos causa lesões; basta proteger o ambiente e cronometrar.')
    ]),

  c('genetica-humana', 'Genética Humana', 'Intermediário', 100,
    'Herança mendeliana e não mendeliana, citogenética, molecular, counseling e bases genéticas de doenças.',
    'O curso percorre os níveis de análise genética — cromossomos, genes, mecanismos moleculares e padrões de transmissão familiar — articulando-os à interpretação de pedigrees, testes e aconselhamento genético responsável.',
    'A genética humana atravessa todas as áreas da biomedicina e exige rigor conceitual para evitar determinismo simplista e interpretações éticas inadequadas de informações genéticas.',
    ['Construir e interpretar pedigrees e estimar riscos de recorrência', 'Distinguir padrões de herança mendeliana e não mendeliana', 'Interpretar cariótipos e alterações cromossômicas', 'Explicar mutações, expressividade, penetrância e epigenética', 'Aplicar princípios de aconselhamento genético e ética'],
    'Estudantes de biomedicina, medicina, biologia, farmácia e profissionais de saúde voltados ao cuidado genético.',
    ['Análise de pedigree e probabilidade', 'Interpretação de citogenética e sequenciamento', 'Raciocínio sobre penetrância e heterogeneidade', 'Comunicação ética de risco genético'],
    'Biologia celular e noções de bioquímica e estatística.',
    'Estudo de família: analisar um pedigree multi-geracional, propor o modo de herança mais provável, estimar riscos para descendentes, indicar testes confirmatórios e redigir orientação informativa e não diretiva.',
    BIB_MED,
    [
      m('Bases moleculares e cromossômicas', 'Apresenta o material genético em suas escalas de organização.', [
        l('DNA, cromossomos e ciclo de divisão', 35, 'O genoma humano organiza-se em 23 pares de cromossomos; mitose preserva o complemento e meiose reduz o número e gera recombinação.'),
        l('Genes, alelos e expressão gênica', 40, 'Sequências codificantes e regulatórias determinam produtos e seus níveis; transcrição, splicing e tradução são etapas sujeitas a variação e regulação.'),
        l('Cariótipo, bandeamento e anomalias cromossômicas', 45, 'Aneuploidias e rearranjos estruturais são identificados por citogenética convencional e FISH, com efeitos dependendo do tamanho e do conteúdo génico envolvido.'),
        l('Mutação: tipos, origem e consequências', 40, 'Variantes puntiformes, indels e alterações de splice podem ser silenciosas, missense, nonsense ou frameshift, com impacto dependente do contexto proteico.')
      ]),
      m('Herança e padrões familiares', 'Aplica as leis da genética a pedigrees humanos.', [
        l('Herança autossômica dominante e recessiva', 45, 'Padrões dominantes verticalizam-se entre gerações; recessivos frequentemente aparecem em irmãos de pais não afetados, com risco de 25% por gravidez quando ambos são portadores.'),
        l('Herança ligada ao X e ao Y', 40, 'Alelos no cromossomo X apresentam transmissão cruzada e maior manifestação em homens para condições recessivas; variantes no Y transmitem-se apenas de pai para filho.'),
        l('Herança mitocondrial e heteroplasmia', 30, 'O DNA mitocondrial é transmitido maternalmente; a proporção de mitocôndrias mutadas entre tecidos explica variabilidade clínica e limiares de expressão.'),
        l('Penetrância, expressividade e mosaicism', 40, 'Nem todo portador manifesta a condição (penetrância) e a intensidade varia (expressividade); mosaico germinativo ou somático altera o risco estimado para descendentes.')
      ]),
      m('Genética clínica e mecanismos complexos', 'Integra molecular, clínica e população.', [
        l('Doenças monogênicas e heterogeneidade', 40, 'Um mesmo fenótipo pode decorrer de genes distintos (heterogeneidade genética) e variantes no mesmo gene produzir quadros diferentes (alelismo múltiplo).'),
        l('Herança poligênica e fatores ambientais', 40, 'Caracteres complexos resultam de muitos loci de efeito pequeno em interação com ambiente; risco familiar é quantificado por herdabilidade e agregação, não por razões mendelianas simples.'),
        l('Epigenética e impressão genômica', 40, 'Metilação de CpG e modificações de histona regulam expressão sem alterar sequência; genes imprimidos (imprinted) manifestam-se conforme a origem parental do alelo.'),
        l('Testes genéticos, sensibilidade e interpretação', 45, 'Painéis, exoma e sequenciamento completo diferem em cobertura e capacidade de detectar variantes estruturais; resultados exigem classificação de significância clínica.')
      ]),
      m('Aconselhamento, ética e pesquisa', 'Discute a aplicação responsável do conhecimento genético.', [
        l('Coleta de história familiar e construção de pedigree', 35, 'O pedigree registra três gerações, idades, óbitos, consanguinidade e afinidades, constituindo a base para escolher o modelo de análise e os testes.'),
        l('Cálculo de risco e comunicação não diretiva', 40, 'Estimativas combinam herança, penetrância e resultados de teste; o aconselhamento informa opções e apoia decisões autônomas sem impor condutas.'),
        l('Biobancos, privacidade e discriminação genética', 35, 'Dados genéticos são identificáveis e familiares, exigindo consentimento informado, segurança e políticas contra uso discriminatório.'),
        l('Terapêutica genética e edição do genoma', 40, 'Abordagens de substituição, silenciamento e edição (como CRISPR-Cas9) oferecem perspectivas terapêuticas, com desafios de especificidade, entrega e ética.')
      ])
    ],
    [
      q('Pais não afetados, ambos heterozigotos para uma condição autossômica recessiva, têm qual risco por gravidez?', ['25%', '50%', '75%', '100%'], 0, 'O cruzamento Aa × Aa produz 1/4 aa afetado a cada concepção independente.'),
      q('A heteroplasmia em herança mitocondrial explica principalmente:', ['Transmissão paterna de DNA mt', 'Variabilidade de manifestação entre tecidos e indivíduos', 'Ausência de mutações', 'Herança recessiva clássica'], 1, 'Diferentes proporções de mtDNA mutado por tecido determinam limiares e gravidade variável.'),
      q('Um gene com penetrância de 80% significa que:', ['80% dos alelos são mutados', '20% dos portadores da variante não manifestam o fenótipo', 'A doença é sempre grave', 'O risco de transmissão é 80%'], 1, 'Penetrância é a proporção de portadores de um genótipo que apresentam manifestação clínica.'),
      q('Genes impressos distinguem-se porque sua expressão depende:', ['Da temperatura corporal', 'Da origem parental do alelo', 'Do sexo do indivíduo apenas', 'Do número de cópias de RNA'], 1, 'A impressão epigenética marca alelos de modo distinto conforme provêm da mãe ou do pai.')
    ])
];