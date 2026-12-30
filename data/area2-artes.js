import { c, m, l, q } from './helpers.js';

const BIB_ART = [
  'Thomas, F. & Johnston, O. The Illusion of Life: Disney Animation. Abbeville Press, 1981.',
  'Lasseter, J. Principles of Traditional Animation Applied to 3D Computer Animation. Computer Graphics (SIGGRAPH), 1987.',
  'Bridgman, G. B. Complete Guide to Drawing from Life. Sterling Publishing.',
  'Gurney, J. Color and Light: A Guide for the Realist Painter. F+W Media, 2010.',
  'Katz, S. D. The Visual Story: Creating the Visual Structure of Film, TV and Digital Media. 2ª ed. Focal Press, 2008.'
];

export default [
  c('fundamentos-do-desenho-artistico', 'Fundamentos do Desenho Artístico', 'Introdutório', 35,
    'Base técnica do desenho: traço, observação, proporção, valores, composição e disciplina de prática sistemática.',
    'Este curso estabelece os alicerces da prática desenhística, tratando o traço como instrumento de construção e de registro e não como mero gesto decorativo. O estudante trabalha sucessivamente linha, forma, valor, proporção e composição, com exercícios progressivos de curta e média duração.',
    'O desenho é a linguagem estrutural das artes visuais, da animação, do design e da ilustração; dominar seus fundamentos reduz drasticamente a dependência de referências e amplia a capacidade de invenção visual.',
    ['Controlar traço, pressão e ritmo manual', 'Construir formas a partir de gestos e volumes primários', 'Organizar valores claros e escuros para criar profundidade', 'Avaliar proporções e composições com critérios objetivos'],
    'Iniciantes sem exigência de experiência prévia, interessados em desenho, ilustração, arquitetura, design ou animação.',
    ['Coordenação motora e controle de traço', 'Observação analítica', 'Leitura de valor e contraste', 'Autocrítica de proportion e composição'],
    'Nenhum pré-requisito.',
    'Caderno de estudos com 12 pranchas progressivas: gestos, sólidos geométricos, estudo de valores, composição e uma prancha final integrando os elementos.',
    BIB_ART,
    [
      m('Traço, postura e material', 'Constrói o controle básico do gesto e o domínio dos materiais.', [
        l('Postura, apoio e amplitude de movimento', 25, 'O desenho nasce do ombro e do antebraço, não apenas do punho: postura estável e apoio adequado ampliam a amplitude do traço e reduzem rigidez e fadiga.'),
        l('Qualidade de linha: peso, continuidade e variação', 30, 'A linha expressa direção, pressão e intenção; variar espessura e valor de acordo com o relevo e à luz cria ritmo e sugere volume sem contornos rígidos.'),
        l('Materiais: grafite, carvão, tinta e papel', 25, 'Cada meio impõe limites de correção, textura e contraste; conhecer dureza do grafite, absorbência do papel e secagem da tinta permite escolher o suporte adequado ao objetivo.'),
        l('Exercícios de aquecimento e disciplina diária', 20, 'Prática curta e consistente de linhas retas, elipses e gestos desenvolve memória motora e precisão mais rápido que sessões longas e esporádicas.')
      ]),
      m('Forma, gesto e proporção', 'Introduz a construção estrutural do que se observa.', [
        l('Gesto e linha de ação', 35, 'A linha de ação capta a direção principal e a energia do assunto antes dos detalhes, estabelecendo unidade e movimento desde as primeiras marcas.'),
        l('Decomposição em formas primárias', 35, 'Cubo, esfera, cilindro e cone funcionam como blocos construtivos que simplificam volumes complexos e tornam verificáveis ângulo, escala e sobreposição.'),
        l('Proporção e medição por comparação', 35, 'Medir relações internas e usar unidades de referência (como a cabeça em figura humana) evita o erro de desenhar partes isoladas sem unidade métrica.'),
        l('Enquadramento e espaço negativo', 30, 'Observar os vazios entre formas é tão informativo quanto observar os cheios, auxiliando a corrigir com precisão a posição e a inclinação dos elementos.')
      ]),
      m('Luz, valor e profundidade', 'Estabelece o uso do contraste para construir volume.', [
        l('Fonte de luz, sombra própria e projetada', 35, 'A direção da luz define a transição entre face iluminada e sombra própria, enquanto a sombra projetada ancora o objeto no plano e comunica distância.'),
        l('Escala de valores e hierarquia de contraste', 35, 'Organizar cinco a sete valores distintos e reservar o maior contraste para o ponto focal cria leitura imediata e evita achatamento.'),
        l('Hatching, cross-hatching e massa tonal', 30, 'Traços paralelos e cruzados constroem gradiente com densidade controlada; a massa tonal trabalha com manchas de valor para síntese rápida.'),
        l('Aéreo e profundidade por contraste', 30, 'Reduzir contraste e detalhe nos planos afastados produz sensação de atmosfera e separa primeiro, segundo e terceiro planos.')
      ]),
      m('Composição e prática autônoma', 'Integra os fundamentos em estudos completos.', [
        l('Equilíbrio, peso visual e linhas de força', 35, 'Elementos de menor tamanho podem equilibrar massas maiores pela saturação ou contraste; linhas de força organizam o percurso do olhar.'),
        l('Thumbnail: síntese em pequena escala', 25, 'Estudos rápidos de 5 a 8 cm permitem testar várias composições em poucos minutos e descartar soluções fracas antes do desenho final.'),
        l('Estudo de natureza-morta e autoanálise', 40, 'Montar um arranjo simples com três volumes e analisar proportions, valores e unidade exposes sistematicamente erros recorrentes.'),
        l('Plano de prática e critérios de evolução', 25, 'Registrar data, tempo, objetivo e dificuldade de cada prancha torna visível a progressão e orienta os próximos exercícios.')
      ])
    ],
    [
      q('Por que a decomposição em formas primárias precede o detalhamento?', ['Porque detalhes são sempre dispensáveis', 'Porque estabelece estrutura, ângulo e proporção antes de comprometer a execução', 'Porque facilita colorir', 'Porque elimina a necessidade de observação'], 1, 'A construção geométrica permete corrigir a arquitetura do desenho com baixo custo de retrabalho.'),
      q('A sombra projetada tem como função principal:', ['Substituir a linha de contorno', 'Ancorar o objeto ao plano e indicar a direção da luz', 'Aumentar a saturação', 'Definir a perspectiva'], 1, 'A sombra projetada informa a posição do objeto em relação à superfície e à fonte luminosa.'),
      q('Qual técnica é mais adequada para testar rapidamente várias composições?', ['Desenho final em grande escala', 'Thumbnails em pequena escala', 'Coloração digital', 'Escultura'], 1, 'Thumbnails permitem multiplicidade de soluções com investimento mínimo de tempo.'),
      q('O espaço negativo refere-se a:', ['Apenas ao fundo pintado de preto', 'Às áreas vazias entre e ao redor das formas, úteis para verificar posições', 'À ausência de luz', 'A um tipo de sombra'], 1, 'Ler os vazios como formas auxilia a calibrar com precisão o desenho das masses.')
    ]),

  c('desenho-de-observacao', 'Desenho de Observação', 'Básico', 60,
    'Treinamento da percepção visual: medição, relação de formas, contraste e registro fiel do visto.',
    'O curso desenvolve a capacidade de observar sem recorrer a símbolos memorizados ("desenhar o que se sabe" em vez do que se vê). A sequência avança de gestos breves a estudos prolongados de figura, objetos e ambientes.',
    'A observação é a fonte de informação mais direta para o artista; treiná-la corrige distorções conceituais e alimenta repertório visual autêntico.',
    ['Medir ângulos e proporções sem instrumentos mecânicos', 'Evitar substituição de formas vistas por estereótipos', 'Registrar luz e valor com fidelidade', 'Realizar estudos de figura e ambiente em diferentes tempos'],
    'Estudantes com fundamentos básicos que desejam aprimorar precisão e sensibilidade perceptiva.',
    ['Percepção analítica', 'Medição visual', 'Síntese gestual e estudo prolongado', 'Autoavaliação crítica'],
    'Fundamentos do Desenho Artístico ou experiência equivalente.',
    'Série de seis estudos de observação (gesto de 2 minutos, estrutura de 15 minutos, valor de 45 minutos e estudo final) acompanhada de relatório de erros diagnosticados.',
    BIB_ART,
    [
      m('Percepção e medição', 'Treina o olhar para substituir suposições por evidência visual.', [
        l('O erro do símbolo e o reparo do visto', 30, 'O cérebro categoriza objetos por rótulos e aciona formas esquemáticas; o desenho de observação exige suspender o rótulo e atender a ângulos, concavidades e assimetrias reais.'),
        l('Eixos, inclinações e fios de prumo', 35, 'Estabelecer verticais e horizontais imaginárias e comparar ângulos relativos permite reproduzir a inclinação correta de qualquer contorno complexo.'),
        l('Comparação de larguras e distances', 35, 'Comparar medidas relativas entre segmentos adjacentes em vez de estimar valores absolutos reduz erros acumulados ao longo do desenho.'),
        l('Sobreposição e ordenação de planos', 30, 'Observar quais contornos interrompem outros define a ordem espacial das formas e sustenta a leitura de profundidade.')
      ]),
      m('Gesto, estrutura e tempo', 'Equilibra síntese rápida e análise detalhada.', [
        l('Gesto de dois minutos', 25, 'Tempo curto força a capturar direção, peso e equilíbrio com poucos traços, treinando decisão e eliminando a tentação de detalhar prematuramente.'),
        l('Gesto estruturado de dez minutos', 35, 'Após a energia inicial, demarcam-se marcos ósseos, eixos e volumes primários, consolidando a pose sem perder espontaneidade.'),
        l('Estudo prolongado e revisão em etapas', 45, 'Sessões longas dividem-se em blocos de bloqueio, estrutura, valor e acabamento, com pausas para comparação com o modelo em pé ou afastado.'),
        l('Desenho em perspectiva de ambiente', 40, 'Em interiores, a linha do horizonte e os pontos de fuga fornecem a grelha que mantém móveis e arquitetura coerentes entre si.')
      ]),
      m('Valor, textura e síntese', 'Aprofunda o registro das qualidades da superfície e da luz.', [
        l('Observação do valor antes da cor', 35, 'Traduzir o modelo em poucos valores de cinza isola o problema da iluminação e impede que a cor disfarce erros de forma.'),
        l('Textura como informação de superfície', 30, 'Textura decorre da resposta do material à luz; registrá-la por variação de marca e valor, e não por esquemas decorativos, preserva a credibilidade do estudo.'),
        l('Bordas duras, suaves e perdidas', 35, 'Nem todo contorno tem a mesma nitidez: a transição entre luz e sombra e a distância do plano determinam a qualidade da borda.'),
        l('Autoanálise comparativa com o modelo', 30, 'Sobrepor mentalmente ou fotografar estudo e modelo lado a lado revela desvios de proporção, contraste e enquadramento com objetividade.')
      ]),
      m('Repertório e prática continuada', 'Organiza a observação como hábito profissional.', [
        l('Caderno de campo e tempo limitado', 25, 'Desenhar cotidianamente em situações reais com tempo predeterminado constrói repertório visual e agilidade de registro.'),
        l('Figura humana em ação e repouso', 45, 'Alternar poses dinâmicas e estáticas exercita tanto a leitura do gesto quanto a precisão anatômica de superfície.'),
        l('Animais e formas orgânicas', 40, 'Estudar anatomia e textura de animais amplia o vocabulário de curvas, articulações e padrões naturais.'),
        l('Da observação à invenção fundamentada', 35, 'O repertório acumulado serve de base para combinar e transformar formas sem perder verossimilhança estrutural.')
      ])
    ],
    [
      q('Qual o principal risco que o desenho de observação busca evitar?', ['Uso de lápis macio', 'Desenhar o rótulo memorizado do objeto em vez da forma efetivamente vista', 'Desenhar em pequena escala', 'Trabalhar com luz artificial'], 1, 'A substituição do visto pelo esquema conceitual é o erro perceptivo fundamental.'),
      q('A comparação de ângulos relativos a eixos de referência serve para:', ['Calcular o tempo de execução', 'Ajustar inclinações e proporções com maior precisão', 'Escolher o papel', 'Definir a cor'], 1, 'Eixos verticais e horizontais funcionam como referenciais estáveis para mediar desvios.'),
      q('Bordas "perdidas" em um estudo de valor ocorrem quando:', ['O contorno é apagado por acidente', 'A transição tonal é suave ou o contraste entre planos é baixo', 'O objeto não tem contorno', 'A luz é intensa'], 1, 'A nitidez da borda depende da geometria da forma e do contraste local de valor.'),
      q('Qual benefício do gesto de dois minutos?', ['Produz obra final detalhada', 'Prioriza direção, peso e unidade antes do detalhe', 'Elimina a necessidade de proporção', 'Substitui o estudo de valor'], 1, 'A breve duração força síntese e decisão estrutural imediata.')
    ]),

  c('anatomia-artistica', 'Anatomia Artística', 'Intermediário', 120,
    'Estrutura óssea e muscular do corpo humano aplicada à construção de figuras convincentes em repouso e movimento.',
    'O curso estuda o corpo humano como sistema mecânico expressivo, priorizando marcos esqueléticos palpáveis, grupos musculares de superfície e a deformação das formas sob ação e tensão.',
    'Figuras desenhadas sem estrutura parecem flácidas ou artificiais; a anatomia artística fornece a lógica de sustentação, peso e movimento que torna a representação crível.',
    ['Localizar marcos ósseos como referência de proporção', 'Descrever origem, inserção e ação dos principais grupos musculares', 'Representar contrapposto, torção e deslocamento de peso', 'Aplicar anatomia a gestos e expressões corporais'],
    'Ilustradores, animadores, escultores, artistas visuais e estudantes de design de personagens.',
    ['Leitura da superfície a partir da estrutura', 'Construção de pose e equilíbrio', 'Análise de tensão muscular', 'Síntese anatômica estilizada'],
    'Desenho de observação e fundamentos de proporção.',
    'Estudo anatômico aplicado: três pranchas de figura em ação (caminhada, salto e giro) com sobreposição de marcos ósseos, grupos musculares ativos e linha de gravidade justificada.',
    BIB_ART,
    [
      m('Esqueleto e marcos de superfície', 'Estabelece a armadura que organiza a figura.', [
        l('Crânio, coluna e proporções gerais', 40, 'Cabeça, tórax, pelve e membros relacionam-se por unidades proporcionais ajustáveis ao estilo; a coluna define o eixo e a flexibilidade do tronco.'),
        l('Cintura escapular, úmero e mão', 45, 'Clavícula e escápula deslizam sobre a caixa torácica e ampliam a amplitude do braço; punho e dedos articulam-se em cadeias de alavancas curtas.'),
        l('Pelve, fêmur eapoio do peso', 45, 'A pelve transmite o peso do tronco às pernas; o ângulo do colo femoral e a inclinação pélvica determinam a postura ereta e o contrapposto.'),
        l('Marcos palpáveis e sua função de registro', 35, 'Costelas, espinhas ilíacas, patela, malleolos e processos ósseos permanecem visíveis sob tecidos e orientam o posicionamento das massas.')
      ]),
      m('Músculos do tronco e dos membros', 'Analisa os volumes que moldam a superfície corporal.', [
        l('Tórax, abdome e músculos do core', 45, 'Peitoral, serrátil, reto abdominal e oblíquos organizam a transição entre caixa torácica e pelve, com tensão distinta em flexão, rotação e extensão.'),
        l('Dorso, escapular e estabilização', 45, 'Trapézio, romboides, latíssimo e eretores da coluna controlam postura e movimento escapular, produzindo relevos marcantes em torções.'),
        l('Braço, antebraço e dinâmica de preensão', 45, 'Deltoide, bíceps, tríceps e grupos flexores/extensores do antebraço alteram volume conforme supinação, pronação e força de agarre.'),
        l('Coxa, perna e pé na sustentação', 45, 'Quadríceps, isquiotibiais, glúteos e tríceps sural definem o perfil da perna; o arco do pé distribui carga no apoio e se alonga no impulso.')
      ]),
      m('Pose, equilíbrio e movimento', 'Aplica a estrutura à representação do corpo em ação.', [
        l('Linha de gravidade e contrapposto', 45, 'O deslocamento do peso sobre um pé inclina a pelve e compensa o tórax em sentido oposto, criando ritmo e naturalidade na postura em pé.'),
        l('Rotação axial e torção do tronco', 45, 'Cintura escapular e pélvica podem girar em sentidos opostos; a compressão de um lado e o alongamento do outro revelam a direção do movimento.'),
        l('Caminhada e corrida: fases e contato', 50, 'A marcha alterna apoio duplo e transferência de peso, com balanço de braços em oposição às pernas; a corrida acrescenta fase de voo e inclinação do tronco.'),
        l('Perspectiva e encurtamento de membros', 45, 'Membros que se aproximam ou afastam do observador sofrem encurtamento fortes, exigindo reconstrução em volumes e não aplicação mecânica de medidas.')
      ]),
      m('Expressão, estilização e estudo de vida', 'Conecta rigor anatômico à linguagem autoral.', [
        l('Mímica, gesto e intenção corporal', 40, 'A postura comunica estado emocional antes da expressão facial: peso, abertura do peito e tensão das mãos integram a leitura do personagem.'),
        l('Anatomia feminina, masculina e variações', 40, 'Diferenças de distribuição de massa, largura de cintura e ombros e proporções devem ser lidas como variações humanas reais, não como fórmulas rígidas.'),
        l('Síntese e simplificação sem perda de lógica', 40, 'Estilizar significa selecionar e enfatizar caracteristicas estruturais, mantendo coerência de articulação e peso mesmo em formas reduzidas.'),
        l('Prática de modelo vivo e correção estrutural', 45, 'A sessão de vida integra gesto curto e estudo longo, com verificação final de eixo, apoio e transições musculares.')
      ])
    ],
    [
      q('No contrapposto, qual relação explica a naturalidade da postura?', ['Ambos os pés suportam peso igual', 'Pelve e tórax inclinam-se em sentidos compensatórios a partir de um pé de apoio', 'A coluna permanece perfeitamente reta', 'Os ombros são sempre horizontais'], 1, 'A transferência de peso gera inclinação pélvica e contrainclinação do tronco.'),
      q('Os marcos ósseos palpáveis são úteis ao artista porque:', ['Substituem completamente os músculos', 'Fornecem pontos fixos de referência sob a superfície móvel', 'Só existem em esqueletos', 'Indicam a cor da pele'], 1, 'Estruturas ósseas servem de âncoras estáveis para construir proporção e orientar massas.'),
      q('Na caminhada humana, o balanço dos braços ocorre:', ['No mesmo sentido da perna à frente', 'Em oposição à perna à frente', 'Sem relação com as pernas', 'Apenas em corrida'], 1, 'O movimento alternado contribui para o equilíbrio rotacional do tronco.'),
      q('A correção de um membro fortemente encurtado em perspectiva exige:', ['Aplicar a medida padrão do membro', 'Reconstruir o volume em função do ângulo em relação ao plano de imagem', 'Desenhar apenas o contorno', 'Ignorar a articulação'], 1, 'O encurtamento altera a projeção das dimensões, mantendo-se a lógica estrutural.')
    ]),

  c('perspectiva-geometria-aplicada', 'Perspectiva e Geometria Aplicada ao Desenho', 'Básico', 65,
    'Sistemas de projeção geométrica para construir espaços, objetos e cenas com coerência espacial.',
    'O curso desenvolve a capacidade de construir ambientes e objetos em perspectiva linear, desde o ponto de fuga único até sistemas de dois e três pontos, incluindo projeções de círculos, sombras e escalas de profundidade.',
    'Perspectiva é a gramática do espaço pictórico: sem ela, cenas e cenários perdem credibilidade e a composição carece de estrutura verificável.',
    ['Construir grelhas de um, dois e três pontos de fuga', 'Projetar círculos e elipses em planos inclinados', 'Determinar altura do horizonte e posição do observador', 'Distribuir figuras e objetos em escalas coerentes'],
    'Ilustradores, artistas de cenário, arquitetos, designer de interiores e animadores.',
    ['Construção geométrica rigorosa', 'Leitura de plano de imagem', 'Projeção de sombras', 'Resolução de problemas espaciais'],
    'Fundamentos de desenho e noções de geometria plana.',
    'Prancha de ambiente: construir um interior em perspectiva de dois pontos com mobiliário, projeção de sombras e três figuras em escalas de profundidade distintas.',
    BIB_ART,
    [
      m('Fundamentos da projeção', 'Define o aparato geométrico que rege a representação do espaço.', [
        l('Plano de imagem, linha do horizonte e ponto de estação', 35, 'A perspectiva projeta raios do observador sobre um plano virtual; a linha do horizonte marca a altura dos olhos e o ponto de estação fixa a posição central.'),
        l('Linhas de fuga e convergência', 35, 'Retas paralelas no espaço convergem a um ponto de fuga comum na linha do horizonte; identificar essa convergência é o primeiro passo para ler qualquer cena.'),
        l('Escala, profundidade e redução proporcional', 35, 'A altura aparente de objetos iguais diminui inversamente à distância, permitindo posicionar figuras e mobiliário em profundidade sem estimativas arbitrárias.'),
        l('Divisão de espaços e escala métrica', 35, 'A diagonal de um retângulo em perspectiva divide-o ao meio e permite subdivisões recorrentes para portas, janelas e pavimentos regulares.')
      ]),
      m('Sistemas de um, dois e três pontos', 'Aplica as grelhas a situações arquitetônicas correntes.', [
        l('Perspectiva frontal de um ponto', 40, 'Quando o plano principal é paralelo ao plano de imagem, as retas perpendiculares convergem ao ponto central, adequada a corredores, interiores simétricos e fachadas.'),
        l('Perspectiva de dois pontos e ângulo de visão', 45, 'Ao girar o observador em relação à fachada, surgem dois pontos de fuga laterais; a distância entre eles expressa o grau de abertura da visão.'),
        l('Perspectiva aérea de três pontos', 45, 'Inclinar a câmera para cima ou para baixo introduz um terceiro ponto de fuga vertical, essencial em arranha-céus e vistas de cima.'),
        l('Horizonte alto, baixo e narrativa', 35, 'A altura da linha do horizonte identifica a altura do espectador: horizonte baixo valoriza monumentalidade, alto enfatiza o chão e a distribuição de elementos.')
      ]),
      m('Formas curvas, sombras e reflexos', 'Resolve os casos que mais produzem erros em perspectiva.', [
        l('Círculos, elipses e planos inclinados', 45, 'Um círculo em perspectiva projeta-se como elipse cujo eixo menor varia com o ângulo; inscrevê-lo em quadrado projetado garante tangências corretas.'),
        l('Sombras projetadas e direção da luz', 45, 'A sombra de uma vertical segue a linha de fuga da luz no solo; a altura do ponto luminoso determina o comprimento do projeto no plano.'),
        l('Reflexos em superfícies planas', 35, 'O reflexo espelha a altura do objeto em relação ao plano refletor, mantendo a mesma convergência e reduzindo contraste e nitidez.'),
        l('Escada, arcos e superfícies recorrentes', 40, 'Elementos repetitivos exigem progressão geométrica consistente; erros acumulados tornam-se evidentes ao alinhar degraus e arcos aos pontos de fuga.')
      ]),
      m('Aplicação em cena e cenário', 'Integra a geometria à construção de ambientes narrativos.', [
        l('Grelha de construção e verificação cruzada', 35, 'Construir a estrutura principal em traço leve e conferir todas as retas contra os pontos de fuga antes do acabamento evita inconsistências difíceis de corrigir.'),
        l('Figuras humanas no espaço', 40, 'Pés no mesmo plano compartilham a linha do horizonte relativa à sua altura; posicionar cabeças ao longo da linha de olhos padroniza escala em grupos.'),
        l('Perspectiva e composição dramática', 35, 'Escolher ponto de vista e lente implícita modifica a percepção de poder, proximidade e dinâmica da cena, servindo à intenção narrativa.'),
        l('Perspectiva intuitiva em animação e storyboard', 35, 'No storyboard, a geometria garante continuidade entre planos sequenceados sem engessar a expressividade do traço.')
      ])
    ],
    [
      q('O que determina a altura da linha do horizonte em uma perspectiva?', ['A largura da folha', 'A altura dos olhos do observador em relação ao plano de referência', 'O número de pontos de fuga', 'A cor do céu'], 1, 'A linha do horizonte coincide com o nível dos olhos do observador.'),
      q('Um círculo situado em plano perpendicular à linha de visão projeta-se como:', ['Círculo perfeito', 'Elipse', 'Retângulo', 'Triângulo'], 1, 'A inclinação do plano em relação ao plano de imagem comprime um dos eixos, gerando elipse.'),
      q('Na perspectiva de três pontos, o terceiro ponto de fuga surge em decorrência de:', ['Objetos circulares', 'Inclinação vertical da câmera (para cima ou para baixo)', 'Sombras longas', 'Uso de duas cores'], 1, 'A inclinação do eixo vertical gera convergência das verticais a um ponto superior ou inferior.'),
      q('Para subdividir corretamente uma superfície retangular em perspectiva, utiliza-se:', ['Medição linear direta na folha', 'Diagonais e linhas convergentes aos pontos de fuga', 'Apenas régua sem referência', 'Sorteio de posições'], 1, 'As diagonais preservam relações métricas mesmo após a deformação projetiva.')
    ]),

  c('teoria-das-cores', 'Teoria das Cores', 'Básico', 55,
    'Percepção da cor, modelos técnicos, harmonia, contraste e aplicação à ilustração e ao design visual.',
    'O curso examina a cor como fenômeno físico, fisiológico e cultural, distinguindo matiz, saturação e valor e estabelecendo critérios de harmonia e legibilidade para composições impressas e digitais.',
    'Dominar cor é controlar hierarquia, atmosfera e emoção de uma imagem; decisões cromáticas sem critério comprometem mesmo desenhos estruturalmente corretos.',
    ['Distinguir matiz, saturação, valor e temperatura', 'Aplicar modelos RGB, CMYK e HSL conforme o meio', 'Construir paletas harmônicas e controlar contraste', 'Avaliar legibilidade em escala de cinza e para diferentes públicos'],
    'Artistas visuais, designers, ilustradores, animadores e profissionais de comunicação.',
    ['Organização de paleta', 'Controle de valor e contraste', 'Leitura de temperatura e simultaneidade', 'Acessibilidade visual'],
    'Fundamentos de desenho recomendados.',
    'Sistema cromático de cena: criar três paletas alternativas para um mesmo tema, testar hierarquia em escala de cinza e documentar a intenção emocional e o contraste de cada uma.',
    BIB_ART,
    [
      m('Percepção e dimensões da cor', 'Estabelece o vocabulário técnico preciso.', [
        l('Luz, pigmento e percepção', 30, 'A cor resulta da interação entre espectro luminoso, propriedades de reflexão do material e resposta dos cones da retina; luz aditiva e pigmento subtrativo obedecem a lógicas distintas.'),
        l('Matiz, saturação e valor', 35, 'Matiz identifica a família cromática, saturação a intensidade e valor a luminosidade relativa; separar valor da cor é condição para compor com estrutura sólida.'),
        l('Temperatura quente e fria', 30, 'A temperatura é relativa e depende do contexto: um azul pode parecer quente ao lado de um violeta mais frio, e controla profundidade e atmosfera.'),
        l('Contraste simultâneo e adaptacão', 30, 'Cores vizinhas alteram a percepção mútua de matiz e valor, exigindo julgamento da composição como um todo e não de amostras isoladas.')
      ]),
      m('Modelos e meios de reprodução', 'Conecta teoria à produção técnica.', [
        l('RGB, CMYK e espaços de cor', 35, 'Telas emitem luz em RGB aditivo, enquanto impressão usa tintas CMYK subtrativas; a conversão entre espaços pode deslocar saturação e exige prova de cor.'),
        l('HSL/HSV e seleção sistemática', 30, 'Modelos baseados em matiz, saturação e luminosidade facilitam gerar variações controladas, degradês e paletas coerentes em ferramentas digitais.'),
        l('Cores locais, iluminada e refletida', 35, 'Na pintura e ilustração, o valor de uma superfície depende da incidência de luz; sombras recebem luz ambiente e reflexo do entorno, não simples escurecimento neutro.'),
        l('Gamut, tinta e calibração', 30, 'Cada meio reproduz apenas parte do espectro visível; conhecer o gamut do suporte evita frustrações na passagem entre arquivo digital e impresso.')
      ]),
      m('Harmonia e hierarquia', 'Organiza a cor em função da leitura da imagem.', [
        l('Círculo cromático e relações clássicas', 35, 'Complementares, análogas, tríades e esquemas divididos oferecem estruturas de coerência, mas a qualidade depende do controle de valores e áreas, não da fórmula.'),
        l('Domínio, subordinação e acento', 35, 'Uma paleta funciona quando uma família domina, outra sustenta e um acento pontual dirige o olhar; distribuição equilibrada em demasia dilui o foco.'),
        l('Contraste de valor e legibilidade', 35, 'Testar a composição em escala de cinza revela se a hierarquia depende apenas de cor — frágil para leitura em diferentes condições e para pessoas com daltonismo.'),
        l('Cor, emoção e contexto cultural', 30, 'Associações cromáticas variam entre culturas e situações; a intenção deve ser construída com repertório visual e justificada no contexto da narrativa.')
      ]),
      m('Aplicação em ilustração e cena', 'Integra paleta à atmosfera e ao estilo.', [
        l('Paleta limitada e unidade visual', 35, 'Restringir o número de matizes e variar sobretudo valor e temperatura produz coesão e permite que a luz seja o verdadeiro protagonista.'),
        l('Perspectiva aérea e saturação atmosférica', 35, 'Planos distantes tendem a menor contraste, saturação reduzida e deslocamento para a temperatura do ar, reforçando a leitura de profundidade.'),
        l('Cor e design de personagens', 40, 'A paleta de um personagem deve diferenciá-lo do fundo, permanecer reconhecível em silhueta e apoiar sua função narrativa e evolução ao longo da história.'),
        l('Revisão cromática e acessibilidade', 30, 'Validar contraste para texto, simular deficiências de visão de cor e revisar em diferentes dispositivos fecha o ciclo de qualidade profissional.')
      ])
    ],
    [
      q('Qual dimensão da cor deve ser isolada para avaliar a estrutura de luz de uma imagem?', ['Matiz', 'Valor', 'Saturação', 'Temperatura'], 1, 'O valor (luminosidade relativa) sustenta a leitura de forma e profundidade independentemente da cor.'),
      q('A conversão de um arquivo RGB para CMYK pode causar:', ['Aumento ilimitado de gamut', 'Redução de gamut e mudança de saturação', 'Alteração da resolução espacial', 'Inversão da perspectiva'], 1, 'Tintas de impressão reproduzem uma faixa mais estreita de cores que a luz emitida por telas.'),
      q('O contraste simultâneo refere-se a:', ['Diferença de brilho entre duas telas', 'Alteração na percepção de uma cor causada pelas cores vizinhas', 'Contraste entre passados de animação', 'Mistura física de pigmentos'], 1, 'A percepção de matiz e valor é relativa ao entorno imediato.'),
      q('Por que testar uma composição em escala de cinza?', ['Porque a cor é sempre dispensável', 'Para verificar se a hierarquia e a forma resistem sem depender apenas de matiz', 'Para reduzir o tamanho do arquivo', 'Para aumentar a saturação'], 1, 'Se a leitura colapsa em cinza, a estrutura de valores precisa ser corrigida.')
    ]),

  c('iluminacao-sombreamento', 'Iluminação e Sombreamento', 'Básico', 60,
    'Modelagem de volumes pela luz: direção, sombras, luz refletida, materiais e atmosfera.',
    'O curso aprofunda o estudo da luz como ferramenta de construção de volume e de narrativa visual, cobrindo desde a geometria da sombra até a representação de diferentes materiais e condições ambientais.',
    'Sem domínio de iluminação, personagens e cenários parecem colados ao fundo; a luz organiza simultaneamente forma, espaço e clima dramático.',
    ['Representar sombra própria, projetada e reflexa com coerência', 'Distinguir materiais matte, metálicos e translúcidos', 'Construir atmosferas com fontes de luz principais e de preenchimento', 'Resolver sombras em múltiplas fontes'],
    'Ilustradores, artistas de concept art, animadores e artistas 3D.',
    ['Análise de fonte luminosa', 'Modelagem tonal de volumes', 'Representação de materiais', 'Direção de clima luminoso'],
    'Fundamentos de desenho e noções de perspectiva.',
    'Estudo de iluminação: representar o mesmo arranjo de três sólidos sob quatro condições (luz lateral dura, difusa, contraluz e duas fontes), com diagrama de incidência e justificativa.',
    BIB_ART,
    [
      m('Geometria da luz', 'Estabelece as leis básicas da incidência luminosa.', [
        l('Direção, intensidade e distância da fonte', 30, 'A direção define a face iluminada, a intensidade determina o contraste e a distância relativa ao objeto altera a dureza da transição entre luz e sombra.'),
        l('Terminador, sombra própria e sombra projetada', 35, 'O terminador é a linha de transição no volume; a sombra própria ocupa a face oposta à luz e a projetada depende da geometria entre fonte, objeto e suporte.'),
        l('Luz refletida e luz ambiente', 30, 'Superfícies próximas devolvem luz colorida às sombras, evitando que elas sejam preto neutro e integrando o objeto ao seu ambiente.'),
        l('Fontes duras, difusas e área', 30, 'Fontes pontuais produzem sombras nítidas; fontes amplas ou difusas suavizam bordas e reduzem a razão entre luz direta e ambiente.')
      ]),
      m('Materiais e superfícies', 'Adapta o sombreamento às propriedades de cada material.', [
        l('Superfícies matte e difusas', 30, 'Materiais como gesso e papel distribuem a luz de modo relativamente uniforme, com gradiente suave e ausência de reflexo especular definido.'),
        l('Metais, vidro e reflexos especulares', 40, 'Metais refletem o ambiente com alto contraste e realçam bordas; o vidro combina refração, reflexão e transmissão, exigindo registro do que se vê através dele.'),
        l('Tecidos, peles e texturas irregulares', 35, 'A direção de dobras e a microtextura modulam o valor local; o padrão deve submeter-se à forma geral para não achatar o volume.'),
        l('Luz transmitida e translucidez', 35, 'Folhas, tecidos finos e pele em contraluz permitem passagem parcial de luz, aquecendo sombras e criando halo nas bordas.')
      ]),
      m('Contraste e narrativa luminosa', 'Usa a luz para conduzir a atenção e o clima.', [
        l('Luz principal, preenchimento e rim light', 40, 'A chave modela a forma, o preenchimento controla a densidade das sombras e a contraluz destaca a silhueta e separa o assunto do fundo.'),
        l('Contraste alto e baixo: clima e legibilidade', 35, 'Contraste alto enfatiza drama e conflito; baixo contraste sugere suavidade ou neblina, sempre subordinado à leitura do ponto focal.'),
        l('Múltiplas fontes e sombras cruzadas', 40, 'Cada fonte gera seu próprio conjunto de sombras; hierarquizar intensidades evita ambiguidade e mantém uma dominante luminosa.'),
        l('Luz noturna, interior e cores de ambiente', 35, 'À noite ou em interiores, a cor da fonte e a luz refletida de paredes e objetos determinam a paleta das sombras.')
      ]),
      m('Prática de sombreamento', 'Consolida o método em estudos progressivos.', [
        l('Estudo de esferas e cilindros sob luz controlada', 35, 'Repetir o mesmo volume com ângulos de luz variados fixa a relação entre terminador, sombra projetada e reflexo.'),
        l('Sombreamento de drapeados e dobraduras', 40, 'Dobras revelam a tensão entre pontos de apoio e queda do tecido, com sombras que acompanham a direção do volume.'),
        l('Iluminação de retrato e expressão', 40, 'A escolha da luz modela traços, idade e estado emocional, alterando a leitura psicológica sem mudar o desenho da face.'),
        l('Plano de luz para uma cena', 35, 'Diagramar fonte principal, preenchimento, contraluz e contraste desejado antes de pintar transforma decisões intuitivas em projeto verificável.')
      ])
    ],
    [
      q('A luz refletida em uma sombra tem como origem:', ['A ausência total de luz', 'Luz devolvida por superfícies vizinhas ao objeto', 'Apenas o terminador', 'O contraste do papel'], 1, 'Superfícies adjacentes reemitem luz, colorindo e clareando parcialmente as áreas de sombra.'),
      q('Uma fonte de luz pontual e próxima produz, em geral:', ['Sombra projetada de borda nítida', 'Sombra de borda muito suave', 'Ausência de sombra', 'Luz uniforme em todas as faces'], 0, 'Quanto menor a área aparente da fonte, mais definida é a transição da sombra.'),
      q('O rim light (contraluz de contorno) é empregado principalmente para:', ['Eliminar a sombra própria', 'Separar a silhueta do fundo e destacar bordas', 'Aumentar a saturação do centro', 'Substituir a perspectiva'], 1, 'A luz de recorte cria uma borda iluminada que descola a forma do plano de fundo.'),
      q('Em superfícies metálicas polidas, o aspecto dominante é:', ['Difusão uniforme matte', 'Reflexo especular do ambiente', 'Transmissão de luz', 'Ausência de terminador'], 1, 'Metais refletem intensamente o entorno, com contraste elevado entre áreas claras e escuras.')
    ]),

  c('design-de-personagens', 'Design de Personagens', 'Intermediário', 110,
    'Concepção visual de personagens: silhueta, proporção, personalidade, paleta, vestuário e folha de modelo.',
    'O curso percorre o processo completo de criação de personagens para animação, quadrinhos e jogos, da definição narrativa à folha de modelo técnica com vistas, expressões e notas de construção.',
    'Personagens memoráveis comunicam personalidade antes de falar: silhueta, proporção, ritmo de linha e cor funcionam como instrumentos de caracterização.',
    ['Traduzir traços de personalidade em decisões visuais', 'Projetar silhuetas legíveis em escala reduzida', 'Construir folha de modelo com vistas e expresses', 'Desenvolver consistência de figurino e paleta'],
    'Ilustradores, animadores, artistas de jogos, designers narrativos e criadores de conteúdo.',
    ['Caracterização visual', 'Design de silhueta e proporção', 'Pensamento de produção (model sheet)', 'Iteração e revisão orientada a legibilidade'],
    'Anatomia artística e desenho de observação.',
    'Dossiê de personagem: briefing narrativo, três silhuetas candidatas, folha de modelo completo (frente, perfil, costas, três quartos), paleta, expressões e guia de proporção para produção.',
    BIB_ART,
    [
      m('Briefing e conceito', 'Transforma dados narrativos em direção visual.', [
        l('Função narrativa e arquétipos', 30, 'O papel do personagem na história define hierarquia visual, idade aparente, postura e relação com o mundo; arquétipos são ponto de partida, não destino.'),
        l('Pesquisa, referências e síntese', 35, 'Referências de época, cultura, anatomia e linguagem visual devem ser combinadas criticamente, evitando cópia direta e gerando solução original e justificada.'),
        l('Palavras-chave e contraste de personalidade', 30, 'Definir três a cinco adjetivos e seus opostos orienta decisões de linha, peso, textura e cor de forma verificável.'),
        l('Thumbnails de silhueta', 35, 'Dezenas de silhuetas rápidas testam imediatamente reconhecimento, postura e distinção entre personagens antes de qualquer detalhamento.')
      ]),
      m('Forma, proporção e caracterização', 'Constrói a identidade visual do personagem.', [
        l('Proporção heroica, realista e estilizada', 40, 'A relação cabeça-corpo e o tamanho de extremidades comunicam força, vulnerabilidade, humor ou idealização, alterando a leitura do mesmo gesto.'),
        l('Silhueta, contraste e legibilidade', 40, 'Uma silhueta forte distingue o personagem contra o fundo e mesmo em preto sólido; formas repetitivas e simétricas em excesso reduzem a leitura.'),
        l('Linha de ação e postura característica', 35, 'Cada personagem possui um eixo de peso e uma inclinação preferencial que permanecem reconhecíveis em diferentes poses e expressões.'),
        l('Rosto, idade e traços expressivos', 45, 'Proporções faciais, arcada superciliar, mandíbula e distribuição de volume facial sustentam identidade e faixa etária sem depender de detalhes superficiais.')
      ]),
      m('Vestuário, cor e acessórios', 'Integra camadas visuais com função narrativa.', [
        l('Figurino como extensão da forma', 40, 'Roupas seguem a anatomia e o movimento, podendo reforçar ou contrastar a silhueta corporal; pregas e volumes devem obedecer à gravidade e à tensão.'),
        l('Paleta e hierarquia cromática', 35, 'Uma dominante, uma secundária e um acento definem reconhecibilidade à distância eibilitam distinguir personagens em grupo.'),
        l('Acessórios e propriedades narrativas', 30, 'Objetos carregados de história devem ser integrados à postura e à funcionalidade do personagem, não apenas acrescentados como decoração.'),
        l('Coerência de mundo e nível de detalhe', 35, 'O estilo de linha, textura e complexidade do vestuário deve dialogar com o ambiente e com os demais personagens do projeto.')
      ]),
      m('Model sheet e produção', 'Prepara o personagem para uso por uma equipe.', [
        l('Vistas ortográficas e de três quartos', 45, 'Frente, perfil, costas e três quartos padronizam medidas, costuras e volumes para que diferentes artistas desenhem o mesmo personagem.'),
        l('Folha de expressões e ranges emocionais', 40, 'Expressões-chave (alegria, raiva, tristeza, surpresa, medo, desdém) estabelecem o alcance e os limites de deformação facial do estilo.'),
        l('Guia de proporções e escala relativa', 35, 'Comparar o personagem com outros do elenco em uma linha de altura evita inconsistências de escala entre episódios ou cenas.'),
        l('Teste de legibilidade e revisão final', 35, 'Reduzir a imagem a 10% do tamanho, inverter valores e testar sobre fundo complexo expõe falhas de silhueta e contraste antes da produção.')
      ])
    ],
    [
      q('Por que testar silhuetas em escala muito reduzida e preto sólido?', ['Para economizar tinta', 'Porque a leitura imediata da forma e da postura é o primeiro critério de reconhecimento', 'Para eliminar o uso de cor', 'Para calcular o tempo de animação'], 1, 'Se a silhueta não se distingue sem detalhes internos, o personagem falhará em cenas rápidas ou distantes.'),
      q('A folha de modelo (model sheet) tem como função principal:', ['Substituir o roteiro', 'Padronizar proporções, vistas e características para manter consistência de produção', 'Definir a trilha sonora', 'Calcular o orçamento'], 1, 'É o documento de referência que garante coerência entre artistas e etapas.'),
      q('Na caracterização visual, proporções exageradas de cabeça e olhos tendem a comunicar:', ['Realismo documental', 'Juventude, inocência ou estilização caricaturesca', 'Maior peso físico', 'Ausência de emoção'], 1, 'A ampliação de traços infantis é recurso clássico de leitura de idade e simpatia.'),
      q('Um acessório narrativo eficaz deve:', ['Ser adicionado apenas para preencher espaço', 'Integrar-se à postura e à história do personagem', 'Ocultar sempre a silhueta', 'Ter a mesma cor do fundo'], 1, 'Propriedades significativas reforçam identidade e coerência de mundo.')
    ]),

  c('concept-art', 'Concept Art', 'Intermediário', 120,
    'Desenvolvimento visual de mundos, ambientes, criaturas e atmosferas para produção audiovisual e de jogos.',
    'O curso apresenta o fluxo de trabalho do artista de conceito: interpretação de briefing, pesquisa, thumbs, exploded views, estudos de luz, design de ambientes e entrega de pacotes orientados à produção.',
    'Concept art define a direção visual antes do investimento em modelagem, animação ou cenografia, reduzindo ambiguidade e alinhando equipes multidisciplinares.',
    ['Interpretar briefing e extrair requisitos visuais', 'Gerar variações rápidas e apresentar alternativas justificadas', 'Projetar ambientes com perspectiva, luz e escala', 'Produzir documentação visual útil a equipes downstream'],
    'Artistas visuais, ilustradores, diretores de arte e profissionais de jogos e animação.',
    ['Pesquisa e síntese visual', 'Exploração iterativa', 'Direção de luz e atmosfera', 'Comunicação de decisões de design'],
    'Desenho de observação, perspectiva e teoria das cores.',
    'Pacote de concept art: briefing fictício, doze thumbnails, três explorações desenvolvidas, chamada final de ambiente, mapa de luz e nota técnica de produção.',
    BIB_ART,
    [
      m('Briefing, pesquisa e direção', 'Organiza o problema visual antes de desenhar.', [
        l('Leitura de briefing e requisitos de produção', 30, 'Identificar gênero, público, restrições técnicas, orçamento e funções narrativas transforma um texto vago em critérios de desenho verificáveis.'),
        l('Pesquisa visual e mudboards', 35, 'Referências de arquitetura, história, biologia e materiais são organizadas por função e combinadas, nunca copiadas literalmente, para fundamentar decisões.'),
        l('Definição de linguagem e nível de estilização', 30, 'Realismo, simplificação gráfica e densidade de detalhe devem ser coerentes com o projeto e exequíveis dentro do pipeline de produção.'),
        l('Mapa de emoção e hierarquia visual', 30, 'Cada cena ou ambiente carrega uma intenção emocional que orienta contraste, temperatura, enquadramento e densidade de elementos.')
      ]),
      m('Exploração e iteração', 'Multiplica soluções antes de comprometer-se com uma.', [
        l('Thumbnails em massa e tempo boxado', 35, 'Produzir muitas ideias pequenas em tempo limitado separa quantity de apego e revela soluções inesperadas.'),
        l('Notas de design e comparação de alternativas', 30, 'Registrar por que cada opção atende ou falha aos requisitos permite discussão objetiva com direção e equipe.'),
        l('Estudos de escala e pontos de leitura', 35, 'Verificar a relação entre personagem, arquitetura e elementos naturais garante que o mundo pareça habitável e a escala, convincente.'),
        l('Zoom-in: detalhe seletivo e silhueta', 35, 'Desenvolver apenas as áreas que comunicam a ideia principal preserva tempo e evita poluição visual.')
      ]),
      m('Ambientes, luz e atmosfera', 'Constrói mundos críveis e navegáveis.', [
        l('Arquitetura, função e história do espaço', 45, 'Um ambiente convence quando materiais, desgaste, circulação e ocupação sugerem como foi construído e como é usado por seus habitantes.'),
        l('Iluminação e ponto focal', 40, 'A luz dirige o olhar e organiza profundidade; definir fonte, contraste e temperatura antes de detalhar evita retrabalho.'),
        l('Atmosfera, neblina e perspectiva aérea', 35, 'Partículas, umidade e scattering modulam saturação e contraste com a distância, criando escala e clima.'),
        l('Vistas de produção: planimetrias e callouts', 40, 'Plantas baixas, cortes e anotações de materiais permitem que modeladores e iluminadores reconstruam a cena com fidelidade.')
      ]),
      m('Criaturas, props e entrega', 'Completa o escopo do pacote visual.', [
        l('Anatomia especulativa e lógica biológica', 45, 'Criaturas inventadas ganham credibilidade quando estrutura óssea, musculatura, locomoção e ambiente estão coerentes entre si.'),
        l('Design de props e linguagem de uso', 35, 'Objetos devem comunicar função, período e portador por meio de desgaste, ergonomia e materiais.'),
        l('Apresentação e pitches visuais', 30, 'Organizar a lâmina com hierarquia clara, legenda curta e foco no conceito facilita aprovação e alinhamento.'),
        l('Revisão com direção e versionamento', 30, 'Iterações datadas e critérios explícitos evitam perda de decisões e permitem rastrear a evolução do projeto.')
      ])
    ],
    [
      q('Qual é a função principal de um thumbnail na fase inicial de concept art?', ['Entregar arte final', 'Testar rapidamente composições e direções sem investimento Alto', 'Substituir a planta baixa', 'Definir a mixagem de áudio'], 1, 'A rápida multiplicidade de opções permite escolher a direção mais forte antes de detalhar.'),
      q('Um ambiente "habitável" convence principalmente por:', ['Alta saturação uniforme', 'Coherence entre função, materiais, desgaste, circulação e escala', 'Ausência de sombras', 'Simetria perfeita'], 1, 'Pistas de uso e história do espaço tornam o mundo verificável e crível.'),
      q('Vistas de produção e callouts servem para:', ['Substituir a interpretação artística', 'Orientar equipes de modelagem, textura e iluminação com decisões explícitas', 'Reduzir a resolução', 'Elencar atores'], 1, 'Documentação técnica traduz conceito em requisitos executáveis.'),
      q('Na criação de criaturas, a lógica biológica contribui para:', ['Eliminar a necessidade de anatomia', 'Tornar locomoção, alimentação e adaptação coerentes com o habitat', 'Garantir que sejam sempre humanoides', 'Ignorar o ambiente'], 1, 'A coerência funcional sustenta a verossimilhança mesmo em criaturas fantásticas.')
    ]),

  c('ilustracao-digital', 'Ilustração Digital', 'Intermediário', 110,
    'Fluxo profissional de ilustração digital: sketchnoteca, construção, cor, textura, acabamento e entrega.',
    'O curso cobre o processo completo da ilustração para editorial, livros, comunicação e produto digital, incluindo preparação de arquivo, camadas, pincéis, gestão de cor e especificações de entrega.',
    'O domínio técnico do meio digital amplia a iterabilidade sem substituir a base desenhística; o curso equilibra método visual e requisitos de produção.',
    ['Organizar fluxo de trabalho em camadas e etapas reversíveis', 'Combinar desenho, cor e textura com hierarquia', 'Adaptar ilustração a formatos editorial e digital', 'Preparar arquivos e entregas conforme especificações técnicas'],
    'Ilustradores, designers, comunicadores visuais e artistas que migram do suporte tradicional.',
    ['Fluxo digital estruturado', 'Tratamento de cor e luz', 'Versatilidade de estilo', 'Entrega técnica profissional'],
    'Fundamentos de desenho e teoria das cores.',
    'Projeto editorial completo: briefing, três thumbnails, sketch aprovado, lineart, colorização com luz e sombra, revisão de leitura e exportação em dois formatos com ficha técnica.',
    BIB_ART,
    [
      m('Setup e fluxo de trabalho', 'Estrutura o ambiente digital e as etapas do projeto.', [
        l('Canvas, resolução e modo de cor', 30, 'Definir dimensão, DPI e espaço de cor no início evita retrabalho na impressão; arquivos para tela e para papel exigem configurações distintas.'),
        l('Organização de camadas e naming', 30, 'Separação por función (sketch, lineart, base, sombra, luz, ajustes) e nomes consistentes tornam o arquivo editável por outras pessoas.'),
        l('Pincéis, pressão e textura', 35, 'Pincéis devem servir à intenção de traço e de matéria; variar opacidade, fluxo e inclinação reproduz nuances do meio tradicional com controle.'),
        l('Do sketch ao clean: decisões de linha', 35, 'A linha final seleciona, simplifica e hierarquiza contornos, preservando a energia do sketch sem poluir a leitura.')
      ]),
      m('Cor, luz e acabamento', 'Constrói profundidade e atmosfera na colorização.', [
        l('Flat colors e bloqueio de valores', 35, 'Definir a paleta plana e testar valores antes de sombrear assegura que a composição funcione mesmo sem acabamento.'),
        l('Sombras, luz e modos de mesclagem', 40, 'Multiplicar, tela, sobrepor e color-dodge produzem resultados distintos, mas a coerência da fonte luminosa prevalece sobre o efeito.'),
        l('Textura, bordas e foco', 35, 'Textura e nitidez devem concentrar-se no ponto focal e diminuir nas peripheral areas, guiando o olhar e evitando ruído uniforme.'),
        l('Ajustes globais e prova de contraste', 30, 'Curvas, balanço de cor e verificação em escala reduzida fecham a etapa de acabamento com critérios de legibilidade.')
      ]),
      m('Estilo, narrativa e versatilidade', 'Desenvolve identidade e adaptação a briefings.', [
        l('Estilo autoral e restrições intencionais', 35, 'Uma linguagem consistente nasce de escolhas repetidas e limites deliberados de forma, linha e paleta, não da soma de referências.'),
        l('Ilustração editorial e comunicação clara', 40, 'Em texto editorial, a imagem deve acrescentar informação ou interpretação sem contradizer o conteúdo e respeitar área reservada para título e legenda.'),
        l('Livros, capas e sequência visual', 40, 'Capas exigem leitura em miniatura e coordenação com tipografia; ilustrações sequenciais exigem ritmo e continuidade de personagens.'),
        l('Revisão, feedback e iteração', 30, 'Separar notas de conteúdo, composição e acabamento transforma feedback subjetivo em tarefas objetivas e priorizadas.')
      ]),
      m('Produção e entrega profissional', 'Fecha o ciclo com rigor técnico e contratual.', [
        l('Preparo para impressão: sangria e CMYK', 35, 'Sangria, margens de segurança, conversão de cor e prova de impressão evitam cortes indesejados e desvios cromáticos.'),
        l('Exportação para web e formatos', 30, 'PNG, JPEG, WebP e SVG atendem a necessidades distintas; otimizar peso sem perder legibilidade é parte da entrega.'),
        l('Arquivo-fonte, licenciamento e organização', 30, 'Definir entrega de fonte editável, escopo de uso e créditos previne conflitos e facilita futuras adaptações.'),
        l('Portfólio e apresentação de projeto', 30, 'Mostrar processo, restrições e solução, e não apenas imagem final, comunica maturidade profissional a clientes e equipes.')
      ])
    ],
    [
      q('Por que configurar canvas, DPI e espaço de cor antes de começar?', ['Porque altera automaticamente o estilo', 'Para evitar retrabalho e garantir conformidade com o destino final (tela ou impressão)', 'Para aumentar a velocidade do processador', 'Para eliminar camadas'], 1, 'A resolução e o perfil de cor devem atender ao meio de publicação desde o início.'),
      q('Na hierarquia de acabamento, nitidez e textura devem concentrar-se:', ['Uniformemente em toda a imagem', 'No ponto focal, reduzindo-se nas áreas periféricas', 'Apenas nas bordas da folha', 'Exclusivamente no fundo'], 1, 'A variação de detalhe e contraste dirige a atenção como uma lente.'),
      q('A sangria (bleed) em arquivo para impressão serve para:', ['Aumentar a saturação', 'Evitar faixas brancas após o corte físico', 'Reduzir o tamanho do arquivo', 'Criar sombra projetada'], 1, 'A arte se estende além da linha de corte para absorver tolerâncias da gráfica.'),
      q('Organizar camadas por função beneficia principalmente:', ['A velocidade de internet', 'A editabilidade e o trabalho colaborativo', 'A resolução da tela', 'A perspectiva dos objetos'], 1, 'Camadas nomeadas permitem ajustes pontuais sem refazer etapas anteriores.')
    ]),

  c('desenho-animacao-2d', 'Desenho e Animação 2D', 'Profissionalizante', 480,
    'Formação completa em animação 2D: desenho, geometria, anatomia, composição, os 12 princípios, timing, keyframes, lip sync, clean-up e curta-metragem.',
    'Esta formação percorre integralmente a cadeia de produção da animação 2D tradicional e digital, desde o desenho de observação e a construção de personagens e cenários até storyboard, animatic, keyframes, interpolation, clean-up, composição e finalização de um curta-metragem autoral.',
    'A animação 2D exige simultaneamente domínio do desenho, compreensão do movimento e disciplina de produção. O curso foi estruturado para que o estudante construa, etapa por etapa, um curta completo com critérios técnicos verificáveis.',
    ['Construir personagens e cenários com coerência gráfica e espacial', 'Aplicar os 12 princípios clássicos da animação com intenção dramática', 'Planejar timing, spacing, keyframes e in-betweens em folha de exposição', 'Produzir lip sync, expressões e atuação de personagens', 'Executar clean-up, composição e finalização de um curta-metragem'],
    'Aspirantes a animadores, ilustradores em transição para movimento, diretores de arte e criadores de curtas e séries animadas.',
    ['Desenho aplicado ao movimento', 'Controle de timing e spacing', 'Atuação e expressão animada', 'Fluxo de produção de curta-metragem'],
    'Fundamentos de desenho recomendados; o curso retoma progressivamente os conteúdos necessários.',
    'Curta-metragem animado de 30 a 60 segundos: roteiro, storyboard, animatic, design de personagens e cenário, folhas de exposição, animação de pelo menos duas cenas com lip sync, clean-up, composição, som e entrega final documentada.',
    BIB_ART,
    [
      m('Fundamentos do desenho para animação', 'Constrói a base gráfica necessária para desenhar volumes em movimento.', [
        l('Gesto, linha de ação e economia de traço', 35, 'No desenho animado, cada pose deve ler-se instantaneamente: a linha de ação define direção e energia, e a economia de traço permite produzir centenas de desenhos sem perda de clareza.'),
        l('Construção geométrica e volumes em rotação', 40, 'Personagens animados giram, inclinam e comprimem-se; construir com esferas, caixas e cilindros mantém a consistência volumétrica mesmo em ângulos extremos.'),
        l('Anatomia artística aplicada à pose', 45, 'Marcos ósseos e grupos musculares orientam o encurtamento e o alongamento do corpo em ação, sustentando a credibilidade de gestos fortes.'),
        l('Perspectiva em cena e movimento de câmera', 40, 'A grelha perspectiva mantém cenário e personagens coerentes durante deslocamentos, aproximações e mudanças de enquadramento.'),
        l('Composição e leitura de silhueta', 35, 'Antes de animar, cada pose-chave precisa ser legível em silhueta e estar composta de modo que o ponto dramático seja percebido sem esforço.')
      ]),
      m('Cor, design e mundo animado', 'Define a identidade visual que será animada.', [
        l('Teoria das cores e paleta de produção', 35, 'Uma paleta limitada com dominante, secundária e acento garante unidade e torna personagens reconhecíveis sobre cenários variados.'),
        l('Design de personagens para movimento', 45, 'Proporções, roupas e acessórios devem ser desenhados pensando em articulação, dobradiças de membros e leitura em rotação, não apenas em pose estática.'),
        l('Design de cenários e camadas de profundidade', 45, 'Cenários de animação organizam planos separáveis (fundo, médio, primeiro plano) que permitem paralaxe e movimentação de câmera com economia.'),
        l('Layout e guias de enquadramento', 40, 'O layout converte storyboard em desenho técnico de cena, definindo campo de câmera, níveis de profundidade, trajetos e área segura de ação.'),
        l('Model sheet e consistência de elenco', 35, 'Folhas de modelo com vistas, expressões e escalas relativas evitam deriva visual ao longo de centenas de desenhos produzidos por etapas.')
      ]),
      m('Narrativa e pré-produção', 'Planeja a ação antes de animar.', [
        l('Roteiro e beats dramáticos', 35, 'A ação animada nasce de beats claros: objetivo, obstáculo, mudança de estado e reação, traduzidos em gestos observáveis.'),
        l('Storyboard Profissional: enquadramento e continuidade', 45, 'O storyboard sequencia planos com indicação de câmera, direção de movimento, diálogo e duração, testando a narrativa em papel antes da produção.'),
        l('Animatic, timing global e trilha guia', 40, 'Montar os desenhos do storyboard em vídeo com áudio provisório revela problemas de ritmo e duração com baixo custo de correção.'),
        l('Folha de exposição e cronograma', 35, 'A exposição registra quadro por quadro, diálogos, níveis de animação e responsáveis, convertendo a intenção em plano executável.')
      ]),
      m('Os 12 princípios e mecânica do movimento', 'Establisha o vocabulário técnico da animação clássica.', [
        l('Squash and stretch e volume constante', 45, 'A deformação elástica expressa peso e impacto, preservando o volume total para que o personagem não pareça murchar ou inchar sem justificativa.'),
        l('Anticipation, staging e follow-through', 45, 'A antecipação prepara o gesto, o staging garante leitura clara da intenção e o follow-through prolonga o movimento em extremidades e acessórios.'),
        l('Overlapping action, drag e secondary action', 45, 'Partes do corpo respondem em tempos distintos ao movimento principal, e ações secundárias reforçam personalidade sem competir com a ação nuclear.'),
        l('Ease in/ease out, arcs e straight ahead vs pose-to-pose', 45, 'Aceleração e desaceleração, trajetórias curvas e a escolha entre animar de frente ou por poses-chave determinam fluidez, peso e controle.'),
        l('Exaggeration, solid drawing e appeal', 45, 'A exaggeration intensifica a leitura emocional, o desenho sólido sustenta volumes tridimensionais e o appeal torna o personagem envolvente sem caricatura gratuita.')
      ]),
      m('Timing, keyframes e atuação', 'Transforma poses em performance animada.', [
        l('Timing, spacing e sensação de peso', 50, 'O número de quadros e a distribuição entre poses constroem peso: spacing cerrado no início e fim e aberto no meio comunica aceleração e inércia.'),
        l('Keyframes, breakdowns e in-betweens', 50, 'Keyframes fixam extremos e contatos, breakdowns definem o caminho entre eles e os in-betweens preenchem a interpolação respeitando arcos e volumes.'),
        l('Animação de personagens: caminhada e corrida', 55, 'Contato, passagem, elevamento, afundamento e impulsão compõem o ciclo de marcha, cuja variação de postura e ritmo caracteriza idade, peso e emoção.'),
        l('Expressões faciais e linguagem corporal', 50, 'A face e o corpo devem coincidir na intenção: microvariações de sobrancelha, pálpebras, ombros e peso sustentam a leitura do subtexto.'),
        l('Lip sync e sincronização com diálogo', 50, 'Visemas são pos-chave de boca sincronizadas ao áudio com leve antecedência, preservando a expressão e a personalidade do personagem durante a fala.')
      ]),
      m('Clean-up, pós-produção e curta', 'Leva o projeto da linha limpa à entrega final.', [
        l('Clean-up, line boil e consistência de traço', 45, 'O clean-up redesenha linhas com peso e continuidade uniformes; pequena variação controlada (line boil) evita rigidez mecânica sem gerar tremor.'),
        l('Colorização, sombras e composição de cenas', 45, 'Pintura de células ou camadas digitais, sombras coerentes com a luz do layout e composição final integram personagens e cenários ao mesmo espaço.'),
        l('Câmera, efeitos e integração de som', 40, 'Move de câmera, profundidade de campo, efeitos ópticos, Foley, música e mixagem de diálogos fecham a experiência audiovisual.'),
        l('Revisão de movimento, QC e entrega do curta', 45, 'Checagem de continuidade, saltos involuntários, sincronia, níveis de áudio e especificações de exportação precede a apresentação pública.'),
        l('Projeto integrador: produção do curta-metragem', 60, 'Consolidação de todo o processo: do roteiro e animatic às folhas de exposição, animação, clean-up, som e entrega documentada do curta.')
      ])
    ],
    [
      q('No princípio de squash and stretch, o que deve permanecer aproximadamente constante?', ['A posição do personagem na tela', 'O volume total da forma deformada', 'A velocidade de reprodução', 'O número de keyframes'], 1, 'A compressão em um eixo compensa-se com expansão nos demais para preservar massa e volume.'),
      q('A diferença principal entre timing e spacing é:', ['Timing é a cor, spacing é o som', 'Timing é a duração da ação; spacing é a distribuição espacial das posições entre quadros', 'São sinônimos', 'Timing vale apenas para cenários'], 1, 'Timing define quantos quadros e quanto tempo; spacing define como esses quadros se distribuem no espaço.'),
      q('Em uma folha de exposição, os keyframes têm a função de:', ['Preencher todos os quadros intermediários', 'Definir as poses extremas e os tempos significativos da ação', 'Substituir o storyboard', 'Armazenar apenas diálogos'], 1, 'Keyframes estabelecem extremos e tempos; breakdowns e in-betweens completam o percurso.'),
      q('Por que o animatic é produzido antes da animação final?', ['Porque substitui o clean-up', 'Para validar ritmo, duração e narrativa com baixo custo de revisão', 'Porque é exigido apenas para som', 'Para eliminar a necessidade de layout'], 1, 'Testar a sequência em vídeo com áudio provisório expõe falhas de timing antes de desenhar centenas de quadros.')
    ], 1),

  c('animacao-tradicional-quadro-a-quadro', 'Animação Tradicional Quadro a Quadro', 'Avançado', 200,
    'Técnicas de animação artesanal em papel: folha de exposição, peg-bar, bucle, animação direta e câmera de rostrum.',
    'O curso dedica-se ao ofício da animação tradicional sobre papel, cobrindo preparação de folhas, registro em peg-bar, técnica de bucle e pontilhado, animação straight-ahead e pose-to-pose, e captura quadro a quadro.',
    'Dominar o processo artesanal aprofunda a compreensão de espaço e tempo e permite produzir animação com qualidade independente de software específico.',
    ['Preparar folhas, registros e folha de exposição', 'Executar técnica de bucle e animação direta', 'Controlar volume e registro entre desenhos consecutivos', 'Capturar e revisar sequência em câmera de rostrum'],
    'Animadores, arte-educadores e artistas interessados em técnica artesanal e experimentação.',
    ['Ofício manual e precisão de registro', 'Controle de volume em sequência', 'Gestão de tempo quadro a quadro', 'Captura analógica/digital de desenho'],
    'Desenho de observação e noções dos princípios clássicos da animação.',
    'Ciclo de animação artesanal de 48 quadros em papel com folha de exposição, teste em pencil test, revisão e captura final.',
    BIB_ART,
    [
      m('Materiais e bancada', 'Prepara o espaço e os instrumentos de trabalho.', [
        l('Papel, grafite, lp e peg-bar', 30, 'Papel de animação com furação padronizada e grafite de dureza adequada permitem múltiplas correções sem rasgar; o peg-bar fixa o registro entre folhas.'),
        l('Folha de exposição e numeração de quadros', 30, 'A exposição relaciona cada desenho ao tempo de tela, indicando holds, duplicações, diálogo e nível de animação.'),
        l('Lightbox, mesa de luz e verificação de volume', 35, 'A luz de fundo permite comparar folhas sobrepostas e detectar deslocamentos de contorno e flutuação de volume antes do teste.'),
        l('Ergonomia e ritmo de produção diária', 25, 'Postura e sequência de trabalho estáveis sustentam a produção de dezenas de desenhos sem fadiga e com consistência de traço.')
      ]),
      m('Técnicas de desenho em sequência', 'Ensina os métodos construtivos da animação manual.', [
        l('Bucle e pontilhado (tie-down)', 45, 'O bucle repete contornos de referência por sobreposição sucessiva, garantindo estabilidade de registro; o pontilhado marca pontos de passagem entre extremos.'),
        l('Pose-to-pose e extremos', 45, 'Definir primeiro as poses-chave e depois preencher garante controle de composição, especialmente em gestos complexos e mudanças de ângulo.'),
        l('Straight-ahead e busca de descoberta', 45, 'Animar em sequência contínua produz fluidez e espontaneidade, adequada a fogo, água, cabelos e movimentos orgânicos menos previsíveis.'),
        l('Controle de registro e correção de slide', 40, 'Desvios acumulados de posição (slide) são corrigidos confrontando marcos fixos do corpo contra o desenho anterior.')
      ]),
      m('Tempo, expressão e testes', 'Avalia o movimento em reprodução.', [
        l('Animação em ones, twos e threes', 40, 'Desenhar a cada quadro, a cada dois ou três altera suavidade e orçamento; a escolha depende da velocidade da ação e do estilo do projeto.'),
        l('Pencil test e leitura em velocidade', 40, 'Reproduzir os desenhos antes do clean-up revela erros de timing e arco invisíveis na folha isolada.'),
        l('Arcos de movimento e follow-through manual', 40, 'Traçar a trajetória de extremidades e acessórios evita movimentos lineares artificiais e dá peso aos elementos arrastados.'),
        l('Storyboard e animatic para curtos artesanais', 35, 'Mesmo em produção individual, testar o roteiro em animatic evita anos de desenho sobre uma estrutura fraca.')
      ]),
      m('Captura e finalização', 'Leva o papel ao arquivo final.', [
        l('Câmera de rostrum e iluminação uniforme', 35, 'Fixação do papel, luz sem flicker e exposição constante evitam tremores e variações de brilho entre quadros.'),
        l('Pós-produção: limpeza, cor e som', 40, 'Scan, remoção de poeira, colorização e sincronização de trilha completam a versão final preservando o caráter do traço.'),
        l('Arquivo físico e conservação', 25, 'Acondicionamento em pastas identificado por cena, quadro e data protege a integridade dos originais.'),
        l('Análise crítica do próprio movimento', 35, 'Revisar quadro a quadro e em velocidade normal, com lista de problemas e meta de melhoria, fecha o ciclo de aprendizado.')
      ])
    ],
    [
      q('Qual a função da técnica de bucle na animação em papel?', ['Colorir os desenhos', 'Repetir contornos de referência para manter registro e estabilidade entre folhas', 'Substituir o som', 'Reduzir o número de poses'], 1, 'O bucle mantém ancoradas as partes que não se movem enquanto outras são reconstruídas.'),
      q('Animar "em twos" significa:', ['Desenhar dois personagens', 'Usar cada desenho por dois quadros de projeção (12 desenhos por segundo em 24 fps)', 'Desenhar apenas duas poses', 'Usar duas cores'], 1, 'É o padrão clássico da animação tradicional em 24 quadros por segundo.'),
      q('A animação straight-ahead é mais indicada para:', ['Mudanças bruscas de câmera', 'Movimentos fluidos e orgânicos, como fogo e água', 'Diálogos estáticos', 'Tipografia'], 1, 'A construção sequencial favorece descoberta e continuidade em efeitos orgânicos.'),
      q('O pencil test serve para:', ['Avaliar timing e fluidez antes do acabamento', 'Apenas digitalizar o desenho', 'Escolher o papel', 'Gravar a trilha sonora'], 0, 'Testar o movimento em linha permite corrigir ritmo e arco sem custo de clean-up.')
    ]),

  c('principios-classicos-animacao', 'Princípios Clássicos da Animação', 'Básico', 50,
    'Estudo sistemático dos doze princípios formulados por Disney e sua aplicação em animação 2D, 3D e motion design.',
    'O curso examina cada um dos doze princípios clássicos com exemplos analisados quadro a quadro, exercícios curtos de aplicação e critérios para decidir quando enfatizar ou omitir cada princípio.',
    'Os princípios não são regras rígidas, mas ferramentas de percepção: explicam por que um movimento parece vivo, pesado, intencional ou convincente.',
    ['Identificar os doze princípios em cenas de referência', 'Aplicar cada princípio a exercícios de movimento simples', 'Combinar princípios sem conflito de intenção', 'Justificar escolhas de estilo e exagero'],
    'Iniciantes em animação, designers de movimento, ilustradores e professores de artes visuais.',
    ['Análise quadro a quadro', 'Aplicação prática de princípios', 'Leitura de peso e intenção', 'Vocabulário técnico de movimento'],
    'Nenhum pré-requisito formal.',
    'Caderno de doze exercícios, um por princípio, com análise de referência e aplicação em 24 quadros cada.',
    BIB_ART,
    [
      m('Peso, volume e forma', 'Estuda os princípios ligados à física percebida.', [
        l('Squash and stretch', 25, 'A deformação ao impactar ou acelerar comunica material e peso, mantendo volume constante para preservar a integridade da forma.'),
        l('Anticipation', 25, 'Um movimento preparatório em sentido oposto informa ao espectador a direção e a força do gesto seguinte, aumentando clareza e impacto.'),
        l('Staging', 25, 'Apresentar a ação de modo inequívoco, com silhueta e enquadramento adequados, garante que a intenção dramática seja lida sem ambiguidade.'),
        l('Solid drawing', 25, 'Desenhar formas com consciência de volumes tridimensionais, peso e equilíbrio sustenta a credibilidade em qualquer ângulo.')
      ]),
      m('Tempo e continuidade', 'Analisa os princípios que regem a passagem do movimento.', [
        l('Follow-through e overlapping action', 30, 'Extremidades e elementos soltos continuam em movimento após o corpo parar e respondem com atraso, criando naturalidade e peso.'),
        l('Ease in e ease out', 25, 'Acelerar a partir do repouso e desacelerar até a parada reproduz inércia e evita o aspecto robótico de velocidade constante.'),
        l('Arcs', 25, 'A maioria dos movimentos naturais descreve arcos porque articulações giram em torno de eixos; trajetórias retas parecem mecânicas.'),
        l('Straight ahead e pose to pose', 25, 'Duas estratégias complementares de construção temporal: descoberta contínua ou controle por extremos e interpolation planejada.')
      ]),
      m('Expressão e estilo', 'Explora os princípios que servem à narrativa.', [
        l('Exaggeration', 25, 'Intensificar a forma ou o tempo de uma ação amplifica a leitura emocional sem exigir mais quadros, desde que preservada a coerência do mundo.'),
        l('Secondary action', 25, 'Um gesto de apoio — como ajustar cabelo ou olhar de lado — enriquece personalidade sem desviar a atenção da ação principal.'),
        l('Timing', 30, 'O número de quadros atribuído a cada ação define peso, urgência, idade e estado emocional, sendo o princípio mais determinante da leitura.'),
        l('Appeal', 25, 'Carisma e clareza visual tornam o personagem envolvente; não significa simpatia obrigatória, mas intenção legível e bem construída.')
      ]),
      m('Síntese aplicada', 'Integra os doze princípios em cenas curtas.', [
        l('Leitura de cena: identificação dos princípios', 30, 'Analisar uma sequência de referência quadro a quadro e nomear quais princípios operam em cada gesto treina o olhar técnico.'),
        l('Movimento de salto: combinando princípios', 35, 'Antecipação, squash, arco, timing e follow-through integram-se em um único gesto, demonstrando que os princípios atuam em conjunto.'),
        l('Quando quebrar um princípio', 25, 'Estilos gráficos e intenções específicas podem suspender regras como arcs ou easing, desde que a quebra seja deliberada e coerente.'),
        l('Checklist de revisão de movimento', 25, 'Verificar peso, arco, clareza de pose, continuidade de volume e intenção emocional constitui uma rotina objetiva de qualidade.')
      ])
    ],
    [
      q('Qual princípio explica que extremidades continuam a se mover após o tronco parar?', ['Staging', 'Follow-through', 'Solid drawing', 'Timing'], 1, 'O follow-through e o overlapping action refletem inércia e atraso relativo entre partes do corpo.'),
      q('O princípio do timing refere-se a:', ['Número de quadros e duração atribuídos à ação', 'Quantidade de cores na cena', 'Tamanho do personagem', 'Tipo de papel'], 0, 'Timing define a velocidade e o ritmo e é determinante da percepção de peso e emoção.'),
      q('Trajetórias em arco são preferíveis porque:', ['Ocupam menos folhas', 'Articulações e movimentos naturais giram em torno de eixos', 'São mais fáceis de colorir', 'Eliminam a necessidade de keyframes'], 1, 'O movimento rotacional das articulações produz naturalmente curvas.'),
      q('No squash and stretch, manter o volume constante evita:', ['Movimento em arco', 'A sensação de que o personagem muda de massa ao deformar-se', 'O uso de antecipação', 'A sincronização de som'], 1, 'A compensação entre eixos preserva a integridade física da forma.')
    ]),

  c('storyboard-profissional', 'Storyboard Profissional', 'Intermediário', 90,
    'Tradução do roteiro em sequência visual: enquadramento, continuidade, diagramação de câmera e annotações de produção.',
    'O curso ensina a converter roteiro e intenção dramática em planos desenhados com rigor de continuidade, incluindo regras de eixo, regra dos 180 graus, movimentos de câmera, transições e anotações para equipe.',
    'Storyboard é a planta baixa do filme: permite testar narrativa, ritmo e custo antes de gravar ou animar.',
    ['Converter cenas de roteiro em planos sequenciais', 'Aplicar continuidade de eixo e regra dos 180 graus', 'Indicar movimentos de câmera e transições com notação padrão', 'Apresentar storyboard a direção e equipes de produção'],
    'Cineastas, animadores, diretores de arte, roteiristas e profissionais de comunicação audiovisual.',
    ['Decupagem e continuidade', 'Enquadramento e composição', 'Notação técnica', 'Comunicação visual de intenção'],
    'Noções de desenho e linguagem cinematográfica.',
    'Storyboard completo de uma cena de duas páginas (12 a 16 planos) com notas de câmera, continuidade de eixo, duração estimada e indicações de som.',
    BIB_ART,
    [
      m('Da palavra ao plano', 'Transforma texto narrativo em decisão visual.', [
        l('Análise de roteiro e beats de cena', 30, 'Identificar objetivo do personagem, conflito e ponto de virada permite decidir quais ações merecem plano próprio e qual informação pode ser condensada.'),
        l('Campo, enquadramento e composição', 40, 'Plano aberto, médio, fechado e detalhe controlam a quantidade de informação e a proximidade emocional; a composição dirige o olhar dentro do quadro.'),
        l('Ângulo de câmera e ponto de vista', 35, 'Ângulo baixo, alto, olho ao nível ou subjetiva alteram a relação de poder e identificação entre espectador e personagem.'),
        l('Duração e ritmo de decupagem', 30, 'A quantidade de planos e sua duração constroem ritmo: planos curtos aceleram e fragmentam, planos longos permitem observação e tensão.')
      ]),
      m('Continuidade e eixo', 'Garante que a sequência seja lida sem confusão espacial.', [
        l('Regra dos 180 graus e linha de eixo', 40, 'Manter a câmera de um mesmo lado da linha que liga os personagens preserva a direção de olhar e de deslocamento entre cortes.'),
        l('Continuidade de olhar, gesto e objeto', 35, 'Posição das mãos, direção do olhar e estado de objetos devem coincidir entre planos consecutivos, ou a quebra deve ser motivada.'),
        l('Match cut e transições funcionais', 35, 'Cortes por semelhança de forma, movimento ou som suavizam saltos temporais e conectam ideias sem explicação verbal.'),
        l('Direção de movimento e entrada/saída de quadro', 30, 'A direção em que personagens entram e saem mantém a coerência geográfica da cena e orienta a continuidade espacial.')
      ]),
      m('Movimento de câmera e notação', 'Padroniza a comunicação técnica do storyboard.', [
        l('Pan, tilt, dolly, zoom e crane', 40, 'Cada movimento produz efeito perceptual distinto: deslocamento de câmera altera perspectiva, enquanto zoom apenas amplia a imagem.'),
        l('Setas, abreviações e legenda de plano', 30, 'Notação consistente de movimento, diálogo, som e número de plano permite que toda a equipe interprete o board sem ambiguidade.'),
        l('Prancha, proporção de aspecto e área segura', 30, 'Respeitar a proporção final de exibição e as margens de segurança evita que elementos essenciais sejam cortados.'),
        l('Storyboard para animação e para live action', 35, 'Na animação o board define poses e trajetos; em imagem real inclui marcações de elenco, equipamento e restrições de locação.')
      ]),
      m('Apresentação e revisão', 'Submete o board a teste e iteração.', [
        l('Animatic e leitura de ritmo', 35, 'Sequenciar os desenhos com áudio e tempo aproximado avalia se a história se compreende e se o ritmo sustenta o interesse.'),
        l('Diagnóstico de problemas narrativos', 35, 'Planos redundantes, ambiguidade de eixo e excesso de exposição são corrigidos no papel a custo mínimo.'),
        l('Apresentação a direção e argumentação', 30, 'Justificar cada escolha por objetivo dramático e viabilidade técnica-transforma o board em ferramenta de decisão colaborativa.'),
        l('Versões, arquivamento e passagem ao layout', 30, 'Versionamento claro e notas consolidadas evitam que a equipe de produção trabalhe com referências desatualizadas.')
      ])
    ],
    [
      q('Qual é o objetivo da regra dos 180 graus?', ['Limitar o número de planos', 'Manter a consistência de direção de olhar e movimento entre cortes', 'Impedir o uso de close', 'Definir a iluminação'], 1, 'Criteria de permanecer no mesmo lado do eixo evita inversões confusas de orientação espacial.'),
      q('A diferença perceptiva entre dolly e zoom é que o dolly:', ['Aumenta a saturação', 'Altera a perspectiva pela mudança física de posição da câmera', 'Não altera o enquadramento', 'Serve apenas para áudio'], 1, 'A aproximação física modifica relações de paralaxe entre planos; o zoom apenas amplia a projeção.'),
      q('Um match cut conecta dois planos por:', ['Mesma cor de fundo apenas', 'Semelhança de forma, gesto ou som', 'Igual duração obrigatória', 'Mesmo ator'], 1, 'A correspondência visual ou sonora cria continuidade associativa entre cenas.'),
      q('O animatic é utilizado para validar:', ['Apenas a paleta', 'Ritmo, duração e inteligibilidade da sequência antes da produção pesada', 'O contrato de distribuição', 'A afinação dos instrumentos'], 1, 'A montagem provisória com desenhos e áudio testa a estrutura narrativa com baixo custo.')
    ]),

  c('animacao-de-personagens', 'Animação de Personagens', 'Avançado', 200,
    'Atuação animada: peso, equilíbrio, locomoção, gestos, expressão e construção de performances com arco dramático.',
    'O curso aprofunda a animação de personagens como atuação: do controle de peso e das fases da caminhada à construção de performances que revelam personalidade, emoção e mudança de estado ao longo de uma cena.',
    'Animar um personagem é dirigi-lo: cada decisão de tempo, postura e olhar comunica o que o personagem quer, sente e esconde.',
    ['Construir ciclos de locomoção com peso e personalidade', 'Animar gestos com antecipação, follow-through e arco', 'Coordenar expressão facial e corporal com subtexto', 'Dirigir uma performance completa com arco emocional'],
    'Animadores intermediários de 2D e 3D que desejam elevar a qualidade de atuação.',
    ['Atuação por pose e intenção', 'Análise de peso e equilíbrio', 'Performance emocional', 'Direção de elenco animado'],
    'Princípios clássicos da animação e desenho/anatomia artística.',
    'Cena de atuação de 10 a 15 segundos: um personagem entra, reage a uma notícia e muda de decisão, com documentação de poses-chave, arco emocional e folha de exposição.',
    BIB_ART,
    [
      m('Peso, equilíbrio e postura', 'Fundamenta a credibilidade física da atuação.', [
        l('Centro de gravidade e linha de peso', 40, 'A postura é lida pelo alinhamento entre centro de massa e base de apoio; deslocá-lo cria intenção de movimento, tensão ou instabilidade.'),
        l('Contato com o chão e compressão de apoio', 40, 'O peso comprime joelhos, tornozelos e sola do pé no contato, e o deslocamento do solo em relação ao corpo denuncia deslizamento involuntário.'),
        l('Contrapposto e distribuição de peso', 35, 'Deslocar o peso para um lado gera compensações em pelve, tórax e ombros que tornam a pose natural e carregada de intenção.'),
        l('Apoio em objetos e propriedade', 35, 'Encostar, empurrar ou sentar exige transferência real de carga, com deformação de superfícies e reação do corpo.')
      ]),
      m('Locomoção e ritmo', 'Constrói deslocamentos expressivos.', [
        l('Ciclo de caminhada: contato, passagem, subida, descida', 50, 'Os quatro marcos do ciclo definem altura, inclinação do tronco, balanço de braços e tempo relativo de apoio duplo e transferência.'),
        l('Variações de caminhada por personagem', 45, 'Idade, peso, cansaço, confiança e humor alteram passada, altura da cabeça, amplitude de braços e tempo de contato.'),
        l('Corrida, salto e aterrissagem', 50, 'A corrida elimina apoio duplo e introduz voo; o salto exige antecipação profunda, compressão no lançamento e absorção no impacto.'),
        l('Viradas, paradas e mudança de direção', 45, 'Mudar de direção envolve desaceleração, transferência de peso e redirecionamento do olhar antes do corpo acompanhar.')
      ]),
      m('Gesto, expressão e subtexto', 'Conecta o corpo à intenção dramática.', [
        l('Acento tônico do gesto e acting beats', 40, 'Cada gesto possui preparação, pico de expressão e resolução; distribuir esses instantes no tempo constrói a pontuação da atuação.'),
        l('Olhar, piscar e atenção', 40, 'O olhar antecipa o movimento do corpo e revela o alvo da atenção; piscadas e microexpressões humanizam e marcam mudanças de pensamento.'),
        l('Mãos e comunicação não verbal', 40, 'Mãos carregam enorme carga expressiva: abertura, tensão, peso e direção devem coerar com a emoção e o status do personagem.'),
        l('Expressão facial e coerência corporal', 45, 'Sobrancelhas, pálpebras, mandíbula e boca não atuam isoladas: contradições entre face e postura comunicam conflito ou subtexto.')
      ]),
      m('Performance e direção', 'Integra técnica e narrativa em uma cena.', [
        l('Arco emocional em poucos segundos', 45, 'Uma cena curta ainda exige mudança: estado inicial, estímulo, reação e estado final devem ser legíveis apenas pelas poses.'),
        l('Contraste de ritmo e silêncio ativo', 35, 'Pausas e holds bem dosados amplificam o peso de uma reação; animar continuamente sem pausas dilui o impacto dramático.'),
        l('Interação entre dois personagens', 45, 'Ações de um personagem provocam reação no outro com atraso e compensação, estabelecendo relação e dominância na cena.'),
        l('Revisão de acting: do pencil test à entrega', 40, 'Avaliar a performance sem som e depois com áudio separa problemas de leitura corporal de problemas de sincronia.')
      ])
    ],
    [
      q('Na caminhada, o que ocorre durante a fase de passagem (passing pose)?', ['Ambos os pés estão em contato', 'Uma perna apoia o peso enquanto a outra passa à frente', 'O personagem está em voo', 'Os braços ficam imóveis'], 1, 'A passagem sustenta o corpo sobre um membro enquanto o outro se desloca.'),
      q('O centro de gravidade deslocado para fora da base de apoio indica:', ['Estabilidade perfeita', 'Tendência à queda ou ao início de deslocamento', 'Ausência de peso', 'Fim da animação'], 1, 'O desequilíbrio controlado é o mecanismo que inicia a maioria dos movimentos.'),
      q('Por que o olhar costuma anteceder o movimento do corpo?', ['Porque os olhos são desenhados primeiro', 'Porque a atenção dirige a ação e prepara o espectador para o gesto seguinte', 'Porque a cabeça é mais pesada', 'Por regra de iluminação'], 1, 'A antecipação do olhar cria intenção legível e naturalidade na atuação.'),
      q('Um "hold" bem colocado na animação serve para:', ['Preencher tempo sem informação', 'Dar peso e destaque a uma reação ou decisão dramática', 'Ocultar erro de desenho', 'Substituir o keyframe'], 1, 'A imobilidade relativa funciona como pausa expressiva e contraste de ritmo.')
    ]),

  c('expressoes-faciais-linguagem-corporal', 'Expressões Faciais e Linguagem Corporal', 'Básico', 55,
    'Anatomia da expressão, microexpressões, postura e gesto como instrumentos de comunicação visual.',
    'O curso estuda os músculos faciais e a leitura de expressões universais e culturalmente moduladas, articulando-as à postura, ao gesto e à distância interpessoal.',
    'Expressão e corpo são a camada mais imediata de informação em narrativa visual; representá-los com precisão evita personagens inertes ou emotionalmente ambíguos.',
    ['Identificar grupos musculares envolvidos nas expressões', 'Representar as expressões básicas e combinações matizadas', 'Relacionar postura e gesto a estados internos', 'Aplicar coerência entre face, corpo e contexto'],
    'Animadores, ilustradores, designers de personagens e artistas de quadrinhos.',
    ['Leitura de microexpressões', 'Anatomia facial aplicada', 'Coordenação face-corpo', 'Expressividade controlada'],
    'Fundamentos de desenho e noções de anatomia artística.',
    'Folha de expressões de um personagem original: seis expressões básicas, quatro estados compostos e quatro poses corporais coerentes com cada estado.',
    BIB_ART,
    [
      m('Anatomia da expressão', 'Mapeia os mecanismos físicos da face.', [
        l('Músculos da face e inervação', 30, 'Frontalis, corrugador, orbiculares, zigomáticos e depressores movem sobrancelhas, pálpebras, boca e mandíbula em combinações que geram expressões reconhecíveis.'),
        l('Sobrancelhas e pálpebras como indicadores', 30, 'A posição e a assimetria de sobrancelhas e a abertura palpebral são os sinais mais rápidos de surpresa, raiva, tristeza e desconfiança.'),
        l('Boca, mandíbula e tensão labial', 30, 'Abertura, retração, elevação de cantos e pressão dos lábios matizam expressões e diferenciam sorriso social de expressão genuína.'),
        l('Assimetria e microexpressões', 30, 'Expressões espontâneas raramente são perfeitamente simétricas; pequenas assimetrias e contrações breves aumentam a naturalidade.')
      ]),
      m('Expressões e estados combinados', 'Vai além do catálogo de seis emoções básicas.', [
        l('Alegria, tristeza, raiva, medo, surpresa e desdém', 40, 'Cada expressão básica possui padrão configuracional reconhecível, mas sua intensidade e duração dependem do contexto e da personalidade.'),
        l('Estados compostos e conflito emocional', 40, 'Medo misturado a curiosidade ou raiva contida combinam sinais de regiões distintas da face e exigem hierarquia de leitura.'),
        l('Idade, estilização e deformação facial', 35, 'Prezas, flacidez e proporções alteram a mecânica facial; a estilização pode exagerar um traço sem perder a lógica muscular.'),
        l('Expressão em perfil e três quartos', 35, 'Em ângulos não frontais, a projeção de nariz, arcos superciliares e mandíbula modifica a leitura e exige reconstrução volumétrica.')
      ]),
      m('Corpo, gesto e espaço', 'Integra a face à comunicação corporal.', [
        l('Postura, abertura e fechamento', 35, 'Tórax aberto, ombros elevados, peso recuado ou enrolamento da coluna comunicam confiança, alerta, defesa ou submissão.'),
        l('Gestos de ênfase, regulação e deslocamento', 35, 'Mãos podem ilustrar, pontuar, acalmar ou trair nervosismo; repetição sem variação torna a atuação mecânica.'),
        l('Proxêmica e orientação corporal', 30, 'A distância e o ângulo do corpo em relação ao interlocutor comunicam intimidade, hierarquia e conflito antes da fala.'),
        l('Ritmo respiratório e tensão', 30, 'Respiração visível, rigidez de ombros e peso nos pés traduzem estado interno e conectam expressão facial ao corpo todo.')
      ]),
      m('Aplicação em personagem', 'Consolida coerência e repertório.', [
        l('Expressão característica e variação', 35, 'Cada personagem possui uma configuração neutra e um alcance expressivo próprios, mantidos ao longo de toda a obra.'),
        l('Leitura de referência e estudo de vida', 35, 'Observar pessoas reais em conversa e analisar cenas de referência amplia o repertório além dos esquemas aprendidos.'),
        l('Face e corpo em desacordo: subtexto', 35, 'Quando o corpo nega o que a face afirma, surge ironia, constrangimento ou mentira — recurso poderoso de narrativa.'),
        l('Folha de expressões e banco de poses', 30, 'Organizar um banco visual reutilizável acelera a produção e preserva consistência de elenco.')
      ])
    ],
    [
      q('Qual par de elementos é mais decisivo para a leitura imediata de surpresa?', ['Cor de roupa e fundo', 'Elevação de sobrancelhas e abertura palpebral', 'Direção do vento', 'Comprimento dos braços'], 1, 'A elevação das sobrancelhas e a ampliação dos olhos constituem o padrão configuracional da surpresa.'),
      q('Expressões espontâneas tendem a ser:', ['Perfeitamente simétricas', 'Levemente assimétricas e com microvariações', 'Sempre idênticas entre personagens', 'Independentes do contexto'], 1, 'A assimetria sutil é uma das principais marcas de naturalidade.'),
      q('O que comunica subtexto quando face e corpo divergem?', ['Um erro de desenho', 'Conflito interno, ironia ou dissimulação', 'Falta de luz', 'Mudança de estilo'], 1, 'A divergência entre canais expressivos é recurso clássico de caracterização psicológica.'),
      q('A proxêmica estuda:', ['A mistura de cores', 'O uso do espaço e da distância interpessoal na comunicação', 'A perspectiva de três pontos', 'A anatomia do ouvido'], 1, 'Distância e orientação corporal codificam relação e hierarquia social.')
    ]),

  c('cenarios-para-animacao', 'Cenários para Animação', 'Intermediário', 100,
    'Projeto, construção e pintura de cenários para animação: layout, planos, paralaxe, materiais e integração de personagens.',
    'O curso aborda o cenário como espaço narrativo e como sistema técnico de camadas: pesquisa, perspectiva, layout, design de planos, pintura de fundos, iluminação e adaptação a movimentos de câmera.',
    'Um cenário bem construído situa a história, reforça a atmosfera e reduz drasticamente o custo de animação ao permitir reutilização e separação de planos.',
    ['Projetar ambientes com hierarquia de planos e profundidade', 'Construir layout técnico compatível com câmera e ação', 'Separar camadas para paralaxe e reutilização', 'Integrar personagens ao espaço e à iluminação do fundo'],
    'Artistas de fundo, layout artists, animadores e designers de ambiente para animação e jogos.',
    ['Construção espacial', 'Pintura de atmosfera', 'Pensamento de pipeline', 'Integração personagem-ambiente'],
    'Perspectiva, teoria das cores e ilustração digital básica.',
    'Pacote de cenário: pesquisa, planta de layout, três planos separados (fundo, médio, primeiro plano), pintura final, teste de paralaxe e integração com personagem.',
    BIB_ART,
    [
      m('Espaço e narrativa', 'Define o papel dramático do ambiente.', [
        l('Função narrativa do cenário', 30, 'O espaço revela época, classe, clima e estado de espírito, podendo inclusive atuar como obstáculo ou extensão do conflito do personagem.'),
        l('Pesquisa e involução de referências', 35, 'Arquitetura, fotografia e história fornecem dados concretos que, sintetizados, evitam ambientes genéricos e semanticamente vazios.'),
        l('Hierarquia de planos e profundidade', 35, 'Separar primeiro plano, plano de ação e fundo cria leitura espacial, permite paralaxe e isola a zona onde o personagem se move.'),
        l('Escala e habitação do espaço', 30, 'Portas, móveis, degraus e texturas fornecem medidas humanas implícitas que tornam o ambiente crível e a escala do personagem verificável.')
      ]),
      m('Layout e geometria de produção', 'Prepara o cenário para ser animado.', [
        l('Layout de cena e campo de câmera', 45, 'O layout define enquadramento, linha do horizonte, pontos de fuga e área de ação, servindo de contrato geométrico entre cenário e animação.'),
        l('Câmera multiplana e paralaxe', 40, 'Planos a distâncias diferentes deslocam-se em velocidades distintas quando a câmera se move, produzindo profundidade sem modelagem 3D completa.'),
        l('Panorâmicas e continuidade de fundo', 40, 'Fundos para pan exigem extensão lateral coerente e repetição controlada de elementos sem padrões evidentes.'),
        l('Marcação de área segura e zonas de sombra', 30, 'Delimitar onde o personagem pode circular e onde incidem sombras evita interferência entre pintura e animação.')
      ]),
      m('Luz, cor e materiais', 'Constrói a atmosfera e a integração visual.', [
        l('Plano de luz e coerência com a ação', 40, 'A direção e a temperatura da luz no fundo devem coincidir com as sombras pintadas nos personagens animados sobre ele.'),
        l('Materiais, desgaste e história', 40, 'Tijolo, madeira, metal e tecido envelhecem de modos distintos; marcas de uso tornam o espaço vivido e específico.'),
        l('Perspectiva aérea e atmosfera', 35, 'Reduzir contraste e saturação com a distância e acrescentar névoa ou poeira criam profundidade e clima.'),
        l('Paleta de fundo e separação de personagem', 35, 'O fundo deve sustentar a paleta geral sem competir com a silhueta e a cor do personagem em primeiro plano.')
      ]),
      m('Entrega e integração', 'Fecha o processo em condições de produção.', [
        l('Pintura em camadas e overlays', 35, 'Separar céu, arquitetura, detalhes e elementos animáveis permite ajustes de luz e reaproveitamento entre cenas.'),
        l('Integração com sombra projetada e Foley', 30, 'Sombras do personagem sobre o cenário e consistência entre textura visual e qualidade acústica reforçam a presença no espaço.'),
        l('Teste de movimento de câmera', 35, 'Simular o pan, tilt ou dolly previsto revela bordas descobertas, distorções e falhas de paralaxe antes da animação final.'),
        l('Documentação e biblioteca de ambientes', 30, 'Arquivos organizados por cena,luz e versão permitem consistência e reutilização ao longo de uma série.')
      ])
    ],
    [
      q('Qual a função do plano de ação em um layout de cenário?', ['Pintar o céu', 'Delimitar a zona onde o personagem se movimenta e interage com o espaço', 'Definir a trilha sonora', 'Substituir a perspectiva'], 1, 'Isolar a área de ação permite organizar profundidade, sombras e separação de camadas.'),
      q('O paralaxe em câmera multiplana resulta de:', ['Cores complementares', 'Deslocamento em velocidades diferentes de planos a distâncias distintas', 'Aumento da taxa de quadros', 'Uso de uma única camada'], 1, 'A diferença de velocidade aparente entre planos produz a percepção de profundidade.'),
      q('A luz do fundo deve ser coerente com:', ['Apenas a hora do dia no roteiro', 'A direção e a cor das sombras aplicadas aos personagens sobre o fundo', 'A cor da moldura', 'O tamanho do arquivo'], 1, 'A integração visual depende de uma única lógica luminosa compartilhada por cenário e personagem.'),
      q('Fundos para panorâmica exigem especialmente:', ['Simetria central', 'Extensão lateral contínua sem repetição óbvia', 'Ausência de detalhes', 'Uma única camada'], 1, 'A extensão garante que o deslocamento horizontal de câmera não revele bordas ou repetições artificiais.')
    ]),

  c('clean-up-finalizacao', 'Clean-up e Finalização', 'Básico', 45,
    'Redesenho de linha, controle de traço, pintura de células e conferência técnica antes da composição.',
    'O curso trata da etapa de acabamento da animação 2D: interpretação do rough, padronização de espessura e continuidade de linha, eliminação de tremor involuntário, colorização e checklist de qualidade.',
    'O clean-up não é mero retoque: é uma etapa de tradução que preserva a energia do desenho original e garante consistência para a equipe de cor e composição.',
    ['Interpretar e preservar a intenção do desenho rough', 'Padronizar peso e continuidade de linha', 'Controlar line boil e fechamento de contornos', 'Preparar arte limpa para colorização e composição'],
    'Animadores iniciantes, assistentes de animação e artistas que produzem animação 2D independente.',
    ['Disciplina de linha', 'Fidelidade ao rough', 'Atenção a detalhes técnicos', 'Checklist de QC'],
    'Desenho e noções de animação quadro a quadro.',
    'Sequência de 24 quadros em três etapas (rough, clean-up, cor) com relatório de decisões de linha e checklist de erros corrigidos.',
    BIB_ART,
    [
      m('Leitura do rough', 'Prepara a interpretação antes de traçar.', [
        l('Separação de linhas ativas e construtivas', 25, 'O rough contém linhas de pesquisa, marcas de volume e traços definitivos; o clean-up decide o que permanece e o que se descarta.'),
        l('Preservação de energia e intenção', 30, 'Redesenhar com excesso de rigor pode esterilizar o gesto; a meta é tornar a leitura mais clara sem perder o ritmo do desenho animado.'),
        l('Comparação com poses adjacentes', 30, 'Conferir o desenho com o quadro anterior e o seguinte detecta saltos de volume, deslocamento de marcos e mudanças involuntárias de proporção.'),
        l('Marcação de sobreposições e oclusões', 25, 'Definir qual parte do corpo ou vestuário passa à frente resolve ambiguidades que o rough deixou abertas.')
      ]),
      m('Qualidade de linha', 'Estabelece o padrão técnico do traço.', [
        l('Peso de linha, contraste e hierarquia', 35, 'Contornos externos e áreas de sombra podem receber maior peso; linhas internas mais leves mantêm a leitura sem endurecer a forma.'),
        l('Fechamento de contornos e cantos', 30, 'Linhas que não se encontram produzem "buracos" ao colorir digitalmente; o fechamento consistente facilita preenchimento e pintura.'),
        l('Line boil controlado', 30, 'Pequena variação orgânica de traço dá vida à animação, mas oscilação aleatória e excessiva gera tremor visual e distrai.'),
        l('Espessura constante em 2D digital', 30, 'Ferramentas de vetor e pincéis com pressão exigem controle para que o traço não varie de modo involuntário entre quadros.')
      ]),
      m('Cor e acabamento', 'Prepara a sequência para composição.', [
        l('Pintura de células e limites de cor', 35, 'A cor deve respeitar rigorosamente os contornos limpos, com atenção a vazamentos e áreas oclusas.'),
        l('Sombras e luz coordendas com o cenário', 35, 'Sombras de forma e sombras projetadas seguem a fonte luminosa definida no layout e no fundo pintado.'),
        l('Efeitos de linha e cor de contorno', 30, 'Em certos estilos, o contorno muda de cor conforme a iluminação ou a profundidade, reforçando atmosfera e integração.'),
        l('Revisão final quadro a quadro', 30, 'Reproduzir a sequência limpa antes de entregar detecta piscadas de cor, falhas de fechamento e inconsistências de traço.')
      ]),
      m('Fluxo e conferência', 'Organiza o trabalho em condições de equipe.', [
        l('Nomenclatura e entrega de arquivos', 25, 'Sequência numerada por cena e quadro, com camadas nomeadas, evita perdas e facilita a composição automatizada.'),
        l('Checklist de QC para clean-up', 25, 'Volume, registro, contorno fechado, peso de linha, sombra e numeração formam uma lista objetiva de verificação.'),
        l('Comunicação com animador e direção', 25, 'Dúvidas sobre intenção de pose ou oclusão devem ser resolvidas antes de refazer dezenas de quadros.'),
        l('Ritmo e organização de produção', 25, 'Trabalhar por blocos de cena e revisar a cada etapa reduz retrabalho e mantém consistência ao longo de semanas.')
      ])
    ],
    [
      q('O que o clean-up deve preservar do desenho rough?', ['Todas as linhas de construção', 'A energia e a intenção do gesto, eliminando traços provisórios', 'Apenas a cor', 'O tamanho do papel'], 1, 'O objetivo é clareza e consistência sem esterilizar a expressividade da animação.'),
      q('Por que fechar os contornos antes da colorização?', ['Para aumentar o contraste', 'Para evitar vazamentos e facilitar preenchimento preciso', 'Para mudar a perspectiva', 'Para reduzir quadros'], 1, 'Contornos abertos impedem o preenchimento automático e geram falhas visíveis na cor.'),
      q('O line boil excessivo produz:', ['Maior fluidez sempre', 'Tremor e instabilidade visual que distraem da ação', 'Sombras mais suaves', 'Perspectiva correta'], 1, 'A variação deve ser sutil e deliberada, não aleatória.'),
      q('Ao limpar uma sequência, comparar quadros adjacentes ajuda a detectar:', ['O preço do material', 'Saltos de volume e deslocamento de marcos', 'O idioma do diálogo', 'A resolução do monitor'], 1, 'A continuidade entre quadros é o principal critério de controle de qualidade.')
    ]),

  c('animacao-3d', 'Animação 3D', 'Avançado', 240,
    'Rigging, animação de personagens e criaturas em ambiente tridimensional: controle, cinematografia e renderização.',
    'O curso apresenta o pipeline de animação 3D: princípios de espaço tridimensional, rigs de personagem, controles e deformações, animação de corpo e face, simulação secundária, câmera e iluminação para render final.',
    'A animação 3D compartilha os princípios de atuação da 2D, mas acrescenta complexidade de rigging, volumetria real, iluminação física e gerenciamento de cena.',
    ['Compreender hierarquias, transformações e espaços 3D', 'Trabalhar com rigs, controles e deformações', 'Animar personagens com peso, arcos e atuação', 'Configurar câmera, luz e render de sequências animadas'],
    'Animadores 2D em migração, artistas 3D, designers de jogos e cineastas digitais.',
    ['Manipulação 3D e rigging', 'Atuação em volume', 'Cinematografia digital', 'Pipeline e otimização'],
    'Princípios clássicos da animação e noções de modelagem 3D.',
    'Cena 3D animada de 10 segundos com personagem riggado, ciclo de locomoção, gesto expressivo, iluminação, câmera e render final com ficha de pipeline.',
    BIB_ART,
    [
      m('Espaço e controles', 'Estabelece os fundamentos técnicos do meio tridimensional.', [
        l('Eixos, transformações e hierarquias', 35, 'Translate, rotate e scale aplicam-se em espaços local, pai ou mundo; a ordem das transformações e a herança hierárquica determinam o comportamento do rig.'),
        l('Rigs, joints e skinning', 45, 'Esqueletos de controle deformam a malha por pesos de influência (skinning), cuja distribuição define suavidade e colapso em articulações.'),
        l('Constraints, IK e FK', 45, 'Cinemática direta encadeia rotações a partir da raiz; cinemática inversa posiciona o efetor e resolve a cadeia, essencial para apoio de pés e mãos.'),
        l('Controles faciais e blendshapes', 40, 'Blendshapes e joints faciais permitem combinarexpressões e visemas, exigindo organização de sliders e limites para evitar deformações indesejadas.')
      ]),
      m('Atuação e movimento', 'Aplica princípios clássicos ao volume 3D.', [
        l('Peso, centro de massa eoinércia', 45, 'Apesar da liberdade do rig, a leitura de peso depende de deslocamento do centro de massa, compressão de apoio e tempo de aceleração.'),
        l('Arcos e curvas de interpolação', 40, 'Editores de curva (F-curves) controlam easing e breakdowns; tangentes mal ajustadas produzem movimento linear ou saltos de velocidade.'),
        l('Caminhada e corrida com IK de pés', 50, 'Pés com controle IK mantêm contato estável com o solo durante o apoio, enquanto o quadril e o tronco transferem peso e geram inclinação.'),
        l('Movimento secundário e simulações', 45, 'Cabelos, roupas e acessórios podem ser animados manualmente ou simulados, exigindo equilíbrio entre realismo físico e direção artística.')
      ]),
      m('Câmera, luz e render', 'Integra performance à imagem final.', [
        l('Lentes, profundidade de campo e enquadramento', 40, 'Distância focal altera perspectiva e compressão de planos; abertura controla foco e direciona a atenção dentro do quadro.'),
        l('Iluminação física e sombras', 45, 'Luzes de área, direcionais e pontuais com intensidade e temperatura constroem volume; sombras e bounce definem a integração do personagem.'),
        l('Materiais e resposta à luz', 40, 'Roughness, metallic, reflexão e transmissão alteram a leitura de forma e devem acompanhar o estilo definido pela direção de arte.'),
        l('Configuração de render e tempo', 35, 'Amostragem, denoising, resolução e tempo por quadro definem qualidade e viabilidade; testar frames isolados evita surpresas na renderização completa.')
      ]),
      m('Pipeline e entrega', 'Organiza a produção para escala.', [
        l('Nomenclatura, versionamento e referências', 30, 'Padrões de nome para personagens, controles e cenas permitem que animadores, modeladores e iluminadores trabalhem sem conflito.'),
        l('Playblast e revisão de dailies', 35, 'Pré-visualizações rápidas em viewport permitem iterar atuação antes dos testes de luz e do render definitivo.'),
        l('Exportação e integração com composição', 35, 'Sequências de imagem, AOVs e passagens de profundidade alimentam composição, correção de cor e edição final.'),
        l('Otimização de cena e armazenamento', 30, 'Cache de simulações, instanciamento e gestão de texturas mantêm arquivos estáveis e reproduzíveis em diferentes máquinas.')
      ])
    ],
    [
      q('Qual a diferença operacional entre IK e FK em um rig?', ['IK controla cor; FK controla sombra', 'FK encadeia rotações desde a raiz; IK resolve a cadeia a partir da posição do efetor', 'São idênticas', 'IK serve apenas para câmera'], 1, 'A escolha entre IK e FK depende de se o gesto exige posição fixa do efetor ou controle angular direto.'),
      q('O que os pesos de skinning determinam?', ['A cor do material', 'Quanto cada osso influencia cada vértice da malha durante a deformação', 'O tempo de render', 'A resolução da textura'], 1, 'Distribuição inadequada de pesos produz colapso ou dobras artificiais nas articulações.'),
      q('F-curves com tangentes lineares em vez de suaves produzem:', ['Movimento com aceleração orgânica', 'Variação de velocidade abrupta nos keyframes', 'Aumento automático de volume', 'Iluminação mais quente'], 1, 'As tangentes definem a derivada da curva de animação e portanto a suavidade do easing.'),
      q('O playblast tem como finalidade:', ['Substituir o render final', 'Revisar rapidamente atuação e timing em viewport antes de etapas custosas', 'Gerar texturas', 'Mixar áudio'], 1, 'A pré-visualização ágil permite iterar performance sem esperar renderização completa.')
    ]),

  c('modelagem-3d', 'Modelagem 3D', 'Intermediário', 130,
    'Construção de geometria tridimensional: topologia, box modeling, subd, escultura base e preparação para animação.',
    'O curso cobre os fundamentos da modelagem poligonal e por subdivisão, topologia limpa, retopologia, UV mapping e preparação de malhas para deformação e texturização.',
    'A qualidade de uma malha determina o que é possível animar, texturar e otimizar; modelar é projetar geometria com intenção de uso, não apenas reproduzir uma silhueta.',
    ['Construir formas com edge loops e fluxo de topologia', 'Aplicar subdivisão e controlar densidade poligonal', 'Realizar retopologia de esculturas', 'Preparar UVs e deformações para rig e exportação'],
    'Artistas 3D, animadores, designers de produto e criadores de jogos.',
    ['Topologia e fluxo de arestas', 'Síntese volumétrica', 'Retopologia e UV', 'Pensamento de pipeline'],
    'Noções de desenho, geometria e perspectiva.',
    'Modelo de personagem estilizado: blockout, malha de subdivisão com fluxo de articulation, retopologia, UVs organizados e verificação de deformação em poses extremas.',
    BIB_ART,
    [
      m('Fundamentos poligonais', 'Constrói o vocabulário geométrico da modelagem.', [
        l('Vértices, arestas, faces e normal', 30, 'Uma malha poligonal define superfície por faces conectadas; a orientação das normais determina voltas, sombreamento e visibilidade.'),
        l('Box modeling e blockout proporcional', 40, 'Partir de volumes simples e refinar por extrusões e loop cuts estabelece proporções e estrutura antes dos detalhes.'),
        l('Subdivision surface e níveis de suavidade', 40, 'Subdivisão suaviza a malha por interpolação; arestas de suporte (creases ou edge loops próximos) preservam bordas nítidas onde necessário.'),
        l('Topologia e fluxo de arestas', 45, 'Loops circulares ao redor de olhos, boca e articulações permitem deformação limpa e controlam a distribuição de polígonos.')
      ]),
      m('Detalhe, forma e precisão', 'Aprofunda a construção de volumes complexos.', [
        l('Edge loops em articulações e bocas', 45, 'A quantidade e o posicionamento de loops em cotovelo, joelho e comissura labial determinam se a dobra permanece volumétrica ao animar.'),
        l('Simetria, espelho e assimetria intencional', 30, 'Espelho acelera a construção, mas detalhes assimétricos e microvariações evitam o aspecto artificial de simetria perfeita.'),
        l('Curvas, superfícies e conversão para malha', 35, 'Curvas Bézier e NURBS oferecem controle preciso de perfil e são convertidas em geometria para integração e otimização.'),
        l('Boolean, remesh e limpeza de malha', 40, 'Operações booleanas geram topology irregular que deve ser corrigida para evitar artefatos de sombreamento e deformação.')
      ]),
      m('Retopologia e mapeamento', 'Prepara a malha para produção.', [
        l('Da escultura à retopologia', 45, 'A retopologia reconstrói uma malha leve e ordenada sobre uma escultura de alta densidade, preservando forma com fluxo adequado à animação.'),
        l('UV mapping: projeção, seams e distorção', 45, 'Desdobrar a superfície em ilhas UV com costuras discretas e densidade de texel consistente evita estiramento de texturas.'),
        l('Normais, smooth shading e weighting', 35, 'Normais suaves ou por face e pesos de vértice corrigem faceting e definem a transição entre superfícies curvas e planas.'),
        l('Verificação de manifold e integridade', 30, 'Malhas não manifold, faces duplicadas ou buracos causam falhas em exportação, simulação e impressão.')
      ]),
      m('Otimização e entrega', 'Adapta o modelo ao destino final.', [
        l('Orçamento poligonal por plataforma', 30, 'Jogos em tempo real, animação offline e visualização exigem densidades distintas, definidas por orçamento e distância de visualização.'),
        l('Teste de deformação em poses extremas', 40, 'Verificar o modelo com rig em flexão, torção e abertura de boca revela colapsos antes da texturização.'),
        l('Exportação: formatos e escala', 30, 'FBX, OBJ e glTF preservam diferentes conjuntos de dados; unidade, escala e eixo devem ser padronizados entre aplicações.'),
        l('Documentação e organização de cena', 25, 'Coleções, nomes descritivos e notas de montagem facilitam reuso e trabalho colaborativo.')
      ])
    ],
    [
      q('Por que edge loops circulares ao redor de olhos e boca são importantes?', ['Porque reduzem o número de polígonos a zero', 'Porque permitem deformação limpa e controlada durante expressões', 'Porque definem a cor da pele', 'Porque substituem UVs'], 1, 'O fluxo circular acompanha o movimento esfincteriano dessas regiões.'),
      q('Em subdivision surface, o que mantém uma borda nítida?', ['Aumentar o número de faces em toda a malha', 'Arestas de suporte próximas ou creasing', 'Remover normais', 'Usar apenas triângulos'], 1, 'Loops de suporte próximos ou pesos de crease concentram a curvatura na borda desejada.'),
      q('A retopologia é necessária após uma escultura de alta densidade porque:', ['A escultura não tem cor', 'A malha esculpida costuma ter fluxo irregular e densidade inadequada para animação e otimização', 'Esculturas não podem ser salvas', 'Elimina a necessidade de UV'], 1, 'Reconstruir a topologia garante loops funcionais e orçamento poligonal controlado.'),
      q('A densidade de texel em um mapa UV deve ser:', ['Aleatória entre ilhas', 'O mais uniforme possível, priorizando áreas visíveis', 'Sempre máxima em áreas ocultas', 'Independente da resolução'], 1, 'Texels distribuídos de modo consistente evitam nitidez desigual entre regiões do modelo.')
    ]),

  c('escultura-digital', 'Escultura Digital', 'Intermediário', 110,
    'Modelagem orgânica por pincéis virtuais: forma, anatomia, detalhe, máscaras e fluxo de alta para retopologia.',
    'O curso explora a escultura digital como ferramenta de representação orgânica, cobrindo bloqueio de massas, pincéis de construção e refinamento, simetria, máscaras, detalhes de superfície e preparação para retopologia.',
    'A escultura digital permite velocidade de exploração e riqueza de detalhe difíceis de atingir com modelagem poligonal direta, especialmente em personagens e criaturas.',
    ['Bloquear volumes orgânicos com proporção e peso', 'Dominar pincéis de construção, suavização e afiação', 'Criar detalhes de superfície com máscaras e alphas', 'Preparar escultura de alta resolução para retopologia e baking'],
    'Escultores digitais, artistas de personagens, criadores de figuras para impressão 3D e jogos.',
    ['Leitura de massa e anatomia', 'Manipulação orgânica de volume', 'Detalhamento controlado', 'Fluxo high-to-low'],
    'Noções de anatomia artística e modelagem 3D.',
    'Escultura de busto ou criatura original do blockout ao detalhe final, com captura de normal map sobre malha retopologizada.',
    BIB_ART,
    [
      m('Bloqueio e forma', 'Estabelece a arquitetura volumétrica antes do detalhe.', [
        l('Bloqueio de massas e linhas de força', 35, 'A escultura começa por grandes masses e eixos, definindo postura, equilíbrio e proporção antes de qualquer acidente de superfície.'),
        l('DynaMesh, voxel remesh e fusão de volumes', 40, 'Remeshing dinâmico permite fundir blocos e remodelar sem preocupação com topologia durante a fase exploratória.'),
        l('Simetria e painel de referência', 30, 'Simetria acelera o bloqueio anatômico, mas deve ser desativada para introduzir assimetrias e naturalidade nas etapas finais.'),
        l('Anatomia e transições de plano', 40, 'A leitura de ossos e músculos orienta transições entre planos largos e zonas de tensão, evitando superfícies genéricas e infladas.')
      ]),
      m('Pincéis e refinamento', 'Desenvolve controle e vocabulário de superfície.', [
        l('Pincéis de construção, inflate e clay', 40, 'Diferentes pincéis adicionam, deslocam ou acumulam volume com resposta distinta, exigindo pressão e escala ajustadas à etapa.'),
        l('Suavização, afiação e definicão de planos', 35, 'Alternar entre suavizar e endurecer bordas cria contraste entre áreas largas e acidentes nítidos, conduzindo a luz.'),
        l('Máscaras, seleções e deslocamento', 35, 'Máscaras isolam regiões para mover, inflar ou extrair sem afetar o restante da forma, essenciais em dobras e placas.'),
        l('Alphas, texturas e microdetalhe', 35, 'Alphas estampam padrões de pele, poros ou tecido; o detalhe só convence quando subordinado à forma maior.')
      ]),
      m('Detalhe, apresentação e saída', 'Prepara a escultura para uso em produção.', [
        l('Detalhe secundário e hierarquia de leitura', 35, 'Rugas, cabelos e acessórios devem reforçar a silhueta e a narrativa sem fragmentar a leitura da forma principal.'),
        l('Iluminação de apresentação e materiais', 30, 'Uma luz lateral rasante revela planos e imperfeições, facilitando a autocrítica e a comunicação do trabalho.'),
        l('Decimação e baking de mapas', 40, 'Normal, AO e displacement transferem detalhe da escultura de alta densidade para uma malha otimizada, com controle de ray distance e caging.'),
        l('Preparo para impressão 3D', 35, 'Espessura mínima, bases de apoio, orientação e verificação de malha hermética são requisitos para impressão sem falhas.')
      ]),
      m('Prática e método', 'Consolida o ofício por exercícios encadeados.', [
        l('Estudos de crânio e massa facial', 40, 'Esculpir o crânio e reconstruir massas musculares sobre ele establishes estrutura estável para retratos convincentes.'),
        l('Drapeados e tecidos esculpidos', 40, 'Pregas seguem pontos de tensão e gravidade, com espessura e peso que diferenciam tecidos leves de mantos pesados.'),
        l('Criatura original e coerência funcional', 45, 'Estrutura óssea, articulação e adaptação ao ambiente devem sustentar a estética da criatura.'),
        l('Crítica, referências e iteração', 30, 'Comparar a escultura com referências sob a mesma luz torna desvios de proporção e plano imediatamente visíveis.')
      ])
    ],
    [
      q('Por que o bloqueio de massas antecede o detalhamento na escultura digital?', ['Porque o software trava com detalhes', 'Porque proporção, postura e peso determinam a qualidade de tudo que virá depois', 'Porque detalhes não podem ser apagados', 'Porque é obrigatório para exportar'], 1, 'Corrigir proporção após detalhar implica refazer grande parte do trabalho.'),
      q('O baking de normal map tem como objetivo:', ['Aumentar o número de polígonos', 'Transferir detalhe de uma malha de alta densidade para uma malha otimizada', 'Criar animação automática', 'Gerar áudio'], 1, 'O mapa simula o relevo da escultura detalhada sobre uma geometria mais leve.'),
      q('Uma luz lateral rasante é útil na escultura porque:', ['Reduz a memória usada', 'Revela planos, transições e imperfeições de superfície', 'Acelera a retopologia', 'Elimina a necessidade de referência'], 1, 'O contraste rasante evidencia variações sutis de relevo.'),
      q('A simetria deve ser desativada em qual momento?', ['No bloqueio inicial', 'Nas etapas finais, para introduzir variações naturais e assimetria intencional', 'Nunca', 'Apenas ao salvar'], 1, 'Assimetrias controladas aumentam a organicidade e evitam rigidez artificial.')
    ]),

  c('direcao-de-arte-animacao', 'Direção de Arte para Animação', 'Avançado', 180,
    'Visão global de produção: estilo, paleta, linguagem visual, equipas, orçamento e coerência de obra animada.',
    'O curso examina a função do diretor de arte na animação: definir e defender a linguagem visual do projeto, coordenar concept art, personagens, cenários, layout e cor, e garantir coerência ao longo da produção.',
    'Direção de arte é tomada de decisão sistemática sob restrições: transforma intenção narrativa em um sistema visual coerente, produzível e reconhecível.',
    ['Definir bíblia visual e linguagem estilística do projeto', 'Coordenar Departamentos de arte e supervisão de qualidade', 'Planejar viabilidade técnica e orçamentária do estilo', 'Avaliar coerência visual ao longo de cenas e episódios'],
    'Diretores de arte, supervisores de animação, produtores visuais e criadores de séries e longas.',
    ['Visão sistemática e bíblia visual', 'Liderança de equipe multidisciplinar', 'Gestão de restrições de produção', 'Crítica visual fundamentada'],
    'Experiência em concept art, design de personagens ou animação.',
    'Bíblia visual completa de um projeto fictício: premissa, referências, paleta, linguagem de linha, regras de personagem e cenário, plano de produção e critérios de aprovação.',
    BIB_ART,
    [
      m('Visão e sistema visual', 'Constrói a identidade global do projeto.', [
        l('Premissa, tom e público', 30, 'A direção de arte parte da intenção narrativa e do público-alvo, pois determinam densidade de detalhe, contraste, humor e grau de estilização.'),
        l('Bíblia visual e regras de estilo', 40, 'Documento de referência que fixa paleta, proporções, tratamento de linha, luz e exceções permitidas, reduzindo divergências entre artistas.'),
        l('Referências e originalidade', 35, 'Referências devem ser analisadas por função e recombinadas em uma solução própria, evitando pastiche e dependência de um único sucesso do mercado.'),
        l('Coerência e variedade controlada', 35, 'Ambientes e estados emocionais podem variar dentro de um sistema estável; variedade sem regra comum produz fragmentação visual.')
      ]),
      m('Departamentos e pipeline', 'Coordena a cadeia de produção visual.', [
        l('Concept, personagens, cenários e layout', 45, 'Cada etapa recebe decisões da anterior e devolve restrições: um personagem desenhado sem pensar em layout dificulta a cena inteira.'),
        l('Supervisão, dailies e critérios de aprovação', 40, 'Revisões periódicas com checklist visual detectam desvio de estilo cedo e transformam opiniões em encaminhamentos acionáveis.'),
        l('Viabilidade, orçamento e cronograma', 40, 'Complexidade de linha, número de planos, efeitos e nível de detalhe têm custo direto; desenhar o que o plano permite é responsabilidade criativa.'),
        l('Ferramentas, resolução e escalabilidade', 30, 'Padronizar softwares, bibliotecas de pincéis e pipelines de arquivo evita perda de tempo e incompatibilidades na entrega.')
      ]),
      m('Cor, luz e narrativa', 'Usa o sistema visual para servir à história.', [
        l('Arco cromático ao longo da obra', 40, 'A paleta pode evoluir com o estado emocional da narrativa, desde que a mudança seja legível e motivada pelo arco dramático.'),
        l('Direção de luz e contraste por cena', 40, 'Definir regras de iluminação e níveis de contraste por ato garante unidade e reforça a progressão emocional.'),
        l('Hierarquia visual e ponto focal', 35, 'Cada plano deve possuir uma leitura prioritária; excesso de elementos com igual peso visual paralisa a composição.'),
        l('Acessibilidade e leitura em diferentes telas', 30, 'Validar em telas pequenas, contraste reduzido e escala de cinza amplia o alcance e a robustez da obra.')
      ]),
      m('Liderança e entrega', 'Conduz decisões e pessoas.', [
        l('Comunicação de direção e feedback construtivo', 35, 'Criticar a solução com base em critérios do projeto, e não em preferência pessoal, preserva confiança e agilidade da equipe.'),
        l('Resolução de conflitos entre arte e produção', 35, 'Negociar alternativas que preservem a intenção dentro do prazo exige repertório técnico e transparência sobre trade-offs.'),
        l('Apresentação a clientes e investidores', 30, 'Mostrar processo, bíblia visual e provas de conceito reduz risco percebido e alinha expectativas antes da produção.'),
        l('Avaliação pós-produção e lições aprendidas', 30, 'Registrar decisões, custos reais e problemas recorrentes melhora o próximo projeto e amadurece o sistema de trabalho.')
      ])
    ],
    [
      q('Qual é a função de uma bíblia visual?', ['Substituir o roteiro', 'Fixar regras de estilo, paleta, proporção e luz para garantir coerência de produção', 'Listar apenas equipamentos', 'Calcular bilheteria'], 1, 'É o contrato visual que orienta todos os departamentos e reduz interpretações divergentes.'),
      q('A variedade visual em uma obra deve ser:', ['Livre e sem regras', 'Controlada por um sistema coerente de estilo', 'Proibida em todos os atos', 'Determinada apenas pelo orçamento'], 1, 'Mudanças motivadas funcionam quando a identidade do projeto permanece reconhecível.'),
      q('Na supervisão de dailies, o foco principal é:', ['Elogiar o trabalho', 'Detectar desvios de estilo, continuidade e qualidade cedo, com encaminhamentos claros', 'Reescrever o roteiro', 'Contratar elenco'], 1, 'A revisão frequente evita que erros se propaguem por toda a produção.'),
      q('Definir complexidade de estilo levando em conta o plano de produção é uma responsabilidade de:', ['Apenas da contabilidade', 'Da direção de arte, em diálogo com produção', 'Apenas do cliente', 'Do departamento de som'], 1, 'Viabilidade técnica e orçamentária fazem parte do projeto visual responsável.')
    ])
];