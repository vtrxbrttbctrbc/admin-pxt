import { c, m, l, q } from './helpers.js';

const BIB_NEG = [
  'Drucker, P. F. A Prática da Gestão Empresarial. Elsevier, 2011.',
  'Kaplan, R. S. & Norton, D. P. The Balanced Scorecard. Harvard Business Review Press, 1996.',
  'Gitman, L. J. & Zutter, C. J. Principles of Managerial Finance. 15ª ed. Pearson, 2015.',
  'Kotler, P. & Keller, K. L. Administração de Marketing. 16ª ed. Pearson, 2018.',
  'Project Management Institute. A Guide to the Project Management Body of Knowledge (PMBOK Guide). 7ª ed. PMI, 2021.'
];

export default [
  c('administracao-geral', 'Administração Geral', 'Básico', 70,
    'Funções administrativas, estrutura organizacional, processos, liderança e indicadores de desempenho.',
    'O curso apresenta o campo da administração como disciplina prática e científica: planejamento, organização, direção e controle aplicados a organizações de diferentes portes e setores.',
    'Administrar é mobilizar recursos de forma coordenada para atingir objetivos sob incerteza, equilibrando eficiência, eficácia e legitimidade.',
    ['Distinguir eficiência, eficácia e efetividade', 'Aplicar as funções administrativas em casos concretos', 'Descrever estruturas e processos organizacionais', 'Construir indicadores de desempenho coerentes'],
    'Iniciantes em gestão, empreendedores, técnicos e profissionais em transição para funções administrativas.',
    ['Visão sistêmica', 'Diagnóstico organizacional', 'Planejamento e controle', 'Comunicação e liderança'],
    'Nenhum pré-requisito formal.',
    'Diagnóstico administrativo de uma organização fictícia com mapa de processos, matriz de responsabilidades, indicadores e plano de melhoria priorizado.',
    BIB_NEG,
    [
      m('Fundamentos da gestão', 'Define objeto, funções e critérios de resultado.', [
        l('Administração: eficiência, eficácia e efetividade', 25, 'Eficiência relaciona recursos a resultados, eficácia mede o alcance de objetivos e efetividade considera o impacto das metas escolhidas.'),
        l('Planejamento, organização, direção e controle', 30, 'As funções administrativas formam um ciclo contínuo no qual o controle realimenta o planejamento com base em desvios medidos.'),
        l('Níveis hierárquicos e papéis gerenciais', 25, 'Gestão estratégica, tática e operacional diferem quanto ao horizonte, ao grau de incerteza e ao tipo de decisão.'),
        l('Organizações como sistemas abertos', 30, 'A empresa recebe entradas do ambiente, transforma-as e entrega resultados, dependendo de clientes, fornecedores, regulação e sociedade.')
      ]),
      m('Estrutura e processos', 'Analisa como o trabalho é dividido e coordenado.', [
        l('Divisão de trabalho, departamentalização e hierarquia', 30, 'Especialização aumenta produtividade, mas cria necessidade de coordenação e pode gerar silos e sobreposição de funções.'),
        l('Estruturas funcional, divisional e matricial', 35, 'Cada arranjo prioriza uma dimensão — função, produto/mercado ou projeto — com ganhos e custos de coordenação distintos.'),
        l('Mapeamento de processos e fluxo de valor', 35, 'Representar etapas, entradas, saídas e responsáveis torna visíveis esperas, retrabalho e atividades que não agregam valor.'),
        l('Centralização, delegação e autoridade', 30, 'Delegar exige definir limites de decisão, responsabilidade e mecanismos de prestação de contas.')
      ]),
      m('Direção e pessoas', 'Trata da condução de equipes.', [
        l('Liderança, motivação e clima', 30, 'Liderança eficaz combina direção, apoio e credibilidade; motivação depende de objetivos claros, autonomia e reconhecimento.'),
        l('Comunicação organizacional e reuniões', 30, 'Canais, pautas, decisões registradas e feedback reduzem ruído e retrabalho na coordenação de equipes.'),
        l('Gestão de conflitos e negociação', 35, 'Conflitos podem ser disfuncionais ou construtivos; distinguir posições de interesses abre espaço para soluções integrativas.'),
        l('Cultura organizacional e mudança', 30, 'Normas e valores informais moldam comportamentos mais do que documentos oficiais, exigindo gestão explícita em processos de mudança.')
      ]),
      m('Controle e melhoria', 'Fecha o ciclo com medição e correção.', [
        l('Indicadores: eficiência, qualidade, prazo e custo', 35, 'Um KPI útil possui fórmula, fonte, responsável, periodicidade e interpretação clara, evitando otimização local.'),
        l('Orçamento e acompanhamento orçamentário', 30, 'Comparar previsto e realizado e investigar desvios significativos transforma o orçamento em ferramenta de gestão.'),
        l('Ciclo PDCA e melhoria contínua', 30, 'Planejar, executar, verificar e agir estrutura experimentos pequenos e acumulação de aprendizado.'),
        l('Tomada de decisão e análise de risco', 35, 'Decisões sob incerteza devem explicitar critérios, alternativas, probabilidade e reversibilidade.')
      ])
    ],
    [
      q('A diferença entre eficiência e eficácia é que eficiência trata de:', ['Atingir a meta', 'Relação entre recursos consumidos e resultados obtidos', 'Escolher metas relevantes', 'Apenas lucro'], 1, 'Eficiência é "fazer certo"; eficácia é "fazer o que deve ser feito".'),
      q('Em uma estrutura matricial, o gestor de projeto normalmente:', ['Tem autoridade funcional total', 'Compartilha autoridade com gestores funcionais', 'Não se comunica com a área', 'Substitui toda a hierarquia'], 1, 'A matriz combina coordenação por projeto e por função, exigindo negociação de prioridades.'),
      q('Um bom indicador de desempenho deve incluir:', ['Apenas um número meta', 'Fórmula, fonte de dados, periodicidade, responsável e forma de interpretação', 'Apenas opinião da diretoria', 'Somente dados financeiros'], 1, 'Sem esses elementos, a métrica é ambígua e induce comportamentos indesejados.'),
      q('O ciclo PDCA corresponde a:', ['Planejar, Executar, Verificar, Agir', 'Produzir, Distribuir, Cobrar, Auditar', 'Pagar, Delivery, Controlar, Avaliar', 'Planejar, Decidir, Analisar, Encerrar'], 0, 'A iteração do PDCA sustenta a melhoria contínua baseada em evidência.')
    ]),

  c('contabilidade', 'Contabilidade', 'Intermediário', 130,
    'Partidas dobradas, demonstrações financeiras, balanço, DRE, fluxo de caixa e análise de indicadores.',
    'O curso apresenta a linguagem da contabilidade: registro de fatos administrativos pelo método das partidas dobradas, apuração de resultados e elaboração das demonstrações que retratam a posição patrimonial e financeira da entidade.',
    'A contabilidade é o sistema de informação que traduz a atividade econômica em dados verificáveis, base de decisão de gestores, investidores e órgãos de controle.',
    ['Aplicar o método das partidas dobradas', 'Classificar contas e elaborar balanço e DRE', 'Interpretar fluxo de caixa e capital de giro', 'Calcular e analisar indicadores financeiros'],
    'Estudantes de administração, contabilidade, economia e empreendedores que precisam ler demonstrações.',
    ['Escrituração e classificação', 'Leitura de demonstrações', 'Análise patrimonial', 'Rigor normativo'],
    ['Noções de matemática financeira básica.'],
    'Estudo de caso contábil: registro de operações de uma empresa fictícia, elaboração de balanço, DRE e análise de liquidez e rentabilidade.',
    BIB_NEG,
    [
      m('Fundamentos e escrituração', 'Estabelece o método de registro.', [
        l('Objeto, princípios e convenções contábeis', 25, 'A contabilidade registra o patrimônio e suas variações sob princípios como entidade, continuidade, competência e conservadorismo.'),
        l('Ativo, passivo e patrimônio líquido', 30, 'A equação básica Ativo = Passivo + Patrimônio Líquido expressa a aplicação de recursos e suas fontes em determinada data.'),
        l('Partidas dobradas: débito e crédito', 35, 'Todo fato administrativo afeta pelo menos duas contas com valores iguais, preservando o equilíbrio patrimonial.'),
        l('Livros, planos de contas e documentos', 30, 'Notas fiscais, recibos e contratos sustentam a escrituração organizada por plano de contas coerente com a atividade.')
      ]),
      m('Demonstrações financeiras', 'Apresenta a posição e o resultado.', [
        l('Balanço patrimonial e classificação de contas', 40, 'Ativo e passivo são ordenados por liquidez e exigibilidade, separando circulante e não circulante para leitura da estrutura financeira.'),
        l('Demonstração do Resultado do Exercício (DRE)', 45, 'Receitas, custos, despesas e tributos são apurados pelo regime de competência, revelando margens e resultado do período.'),
        l('Fluxo de caixa: operacional, investimento e financiamento', 45, 'Diferente do resultado contábil, o fluxo de caixa evidencia entradas e saídas efetivas e a capacidade de honrar compromissos.'),
        l('Capital de giro e ciclo operacional', 35, 'A relação entre contas a receber, estoques e fornecedores define o capital imobilizado nas operações e a necessidade de financiamento.')
      ]),
      m('Análise e interpretação', 'Transforma números em diagnóstico.', [
        l('Análise vertical e horizontal', 35, 'A vertical examina a composição percentual de cada demonstração; a horizontal compara períodos para identificar tendências.'),
        l('Indicadores de liquidez e endividamento', 40, 'Liquidez corrente, seca e imediata e participação de capital de terceiros devem ser lidos em conjunto com a natureza do setor.'),
        l('Margens, rentabilidade e retorno', 40, 'Margem bruta, operacional e líquida e retorno sobre ativos ou patrimônio relacionam resultado, vendas e capital investido.'),
        l('Limites da análise contábil', 30, 'Demonstrações históricas e valores contábeis podem divergir do valor de mercado, exigindo cautela e complemento com dados operacionais.')
      ]),
      m('Gestão e conformidade', 'Conecta registros à decisão.', [
        l('Controle interno e segregação de funções', 35, 'Autorização, registro, custódia e conferência separadas reduzem risco de erro e fraude.'),
        l('Orçamento, forecast e custos', 35, 'Classificar custos fixos, variáveis e diretos/indiretos permite projetar resultado e realizar análise de margem de contribuição.'),
        l('Pontualidade fiscal e obrigações acessórias', 30, 'A escrituração deve atender às exigências legais vigentes, com organização documental e revisão periódica.'),
        l('Ética e responsabilidade profissional', 25, 'Fidedignidade, integridade e independência são condições da confiança que a informação contábil deve inspirar.')
      ])
    ],
    [
      q('Pelo método das partidas dobradas, todo registro contábil:', ['Afeta apenas uma conta', 'Possui débitos e créditos de valores iguais', 'Só aumenta o ativo', 'Dispensa documento'], 1, 'A igualdade entre débitos e créditos mantém o equilíbrio da equação patrimonial.'),
      q('A Demonstração do Resultado do Exercício apura:', ['A posição patrimonial em uma data', 'O resultado do período pelo regime de competência', 'Apenas o saldo de caixa', 'A estrutura de capital'], 1, 'A DRE confronta receitas, custos e despesas do exercício.'),
      q('O regime de competência reconhece receitas e despesas:', ['Quando o caixa entra ou sai', 'No período em que o fato gerador ocorre, independentemente do pagamento', 'Apenas no fim do ano', 'Quando o contrato é assinado'], 1, 'Competência associa resultado ao período de geração do direito ou obrigação.'),
      q('A análise vertical de uma demonstração financeira examina:', ['A evolução entre anos', 'A participação percentual de cada item em relação a um total de referência', 'Apenas o lucro', 'O mercado de ações'], 1, 'Padronizar por total permite comparar estruturas entre empresas de portes diferentes.')
    ]),

  c('economia', 'Economia', 'Intermediário', 120,
    'Microeconomia e macroeconomia: oferta e demanda, elasticidade, estruturas de mercado, PIB, inflação e política monetária.',
    'O curso apresenta os modelos centrais da análise econômica, desde a decisão de consumidores e empresas até a determinação do produto, do nível de preços e do emprego agregado.',
    'Economia é o estudo da alocação de recursos escassos e dos incentivos que orientam escolhas; modelos são simplificações úteis, não descrições literais da realidade.',
    ['Analisar equilíbrio de mercado e elasticidades', 'Diferenciar estruturas de mercado e seus efeitos', 'Interpretar indicadores macroeconômicos', 'Explicar canais de política monetária e fiscal'],
    'Estudantes de negócios, economia, ciências sociais e profissionais que desejam ler conjuntura e decisões de mercado.',
    ['Modelagem e incentivos', 'Interpretação de indicadores', 'Análise de política', 'Pensamento crítico sobre modelos'],
    ['Matemática básica e noções de estatística recomendadas.'],
    'Relatório de conjuntura: explicar a trajetória de preço, produto e juros em um cenário hipotético usando modelos de oferta/demanda e indicadores macroeconômicos.',
    BIB_NEG,
    [
      m('Microeconomia: escolha e mercado', 'Modela decisões individuais e sua agregação.', [
        l('Escassez, custo de oportunidade e maximização', 25, 'Toda escolha implica renunciar à melhor alternativa, e agentes comparam benefícios e custos marginais ao decidir.'),
        l('Demanda, oferta e equilíbrio de mercado', 35, 'O cruzamento das curvas determina preço e quantidade de equilíbrio, que se deslocam quando mudam determinantes externos.'),
        l('Elasticidade-preço e elasticidade-renda', 35, 'A sensibilidade da quantidade a variações de preço ou renda determina receita total e estratégia de preço.'),
        l('Utilidade, orçamento e escolha do consumidor', 35, 'A combinacão de preferências e restrição orçamentária define o ponto de escolha e os efeitos substituição e renda.')
      ]),
      m('Firma e estruturas de mercado', 'Analisa produção e poder de mercado.', [
        l('Custos de produção e retornos decrescentes', 35, 'Custos fixos, variáveis, marginais e médios evoluem de modo distinto e orientam decisão de produção de curto prazo.'),
        l('Concorrência perfeita e monopólio', 40, 'Na concorrência perfeita a firma é tomadora de preço; no monopólio, a curva de demanda de mercado confere poder de fixação.'),
        l('Concorrência monopolística e oligopólio', 40, 'Diferenciação de produto e interdependência estratégica explicam publicidade, preços rígidos e decisões de entrada.'),
        l('Falhas de mercado e externalidades', 35, 'Bens públicos, externalidades, assimetria de informação e poder de mercado justificam, com limites, intervenção pública.')
      ]),
      m('Macroeconomia: agregados', 'Estuda o funcionamento do conjunto da economia.', [
        l('PIB, produto nominal e real', 30, 'O PIB mede o valor de bens e serviços finais produzidos internamente, e o deflator permite separar quantidade de preço.'),
        l('Inflação, desemprego e expectativas', 35, 'A taxa de inflação mede variação geral de preços; desemprego e expectativas influenciam salários e decisões de consumo.'),
        l('Consumo, investimento, gasto público e comércio exterior', 35, 'A demanda agregada reúne componentes que respondem de modo distinto a renda, juros e câmbio.'),
        l('Moeda, crédito e juros', 35, 'A oferta monetária e a taxa de juros afetam custo do capital, investimento e pressão sobre a demanda agregada.')
      ]),
      m('Política e conjuntura', 'Aplica modelos à discussão de políticas.', [
        l('Política monetária e taxa básica', 35, 'Bancos centrais ajustam juros e liquidez para perseguir estabilidade de preços e atividade, com defasagens de efeito.'),
        l('Política fiscal e multiplicador', 35, 'Gastos e tributos alteram demanda agregada e déficit, com efeitos dependentes do estado da economia e da sustentabilidade da dívida.'),
        l('Câmbio, balanço de pagamentos e comércio', 35, 'A taxa de câmbio afeta exportações, importações e inflação via preços de insumos e bens tradicionáveis.'),
        l('Ciclos econômicos e limites dos modelos', 30, 'Modelos simplificam e podem falhar em choques extraordinários; comparar escolas e evidência empírica evita dogmatismo.')
      ])
    ],
    [
      q('Se o preço de um bem sobe 10% e a quantidade demandada cai 2%, a demanda é:', ['Elástica', 'Inelástica', 'Perfeitamente elástica', 'Unitária'], 1, 'Elasticidade-preço absoluta menor que 1 indica baixa sensibilidade da quantidade.'),
      q('No monopólio, a firma enfrenta:', ['Demanda perfeitamente elástica', 'A própria curva de demanda de mercado, decrecente', 'Preço determinado externamente', 'Custo marginal nulo'], 1, 'A ausência de substitutos próximos confere poder sobre o preço.'),
      q('O PIB real é obtido ao:', ['Somar preços correntes sem ajuste', 'Corrigir o valor nominal por variação de preços (deflator)', 'Subtrair tributos da renda', 'Ignorar exportações'], 1, 'O deflator isola variações de quantidade das variações de preço.'),
      q('Um aumento da taxa básica de juros tende, via canal de crédito, a:', ['Estimular investimento imediatamente', 'Encarecer crédito e conter demanda agregada', 'Reduzir a poupança sempre', 'Eliminar a inflação instantaneamente'], 1, 'Juros maiores elevam o custo de capital e desestimulam gastos financiados, com defasagem.')
    ]),

  c('gestao-financeira', 'Gestão Financeira', 'Intermediário', 130,
    'Valor do dinheiro no tempo, orçamento de capital, estrutura de capital, capital de giro e análise de risco.',
    'O curso apresenta as decisões financeiras centrais da empresa: investimento, financiamento e gestão de liquidez, apoiadas em fluxo de caixa descontado e critérios de risco e retorno.',
    'Finanças empresariais tratam de criar valor com responsabilidade: cada decisão deve ser avaliada pelo fluxo de caixa que gera e pelo risco que assume.',
    ['Calcular valor presente, futuro, VPL e TIR', 'Avaliar projetos de investimento com fluxo de caixa', 'Dimensionar capital de giro e política de crédito', 'Analisar estrutura de capital e custo do capital'],
    'Gestores, analistas financeiros, empreendedores e estudantes de administração e economia.',
    ['Matemática financeira aplicada', 'Avaliação de projetos', 'Gestão de liquidez', 'Disciplina de risco'],
    ['Contabilidade básica e matemática financeira elementar.'],
    'Avaliação de projeto de investimento: projeção de fluxos de caixa, cálculo de VPL e TIR, análise de sensibilidade e recomendação fundamentada.',
    BIB_NEG,
    [
      m('Valor do dinheiro no tempo', 'Base de comparação entre fluxos em épocas distintas.', [
        l('Juros simples, compostos e capitalização', 30, 'Juros compostos aplicam rendimento sobre o montante acumulado, fazendo o tempo afetar exponencialmente o valor futuro.'),
        l('Valor presente e valor futuro', 35, 'Descontar fluxos futuros a uma taxa equivalente permite comparar montantes em uma mesma data de referência.'),
        l('Anuidades e séries uniformes', 35, 'Parcelas periódicas iguais, como financiamentos e arrendamentos, são avaliadas por fatores de anuidade.'),
        l('Taxa nominal, efetiva e inflação', 30, 'A comparação de taxas exige padronizar período de capitalização e distinguir taxa real da nominal.')
      ]),
      m('Orçamento de capital', 'Decide onde investir.', [
        l('Fluxo de caixa livre do projeto', 40, 'Investimentos devem ser avaliados por fluxos incrementais após impostos, incluindo capital de giro e valor residual, não por lucro contábil.'),
        l('Valor Presente Líquido (VPL) e critério de aceite', 45, 'VPL positivo indica que o projeto cria valor acima do custo de capital exigido, sendo critério superior à simples taxa de retorno.'),
        l('Taxa Interna de Retorno (TIR) e payback', 40, 'TIR é a taxa que zera o VPL, podendo ser ambígua em fluxos não convencionais; payback ignora o valor do dinheiro no tempo.'),
        l('Análise de sensibilidade e cenários', 35, 'Testar variações de receita, custo e taxa revela quais premissas dominam o risco do investimento.')
      ]),
      m('Liquidez e capital de giro', 'Garante capacidade de honrar obrigações.', [
        l('Ciclo financeiro e necessidade de capital de giro', 40, 'Prazo médio de recebimento e estoque menos prazo de pagamento a fornecedores determina o intervalo a financiar.'),
        l('Política de crédito e cobrança', 35, 'Ampliar prazo pode elevar vendas, mas aumenta capital imobilizado, inadimplência e custo de financiamento.'),
        l('Gestão de estoques e modelo EOQ', 35, 'Equilibrar custo de pedido, armazenagem e risco de ruptura define o lote econômico e o ponto de reposição.'),
        l('Fluxo de caixa projetado e reserva', 35, 'Projeção rolante de entradas e saídas antecipa déficits e permite planejar linhas de crédito antes da necessidade.')
      ]),
      m('Financiamento e risco', 'Define estrutura de capital.', [
        l('Custo da dívida, custo do capital próprio e WACC', 45, 'O custo médio ponderado de capital combina o custo de cada fonte e serve de taxa de desconto para projetos de risco equivalente.'),
        l('Alavancagem e risco financeiro', 40, 'Dívida pode ampliar retorno sobre patrimônio, mas aumenta rigidez de pagamentos e risco de insolvência.'),
        l('Estrutura ótima de capital e sinalização', 35, 'Na prática, a estrutura equilibra benefício fiscal da dívida, custo de distress e sinais enviados ao mercado.'),
        l('Governança, risco e controladoria', 30, 'Limites de exposição, aprovações e indicadores de alerta protegem a empresa contra decisões concentradas e deterioração silenciosa.')
      ])
    ],
    [
      q('Um projeto com VPL positivo ao descontar pelo custo de capital significa que:', ['A TIR é necessariamente negativa', 'O projeto cria valor econômico acima da taxa mínima exigida', 'O payback é sempre curto', 'Não há risco'], 1, 'VPL > 0 indica retorno esperado superior ao custo de oportunidade do capital.'),
      q('O fluxo de caixa livre para avaliação de um projeto deve considerar:', ['Lucro contábil antes de impostos', 'Fluxos incrementais após impostos, investimento e variação de capital de giro', 'Apenas receita bruta', 'Somente depreciação'], 1, 'Decisões de investimento dependem de caixa incremental, não de contabilidade de accrual.'),
      q('O aumento do prazo médio de recebimento tende a:', ['Reduzir capital de giro', 'Aumentar capital de giro imobilizado e o risco de crédito', 'Eliminar estoques', 'Reduzir o WACC'], 1, 'Vendas demoram mais para converter-se em caixa.'),
      q('Qual limite da TIR justifica usar VPL como critério principal?', ['A TIR ignora impostos', 'Fluxos não convencionais podem gerar múltiplas TIR ou inconsistentes com maximização de valor', 'A TIR não usa dinheiro', 'A TIR exige inflação zero'], 1, 'O VPL mede diretamente o acréscimo absoluto de valor.')
    ]),

  c('empreendedorismo', 'Empreendedorismo', 'Básico', 60,
    'Identificação de oportunidades, modelo de negócios, validação, proposta de valor e primeiros passos operacionais.',
    'O curso apresenta o empreendedorismo como método de redução de risco: descoberta de problema relevante, formulação de proposta de valor, validação com clientes e construção incremental de modelo sustentável.',
    'Empreender não é apenas abrir empresa: é testar hipóteses de valor e viabilidade com disciplina antes de comprometer recursos irreversíveis.',
    ['Identificar problemas e oportunidades com evidência', 'Construir modelo de negócios coerente', 'Validar proposta de valor com clientes reais', 'Dimensionar recursos e riscos iniciais'],
    'Aspirantes a empreendedores, profissionais que criam projetos internos e gestores de inovação.',
    ['Descoberta e validação', 'Modelo de negócios', 'Execução enxuta', 'Gestão de risco'],
    'Nenhum pré-requisito.',
    'Dossiê de validação: entrevistas, definição de problema e persona, proposta de valor, canvas de modelo de negócios, experimento de baixo custo e plano de próximos passos.',
    BIB_NEG,
    [
      m('Oportunidade e problema', 'Começa pela evidência, não pela solução.', [
        l('Empreendedorismo como gestão sob incerteza', 25, 'O empreendedor formula hipóteses testáveis sobre cliente, problema e solução, reduzindo incerteza por experimentos em vez de intuição.'),
        l('Identificação de problemas e jobs-to-be-done', 30, 'Clientes contratam soluções para tarefas e dores específicas; nomear o problema com precisão antecede qualquer produto.'),
        l('Pesquisa com clientes e entrevistas', 35, 'Entrevistas abertas sobre comportamento passado revelam necessidades reais e evitam viés de confirmação em perguntas sugestivas.'),
        l('Análise de mercado e concorrência', 30, 'Mapear alternativas existentes, inclusive o "não consumir", situa a proposta e revela onde há diferenciação possível.')
      ]),
      m('Proposta de valor e modelo', 'Estrutura como a empresa cria e captura valor.', [
        l('Proposta de valor e diferenciação', 35, 'Valor decorre de reduzir custo, ganhar velocidade ou diminuir risco ou entregar benefício distintivo relevante para o segmento.'),
        l('Segmentação e escolha de cliente inicial', 30, 'Focar em um nicho específico permite aprender mais rápido e construir referência antes de expandir.'),
        l('Modelo de negócios: fontes de receita e custos', 40, 'A arquitetura de receita, estrutura de custos, parceiros e canais deve ser coerente com o valor entregue.'),
        l('Economia unitária e escalabilidade', 40, 'Margem por cliente e custo de aquisição determinam se o crescimento gera valor ou amplia prejuízo.')
      ]),
      m('Validação e experimentos', 'Testa antes de investir pesado.', [
        l('Produto mínimo viável e aprendizado validado', 35, 'O MVP entrega o mínimo necessário para testar a hipótese mais arriscada e gerar aprendizado mensurável.'),
        l('Experimentos de baixo custo e métricas', 35, 'Definir hipótese, ação, critério de sucesso e prazo transforma testes em evidência comparável.'),
        l('Pivotar ou perseverar', 30, 'Critérios pré-definidos evitam apego emocional a soluções que o mercado não confirma.'),
        l('Vendas iniciais e feedback de uso', 35, 'O sinal mais forte de valor é disposição de pagar e retenção, não elogios ou intenções declaradas.')
      ]),
      m('Operação e crescimento', 'Prepara a primeira escala.', [
        l('Aspectos legais, tributários e registros', 30, 'Escolha de forma jurídica, enquadramento e licenças deve ser tratada com orientação profissional adequada.'),
        l('Processos mínimos e qualidade', 30, 'Mesmo pequeno, o negócio precisa de rotina de entrega, atendimento e controle de caixa para não degradar a experiência.'),
        l('Aquisição, retenção e canais', 35, 'Conhecer o custo e a qualidade de cada canal evita depender de uma única fonte de clientes.'),
        l('Cultura, ética e sustentabilidade', 30, 'Confiança e reputação são ativos de longo prazo que se constroem desde as primeiras entregas.')
      ])
    ],
    [
      q('O principal objetivo de um produto mínimo viável (MVP) é:', ['Lançar o produto completo com baixo preço', 'Testar a hipótese mais arriscada com o menor esforço e gerar aprendizado', 'Eliminar pesquisa com clientes', 'Maximizar funcionalidades'], 1, 'O MVP é instrumento de validação, não versão reduzida por economia.'),
      q('A economia unitária avalia:', ['O lucro total do mercado', 'A relação entre receita, custo variável e aquisição por cliente', 'Apenas o investimento inicial', 'O número de concorrentes'], 1, 'Sem unidade economicamente sustentável, o crescimento amplia perdas.'),
      q('Em entrevistas de descoberta, é preferível perguntar:', ['Se o cliente compraria o produto no futuro', 'Sobre comportamentos reais e problemas enfrentados no passado', 'Qual preço ele acha bonito', 'Se gosta da ideia'], 1, 'Relatos de comportamento passado são mais confiáveis que predições hipotéticas.'),
      q('Pivotar significa:', ['Mudar a cor do logotipo', 'Alterar componente central do modelo com base em aprendizado validado', 'Aumentar o orçamento', 'Encerrar obrigatoriamente a empresa'], 1, 'O pivô preserva aprendizado e redireciona hipótese ou solução.')
    ]),

  c('marketing-digital', 'Marketing Digital', 'Intermediário', 110,
    'Posicionamento, funil, canais digitais, conteúdo, SEO, mídia paga, analytics e retenção.',
    'O curso estrutura a gestão de marketing digital a partir de segmentação e proposta de valor, conectando conteúdo, busca, mídia paga, e-mail e dados de comportamento a metas de aquisição e retenção.',
    'Canais digitais multiplicam pontos de contato e medição, mas não dispensam estratégia: sem posicionamento claro, aumento de tráfego apenas amplia desperdício.',
    ['Definir segmentação, posicionamento e jornada', 'Planejar conteúdo e presença em canais', 'Aplicar fundamentos de SEO e mídia paga', 'Interpretar funil, atribuição e métricas de retenção'],
    'Gestores de marketing, empreendedores, profissionais de comunicação e analistas digitais.',
    ['Pensamento estratégico', 'Planejamento de canais', 'Leitura de dados', 'Experimentação e otimização'],
    ['Noções de administração ou empreendedorismo recomendadas.'],
    'Plano de marketing digital de 90 dias: personas, jornada, calendário de conteúdo, plano de mídia, KPIs por etapa do funil e orçamento.',
    BIB_NEG,
    [
      m('Estratégia e jornada', 'Define para quem e com que promessa comunicar.', [
        l('Segmentação, targeting e posicionamento', 30, 'Segmentar agrupa necessidades semelhantes, e posicionar ocupa um lugar distinto na percepção do público em relação à concorrência.'),
        l('Proposta de valor e mensagem', 30, 'Uma promessa clara traduz benefício e diferencial em linguagem compreensível, coerente com a entrega real.'),
        l('Jornada do cliente e pontos de contato', 35, 'Da descoberta à recomendação, cada etapa exige informação e estímulo adequados ao grau de intenção.'),
        l('Funil, aquisição e retenção', 35, 'Atrair novos visitantes sem reter clientes gera vazamento caro; LTV e churn devem ser gerenciados junto ao CAC.')
      ]),
      m('Conteúdo e busca', 'Constrói presença orgânica e autoridade.', [
        l('Estratégia de conteúdo e calendário', 35, 'Conteúdo útil responde a dúvidas reais em cada etapa da jornada, com objetivo, público e critério de resultado definidos.'),
        l('SEO técnico, conteúdo e autoridade', 40, 'Rastreabilidade, velocidade, intenção de busca e qualidade da arquitetura da informação determinam visibilidade sustentável.'),
        l('Redes sociais e comunidade', 30, 'Cada plataforma possui linguagem e ritmo próprios; presença eficaz privilegia relevância e conversa sobre volume de postagens.'),
        l('E-mail, CRM e nutrição', 35, 'Relacionamento permissionado permite acompanhar interesse e converter com menor custo do que mídia paga repetida.')
      ]),
      m('Mídia paga e otimização', 'Investe com critério e medição.', [
        l('Objetivos de campanha e estrutura de contas', 30, 'Definir objetivo, público, orçamento e hipótese antes de criar anúncios evita otimizar para a métrica errada.'),
        l('Leilão, CPC, CPM e qualidade do anúncio', 35, 'Custo depende de lance, relevância e experiência, não apenas do valor oferecido por clique.'),
        l('Testes A/B e criação de criativos', 35, 'Testar uma variável por vez com amostra suficiente separa efeito real de flutuação aleatória.'),
        l('Atribuição e modelagem de conversão', 40, 'Atribuir conversão a um único canal pode distorcer decisões; combinar modelos e dados incrementais melhora alocação.')
      ]),
      m('Dados e governança', 'Transforma medição em aprendizagem.', [
        l('Eventos, tags e qualidade de dados', 35, 'Definição consistente de eventos e consentimento protegem a análise de inconsistências e riscos legais.'),
        l('KPIs por etapa e dashboards', 35, 'Alcance, engajamento, CTR, CAC, conversão e retenção devem ser lidos em conjunto, nunca isolados.'),
        l('Privacidade, consentimento e LGPD', 35, 'Coleta e uso de dados pessoais exigem base legal, transparência e respeito às preferências do titular.'),
        l('Planejamento orçamentário e revisão', 30, 'Revisar performance e reallocar investimento periodicamente mantém a operação alinhada a metas.')
      ])
    ],
    [
      q('Qual relação expressa a sustentabilidade econômica de aquisição de clientes?', ['CAC muito acima de LTV', 'LTV superior ao CAC com margem adequada', 'Apenas volume de seguidores', 'Apenas número de posts'], 1, 'O valor gerado por cliente ao longo do tempo precisa superar o custo de adquiri-lo.'),
      q('A segmentação de mercado consiste em:', ['Oferecer o mesmo produto a todos', 'Agrupar consumidores com necessidades e características semelhantes', 'Escolher apenas o canal mais barato', 'Reduzir o preço'], 1, 'Grupos homogêneos permitem posicionamento e mensagem mais relevantes.'),
      q('Em um teste A/B, alterar simultaneamente título, imagem e preço prejudica:', ['A velocidade do site', 'A capacidade de atribuir o resultado a uma causa específica', 'O SEO', 'A privacidade'], 1, 'Isolar variáveis é requisito básico de experimentação controlada.'),
      q('O tratamento de dados pessoais para marketing no Brasil deve observar:', ['Apenas boas práticas informais', 'A Lei Geral de Proteção de Dados (LGPD), com base legal e consentimento quando aplicável', 'Somente regras internacionais', 'Nenhuma norma'], 1, 'A LGPD estabelece princípios, direitos do titular e obrigações para agentes de tratamento.')
    ]),

  c('gestao-de-projetos', 'Gestão de Projetos', 'Intermediário', 110,
    'Escopo, cronograma, custo, riscos, qualidade, stakeholders, ágil e acompanhamento de entregas.',
    'O curso apresenta as práticas de gerenciamento de projetos em abordagens preditivas e adaptativas, articulando definição de escopo, cronograma, orçamento, risco, comunicação e encerramento.',
    'Projetos são empreendimentos temporários criados para entregar resultado específico sob restrições; gerenciar é tornar explícitas e gerenciáveis essas restrições.',
    ['Definir escopo, entregáveis e critérios de aceite', 'Construir cronograma e identificar caminho crítico', 'Planejar custos, riscos e qualidade', 'Aplicar práticas ágeis e acompanhar desvios'],
    'Gestores de projeto, coordenadores, líderes de equipe e profissionais que conduzem entregas complexas.',
    ['Planejamento estruturado', 'Gestão de restrições e risco', 'Comunicação com stakeholders', 'Adaptação e controle'],
    ['Noções de administração recomendadas.'],
    'Plano de projeto completo: termo de abertura, EAP, cronograma com marcos e caminho crítico, matriz de riscos, plano de comunicação e critérios de encerramento.',
    BIB_NEG,
    [
      m('Início e escopo', 'Delimita o que será entregue.', [
        l('Projeto, operação e termo de abertura', 25, 'Projetos têm início e fim definidos e entregam resultado único; o termo de abertura formaliza objetivo, autoridade e patrocinador.'),
        l('Requisitos, entregáveis e critérios de aceite', 35, 'Escopo mal definido gera expectativas divergentes; critérios de aceite verificáveis reduzem conflitos na entrega.'),
        l('Estrutura Analítica do Projeto (EAP)', 35, 'Decompor o trabalho em pacotes gerenciáveis permite estimar custo, tempo, responsáveis e controle com consistência.'),
        l('Stakeholders e mapa de influência', 30, 'Identificar interesses, poder e expectativas orienta a estratégia de comunicação e engajamento.')
      ]),
      m('Tempo, custo e qualidade', 'Estabelece as restrições de execução.', [
        l('Sequenciamento, dependências e marcos', 35, 'A ordem das atividades e suas dependências determinam a viabilidade do cronograma e dos marcos de entrega.'),
        l('Caminho crítico e folga', 40, 'A sequência mais longa define a duração mínima do projeto; atraso em atividade crítica atrasa a entrega final.'),
        l('Estimativa de custos e reservas', 35, 'Estimativas por analogia, paramétrica ou bottom-up diferem em precisão, exigindo reservas para riscos conhecidos e desconhecidos.'),
        l('Plano de qualidade e critérios de conformidade', 30, 'Qualidade é conformidade com requisitos e adequação ao uso, Planejada por padrões, auditorias e revisões.')
      ]),
      m('Riscos, recursos e comunicação', 'Prepara a equipe para incertezas.', [
        l('Identificação e matriz de riscos', 40, 'Probabilidade e impacto priorizam riscos, definindo respostas de evitar, mitigar, transferir ou aceitar.'),
        l('Plano de recursos e alocação', 30, 'Disponibilidade e especialização da equipe limitam o cronograma tanto quanto dependências técnicas.'),
        l('Comunicação, status e escalonamento', 35, 'Frequência, formato e destinatários de relatórios evitam surpresas e permitem decisão tempestiva.'),
        l('Gestão de mudanças e linha de base', 40, 'Mudanças de escopo, prazo ou custo exigem avaliação de impacto e aprovação formal para evitar deriva silenciosa.')
      ]),
      m('Abordagens e encerramento', 'Adapta o método ao contexto.', [
        l('Preditivo, iterativo e ágil', 40, 'Abordagens preditivas favorecem requisitos estáveis; adaptativas lidam melhor com incerteza e entregas incrementais.'),
        l('Scrum e Kanban: papéis, eventos e fluxo', 40, 'Sprints, revisões e limites de trabalho em andamento organizam aprendizado rápido e visibilidade de fluxo.'),
        l('Monitoramento: valor agregado e indicadores', 35, 'Comparar planejado, realizado e custo real antecipa desvios de prazo e orçamento.'),
        l('Encerramento, lições aprendidas e transição', 30, 'Aceite formal, arquivo documental e retrospectiva registram o que funcionou para projetos futuros.')
      ])
    ],
    [
      q('A atividade no caminho crítico possui folga:', ['Máxima', 'Zero, em condições normais de restrição de prazo', 'Sempre negativa', 'Independente do cronograma'], 1, 'Qualquer atraso em atividade crítica propaga-se à data final do projeto.'),
      q('A EAP (Estrutura Analítica do Projeto) é:', ['Um organograma da empresa', 'Uma decomposição hierárquica do escopo em pacotes de trabalho', 'Um relatório financeiro', 'Uma lista de fornecedores'], 1, 'Organiza o trabalho a ser executado e controlado.'),
      q('Uma resposta de "mitigação" a um risco significa:', ['Eliminar sua causa com certeza absoluta', 'Reduzir sua probabilidade ou impacto', 'Transferir a responsabilidade a terceiros', 'Ignorar o risco'], 1, 'Mitigar diminui exposição sem necessariamente eliminar o risco.'),
      q('Qual característica distingue abordagens ágeis da preditiva?', ['Ausência total de planejamento', 'Entregas incrementais e adaptação a requisitos que evoluem', 'Proibição de documentação', 'Foco exclusivo em contratos fixos'], 1, 'O planejamento existe, mas é revisado em ciclos curtos com base em feedback.')
    ]),

  c('recursos-humanos', 'Recursos Humanos', 'Intermediário', 110,
    'Atração, seleção, desenvolvimento, avaliação de desempenho, remuneração, relações trabalhistas e cultura.',
    'O curso apresenta a gestão de pessoas como função estratégica: planejamento de quadros, recrutamento e seleção por competências, integração, treinamento, avaliação, carreira e clima organizacional.',
    'Pessoas não são recurso intercambiável: a qualidade das decisões de gestão de pessoas afeta diretamente desempenho, inovação, retenção e reputação.',
    ['Planejar necessidades de pessoas e competências', 'Conduzir seleção estruturada e integração', 'Desenhar desenvolvimento e avaliação de desempenho', 'Aplicar princípios de remuneração e relações de trabalho'],
    'Gestores de pessoas, líderes de equipe, empreendedores e estudantes de administração e psicologia organizacional.',
    ['Gestão por competências', 'Decisão baseada em critérios', 'Desenvolvimento de liderança', 'Ética e conformidade trabalhista'],
    ['Noções de administração e comunicação.'],
    'Plano de gestão de pessoas: descrição de cargo por competências, guia de entrevista estruturada, matriz de desenvolvimento, ciclo de avaliação e indicadores de clima e retenção.',
    BIB_NEG,
    [
      m('Planejamento e atração', 'Alinha talentos à estratégia.', [
        l('Planejamento de pessoal e mapeamento de competências', 30, 'Antecipar necessidades de funções e competências evita contratações reativas e desalinhadas à estratégia.'),
        l('Descrição de cargos e perfil de competências', 35, 'Definir responsabilidades, requisitos e resultados esperados fundamenta seleção, avaliação e desenvolvimento.'),
        l('Recrutamento, employer branding e fontes', 30, 'Diversificar canais e comunicar proposta de valor realista amplia alcance e qualidade de candidaturas.'),
        l('Triagem e primeira entrevista', 30, 'Critérios objetivos de triagem reduz indiscriminação e padronizam a comparação entre candidatos.')
      ]),
      m('Seleção e integração', 'Decide com método e acolhe.', [
        l('Entrevista estruturada e critérios comportamentais', 40, 'Perguntas padronizadas e evidências de situações anteriores preveem desempenho melhor do que conversa intuitiva.'),
        l('Avaliação técnica, testes e viés', 40, 'Instrumentos devem ser válidos para a função, proporcionales e revisados quanto a vieses de gênero, idade ou origem.'),
        l('Onboarding e primeiros 90 dias', 30, 'Integração planejada de contexto, ferramentas, pessoas e metas acelera produtividade e reduz rotatividade inicial.'),
        l('Contratação, documentação e conformidade', 30, 'Registro formal, exames e obrigações trabalhistas devem seguir a legislação vigente com orientação especializada.')
      ]),
      m('Desenvolvimento e desempenho', 'Constrói capacidade e feedback.', [
        l('Treinamento, mentoria e habilidades', 35, 'Desenvolvimento eficaz parte de diagnóstico de lacunas e define transferência aplicável ao trabalho real.'),
        l('Gestão de desempenho e metas', 40, 'Metas claras, acompanhamento contínuo e feedback específico superam avaliação anual isolada e surpreendente.'),
        l('Plano de carreira e sucessão', 35, 'Trilhas transparentes e mapeamento de sucessores reduzem dependência de indivíduos e aumentam retenção.'),
        l('Feedforward e conversas difíceis', 30, 'Feedback descritivo, focado em comportamento observável e impacto, facilita mudança sem defensividade.')
      ]),
      m('Remuneração, clima e cultura', 'Sustenta engajamento e equidade.', [
        l('Política de remuneração e equidade interna', 35, 'Faixas salariais e critérios transparentes reduzem inconsistências e apoiam equidade e competitividade.'),
        l('Benefícios, reconhecimento e bem-estar', 30, 'Reconhecimento oportuno e condições saudáveis complementam a remuneração sem substituí-la.'),
        l('Clima, engajamento e pesquisa', 35, 'Pesquisas devem gerar planos de ação visíveis; medir sem agir corrói confiança.'),
        l('Ética, diversidade e relações de trabalho', 35, 'Políticas de respeito, prevenção de assédio e diálogo com representações coexistem com obrigações legais.')
      ])
    ],
    [
      q('A entrevista estruturada caracteriza-se por:', ['Perguntas espontâneas diferentes para cada candidato', 'Perguntas padronizadas e critérios de avaliação definidos previamente', 'Ausência de registro', 'Foco apenas em simpatia'], 1, 'Padronização aumenta validade e reduz viés subjetivo.'),
      q('Um bom critério de aceite em avaliação de desempenho é:', ['A percepção geral do gestor', 'Comportamento ou resultado observável, com prazo e padrão definidos', 'A antiguidade do colaborador', 'O número de horas trabalhadas'], 1, 'Critérios explícitos tornam a avaliação justa e acionável.'),
      q('O onboarding bem planejado contribui principalmente para:', ['Reduzir a necessidade de treinamento para sempre', 'Acelerar adaptação, clareza de expectativas e retenção inicial', 'Substituir o contrato de trabalho', 'Eliminar avaliação de desempenho'], 1, 'Os primeiros meses determinam em grande parte a permanência e a produtividade.'),
      q('A equidade interna em remuneração significa:', ['Todos receberem o mesmo salário independentemente do cargo', 'Coerência entre faixas salariais, responsabilidades e critérios transparentes', 'Apenas seguir o salário mínimo', 'Negociar sigilosamente cada caso'], 1, 'Equidade não é uniformidade, mas justificativa consistente de diferenças.')
    ]),

  c('gestao-empresarial', 'Gestão Empresarial', 'Avançado', 180,
    'Estratégia competitiva, governança, excelência operacional, inovação, transformação digital e gestão de crise.',
    'O curso integra as funções administrativas em visão de conjunto: formulação e execução de estratégia, desenho organizacional, melhora de processos, inovação, governança e resiliência.',
    'Gestão empresarial de alto nível exige coerência entre posicionamento, capacidades, processos, pessoas e indicadores, especialmente em ambientes voláteis.',
    ['Formular estratégia a partir de análise externa e interna', 'Alinhar estrutura, processos e indicadores à estratégia', 'Conduzir melhoria operacional e inovação', 'Exercer governança e gestão de crise'],
    'Gestores, diretores, consultores e empreendedores com experiência prévia em administração.',
    ['Visão estratégica integrada', 'Desenho organizacional', 'Execução e governança', 'Resiliência e adaptação'],
    ['Administração Geral, noções de finanças e contabilidade.'],
    'Plano estratégico de uma empresa fictícia: diagnóstico, escolha estratégica, carteira de iniciativas, balance scorecard, riscos e cronograma de execução.',
    BIB_NEG,
    [
      m('Diagnóstico e estratégia', 'Define direção e vantagem sustentável.', [
        l('Análise do ambiente e forças competitivas', 40, 'Estrutura setorial, clientes, fornecedores, entrantes e substitutos determinam a atratividade e os requisitos de competição.'),
        l('Recursos, capacidades e vantagem competitiva', 40, 'Vantagem duradoura nasce de recursos valiosos, raros, difíceis de imitar e organizados para exploração.'),
        l('Estratégias genéricas e posicionamento', 35, 'Liderança de custo, diferenciação e foco exigem alinhamento de toda a cadeia de valor, sob risco de ficar "no meio".'),
        l('Objetivos, metas e desdobramento', 30, 'Traduzir direção em metas por área e período torna a estratégia executável e acompanhável.')
      ]),
      m('Execução e desenho organizacional', 'Transforma intenção em operação.', [
        l('Cadeia de valor e excelência de processos', 40, 'O desempenho competitivo depende de como atividades primárias e de apoio se conectam para entregar valor ao cliente.'),
        l('Estrutura, governança e direito de decisão', 40, 'Clarificar quem decide o quê e com quais limites reduz conflitos e acelera resposta sem perder controle.'),
        l('Alocação de capital e portfólio de iniciativas', 40, 'Priorizar projetos por retorno, risco e alinhamento estratégico evita dispersão de recursos em ações sem impacto.'),
        l('Indicadores e painel de gestão', 35, 'Perspectivas financeira, de cliente, de processo e de aprendizado equilibram resultados de curto e longo prazo.')
      ]),
      m('Inovação e transformação', 'Prepara a empresa para o futuro.', [
        l('Inovação de produto, processo e modelo', 40, 'Inovação não se limita a tecnologia: envolve novas formas de criar, entregar e capturar valor.'),
        l('Gestão de portfólio e experimentação', 35, 'Equilibrar melhorias incrementais e apostas exploratórias exige critérios e tolerância definida para falhas controladas.'),
        l('Dados, automação e inteligência aplicada', 40, 'Transformação digital começa por processos e qualidade de dados, não pela adoção isolada de ferramentas.'),
        l('Cultura, liderança e gestão da mudança', 35, 'Resistência a mudanças diminui quando há propósito claro, participação e segurança psicológica.')
      ]),
      m('Risco, crise e responsabilidade', 'Protege a continuidade e a legitimidade.', [
        l('Gestão de riscos empresariais e controles', 40, 'Mapear riscos estratégicos, operacionais, financeiros e de conformidade permite definir controles proporcionais.'),
        l('Continuidade de negócios e plano de crise', 35, 'Protocolos de comunicação, alternativas operacionais e testes periódicos reduzem dano em eventos adversos.'),
        l('ESG e responsabilidade corporativa', 35, 'Impacto ambiental, social e de governança afeta licença social, custo de capital e reputação de longo prazo.'),
        l('Avaliação de resultados e aprendizado institucional', 30, 'Revisão estratégica periódica confronta premissas com a realidade e ajusta a rota com evidência.')
      ])
    ],
    [
      q('Uma vantagem competitiva sustentável depende de recursos que sejam:', ['Baratos e abundantes', 'Valiosos, raros, difíceis de imitar e bem organizados', 'Visíveis a todos os concorrentes', 'Imitáveis rapidamente'], 1, 'A visão baseada em recursos destaca a dificuldade de replicação como fonte de durabilidade.'),
      q('O balance scorecard contribui ao combinar:', ['Apenas métricas financeiras', 'Perspectivas financeira, cliente, processos e aprendizado', 'Somente indicadores de marketing', 'Apenas metas de produção'], 1, 'O equilíbrio entre perspectivas evita otimizar resultado de curto prazo à custa da capacidade futura.'),
      q('A transformação digital bem conduzida começa por:', ['Compra de software sem diagnóstico', 'Compreensão de processos, dados e problemas de negócio', 'Eliminação de pessoas', 'Cópia de concorrentes'], 1, 'Tecnologia amplia capacidade quando aplicada a uma necessidade claramente compreendida.'),
      q('Um plano de continuidade de negócios deve ser:', ['Guardado sem testes', 'Documentado, testado periodicamente e atualizado', 'Escrito apenas após a crise', 'Responsabilidade exclusiva da TI'], 1, 'Planos não testados falham quando mais são necessários.')
    ]),

  c('direito-empresarial-fundamentos', 'Direito Empresarial: fundamentos', 'Básico', 55,
    'Teoria geral da empresa, sociedades, contratos mercantis, títulos de crédito, propriedade intelectual e falência.',
    'O curso oferece introdução sistemática ao Direito Empresarial brasileiro: conceito de empresário, registro, espécies de sociedade, contratos, títulos de crédito, propriedade intelectual e regimes de insolvência.',
    'Conhecer os fundamentos jurídicos da atividade empresarial reduz riscos de decisões informais e permite dialogar com assessoria jurídica com precisão.',
    ['Distinguir empresário e sociedade empresária', 'Comparar tipos societários e suas responsabilidades', 'Identificar requisitos de contratos e títulos de crédito', 'Reconhecer princípios de propriedade intelectual e insolvência'],
    'Empreendedores, gestores, estudantes de administração e direito e profissionais que lidam com contratos e sociedades.',
    ['Leitura normativa', 'Análise de risco jurídico', 'Vocabulário técnico', 'Decisão informada'],
    'Nenhum pré-requisito. Conteúdo educacional, não substitui assessoria jurídica profissional.',
    'Estudo de caso societário: comparar duas formas de constituição para um empreendimento, apontar responsabilidades, formalidades, tributos e riscos de governança.',
    ['Código Civil Brasileiro (Lei nº 10.406/2002), Livro II – Do Direito de Empresa.', 'Lei nº 11.101/2005 – Recuperação de Empresas e Falência.', 'Lei nº 9.279/1996 – Propriedade Industrial.', 'Lei nº 9.610/1998 – Direitos Autorais.', 'Coelho, F. U. Manual de Direito Comercial. Saraiva.'],
    [
      m('Empresário e estabelecimento', 'Define os sujeitos e o objeto do direito empresarial.', [
        l('Conceito de empresário e atividade econômica organizada', 25, 'Empresário é quem exerce profissionalmente atividade econômica organizada para produção ou circulação de bens ou serviços, distinguindo-se do profissional liberal.'),
        l('Registro empresarial e Nome Empresarial', 25, 'O registro confere publicidade e legitimidade ao exercício da atividade, com proteção ao nome ou razão social utilizada.'),
        l('Estabelecimento, clientela e fundo de comércio', 25, 'O estabelecimento reúne bens e valores organizados para a exploração da atividade, podendo ser transferido contratualmente.'),
        l('Contabilidade e obrigações do empresário', 25, 'A escrituração contábil regular é dever legal e instrumento de prova e controle da atividade empresarial.')
      ]),
      m('Sociedades e governança', 'Compara formas associativas.', [
        l('Sociedade em nome coletivo, em comandita e limitada', 35, 'Diferem quanto à responsabilidade dos sócios e à Administração, com a limitada amplamente utilizada por exigir formalidades específicas.'),
        l('Sociedade Anônima e capital social', 35, 'A S/A divide o capital em ações e admite negociação, com órgãos de Administração e fiscalização definidos em lei e estatuto.'),
        l('Contrato social, quotas e admissão de sócios', 30, 'O contrato social disciplina objeto, capital, administração, retirada e transferência de quotas, prevenindo conflitos.'),
        l('Responsabilidade, abuso de personalidade e desconsideração', 35, 'A autonomia patrimonial pode ser desconsiderada em caso de abuso de direito, confusão patrimonial ou fraude.')
      ]),
      m('Contratos e crédito', 'Regula relações e instrumentos mercantis.', [
        l('Teoria geral dos contratos e boa-fé objetiva', 30, 'Consenso, objeto lícito, capacidade e forma quando exigida sustentam a validade, e a boa-fé guia interpretação e execução.'),
        l('Contratos empresariais típicos', 35, 'Compra e venda, fornecimento, prestação de serviços, locação e franquia possuem regras e cláusulas de risco específicas.'),
        l('Títulos de crédito: conceito e circulabilidade', 35, 'Nota promissória, duplicata e cheque incorporam crédito ao documento, com abstração e requisitos formais rigorosos.'),
        l('Garantias e proteção do crédito', 30, 'Fiança, aval, hipoteca e penhor reduzem risco de inadimplemento, exigindo formalização e registro adequados.')
      ]),
      m('Propriedade intelectual e insolvência', 'Protege ativos e trata de crise.', [
        l('Marcas, patentes e proteção industrial', 30, 'Registro protege sinais distintivos e invenções, com requisitos de novidade, distintividade e uso.'),
        l('Direitos autorais e licenciamento de obras', 30, 'A autoria confere direitos morais e patrimoniais, cuja exploração depende de licença ou cessão documentada.'),
        l('Recuperação judicial e extrajudicial', 35, 'Mecanismos legais buscam preservar a atividade e reestruturar dívidas mediante plano aprovado e cumprido.'),
        l('Falência e liquidação de bens', 30, 'Quando inviável a recuperação, a falência realiza liquidação ordenada do patrimônio e satisfação de créditos segundo a ordem legal.')
      ])
    ],
    [
      q('A limitada caracteriza-se, em regra, pela responsabilidade dos sócios:', ['Ilimitada e solidária por todas as dívidas', 'Limitada ao valor das quotas subscritas, salvo hipóteses legais', 'Sempre subsidiária do Estado', 'Inexistente'], 1, 'A responsabilidade limitada é a marca distintiva do tipo societário, com exceções previstas em lei.'),
      q('A desconsideração da personalidade jurídica pode ocorrer em caso de:', ['Lucro elevado', 'Abuso de direito, fraude ou confusão patrimonial', 'Aumento de capital', 'Troca de contador'], 1, 'A autonomia patrimonial não protege desvios fraudulentos ou abusivos.'),
      q('A boa-fé objetiva no contrato exige:', ['Apenas cumprimento literal da letra', 'Conduta leal, cooperativa e coerente com a confiança legítima', 'Ausência de formalidades', 'Renúncia a direitos'], 1, 'A boa-fé orienta interpretação, execução e deveres anexos.'),
      q('Para explorar comercialmente música ou texto de terceiros, é necessário em regra:', ['Apenas menção de autoria', 'Licença ou cessão dos direitos patrimoniais correspondentes', 'Registro do próprio nome', 'Apenas pagamento de imposto'], 1, 'Direitos autorais patrimoniais exigem autorização documentada do titular.')
    ])
];