import { c, m, l, q } from './helpers.js';

const BIB_TEC = [
  'Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C. Introduction to Algorithms. 4ª ed. MIT Press, 2022.',
  'Sommerville, I. Software Engineering. 10ª ed. Pearson, 2016.',
  'Tanenbaum, A. S. Computer Networks. 5ª ed. Pearson, 2011.',
  'Silberschatz, A., Galvin, P. B. & Gagne, G. Operating System Concepts. 10ª ed. Wiley, 2018.',
  'Goodfellow, I., Bengio, Y. & Courville, A. Deep Learning. MIT Press, 2016.'
];

export default [
  c('logica-de-programacao', 'Lógica de Programação', 'Introdutório', 35,
    'Fundamentos do raciocínio algorítmico: variáveis, condicionais, repetição, decomposição e depuração.',
    'O curso introduz a construção de soluções passo a passo independentemente de linguagem específica: conceitos de dado, estado, decisão, repetição e composição de procedimentos são exercitados em pseudocódigo e em uma linguagem concreta.',
    'Antes de escrever código, é preciso saber formular o problema, dividi-lo em partes e prever o comportamento do programa em casos normais e extremos.',
    ['Descrever algoritmos em pseudocódigo e fluxograma', 'Aplicar estruturas de decisão e repetição corretamente', 'Decompor problemas em procedimentos reutilizáveis', 'Testar e depurar erros lógicos com método'],
    'Iniciantes absolutos em programação e profissionais de outras áreas que desejam base lógica sólida.',
    ['Decomposição de problemas', 'Raciocínio sequencial e condicional', 'Verificação de casos-limite', 'Depuração sistemática'],
    'Nenhum pré-requisito; recomenda-se familiaridade básica com computadores.',
    'Resolver um conjunto de cinco problemas de complexidade crescente com pseudocódigo, implementação, testes de casos-limite e relatório de erros encontrados.',
    BIB_TEC,
    [
      m('Problema, algoritmo e dado', 'Estabelece os conceitos fundamentais.', [
        l('O que é um algoritmo e como especificá-lo', 25, 'Um algoritmo é uma sequência finita e precisa de passos que transforma entradas em saídas; clareza, determinismo e terminação são seus requisitos essenciais.'),
        l('Entrada, processamento, saída e estado', 25, 'Um programa manipula valores armazenados em memória cujo conjunto de estados evolui a cada instrução, exigindo rastreabilidade do estado esperado.'),
        l('Tipos primitivos, variáveis e atribuição', 30, 'Números inteiros, reais, lógicos e textos representam categorias de dado com operações válidas e limites de representação.'),
        l('Expressões, precedência e avaliação', 30, 'Operadores aritméticos, relacionais e lógicos combinam-se segundo regras de precedência que devem ser explicitadas para evitar ambiguidade.')
      ]),
      m('Controle de fluxo', 'Introduz decisão e repetição.', [
        l('Condicionais simples, compostas e encadeadas', 30, 'Estruturas if/else selecionam caminhos com base em predicados booleanos, cuja cobertura completa de casos evita estados indefinidos.'),
        l('Repetição com contador: laços for', 30, 'Laços determinados executam um bloco por um número conhecido de iterações, exigindo atenção a limites inclusive e exclusivo.'),
        l('Repetição condicional: laços while e do-while', 35, 'Laços while repetem enquanto uma condição se mantém verdadeira; a atualização da condição é obrigatória para garantir terminação.'),
        l('Aninhamento, bandeiras e casos-limite', 35, 'Combinações de decisão e repetição ampliam a complexidade; testar entrada vazia, valor zero e limites é parte do projeto do algoritmo.')
      ]),
      m('Decomposição e abstração', 'Organiza soluções em partes verificáveis.', [
        l('Procedimentos, parâmetros e retorno', 35, 'Funções encapsulam tarefas com entradas e saídas definidas, permitindo reutilização e teste isolado de cada responsabilidade.'),
        l('Escopo e visibilidade de variáveis', 30, 'Variáveis locais e globais possuem ciclos de vida distintos; limitar o escopo reduz efeitos colaterais e facilita a depuração.'),
        l('Recursividade: caso-base e caso recursivo', 40, 'Uma função recursiva resolve um problema reduzindo-o a instâncias menores, exigindo caso-base que garanta terminação.'),
        l('Leitura e escrita de dados', 30, 'Entrada validada e saída formatada tornam o programa previsível e utilizável por outras pessoas e sistemas.')
      ]),
      m('Verificação e depuração', 'Transforma erro em informação.', [
        l('Erros de sintaxe, de execução e lógicos', 30, 'Cada classe de erro exige estratégia própria; erros lógicos são os mais sutis porque o programa executa sem avisar, mas produz resultado incorreto.'),
        l('Rastreamento manual e tabela de estados', 30, 'Simular a execução quadro a quadro com uma tabela de valores de variáveis revela desvios antes de rodar o código.'),
        l('Casos de teste e asserts', 30, 'Testes com entradas típicas, limites e inválidas documentam o comportamento esperado e detectam regressões.'),
        l('Boas práticas de legibilidade e nomenclatura', 25, 'Nomes significativos, indentação consistente e comentários que explicam o porquê facilitam manutenção e revisão.')
      ])
    ],
    [
      q('Qual propriedade garante que um algoritmo não execute indefinidamente?', ['Legibilidade', 'Terminação, assegurada por condição de parada ou caso-base', 'Uso de comentários', 'Apenas indentation'], 1, 'A finitude é requisito formal de todo algoritmo.'),
      q('Em um laço while, o que acontece se a condição nunca se tornar falsa?', ['O programa termina normalmente', 'Ocorre loop infinito', 'A variável é apagada', 'A sintaxe falha'], 1, 'Sem atualização que leve à falsidade da condição, o laço não termina.'),
      q('A decomposição em funções contribui principalmente para:', ['Tornar o código mais longo', 'Isolar responsabilidades, favorecer reutilização e teste', 'Eliminar variáveis', 'Acelerar o processador'], 1, 'Funções com contrato claro reduzem complexidade cognitiva e efeitos colaterais.'),
      q('Qual tipo de erro é mais difícil de detectar porque o programa roda sem mensagem de falha?', ['Erro de sintaxe', 'Erro lógico', 'Arquivo ausente', 'Falha de compilação'], 1, 'O erro lógico produz saída incorreta sem interromper a execução.')
    ]),

  c('algoritmos-estruturas-de-dados', 'Algoritmos e Estruturas de Dados', 'Avançado', 220,
    'Complexidade assintótica, estruturas lineares e hierárquicas, grafos, ordenação, busca e projeto de algoritmos.',
    'O curso desenvolve rigor formal na análise de algoritmos e na escolha de estruturas de dados, percorrendo listas, pilhas, filas, árvores balanceadas, tabelas hash, heaps e grafos, além de paradigmas de projeto.',
    'Eficiência não é micro-otimização: decorre de modelar corretamente o problema e escolher estruturas cujas operações dominantes sejam compatíveis com o padrão de acesso.',
    ['Analisar complexidade de tempo e espaço em notação assintótica', 'Selecionar estruturas adequadas a padrões de acesso', 'Implementar e provar invariantes de estruturas e algoritmos', 'Aplicar dividir-e-conquistar, programação dinâmica e busca em grafos'],
    'Estudantes de ciência da computação, engenharia de software e candidatos a entrevistas técnicas.',
    ['Prova de correção e invariantes', 'Análise assintótica', 'Projeto de estruturas', 'Resolução de problemas computacionais'],
    ['Lógica de programação e familiaridade com uma linguagem de programação.'],
    'Projeto de biblioteca de estruturas com implementação, prova de invariantes, análise de complexidade e benchmark comparativo em cargas distintas.',
    BIB_TEC,
    [
      m('Análise e modelo', 'Fundamenta a avaliação rigorosa de soluções.', [
        l('Notação O, Ω, Θ e casos de entrada', 35, 'A notação assintótica descreve o crescimento do custo com o tamanho da entrada, distinguindo melhor, médio e pior caso.'),
        l('Recorrências e teorema mestre', 40, 'Algoritmos recursivos de divisão geram recorrências cuja solução determina o custo total em função do número e do tamanho das subproblemas.'),
        l('Invariantes e prova de correção', 40, 'Um invariante é propriedade preservada a cada passo; demonstrar inicialização, manutenção e terminação estabelece correção formal.'),
        l('Memória, localidade e custo real', 35, 'Complexidade teórica e desempenho medido divergem por cache, alocação e constantes, exigindo análise complementar empírica.')
      ]),
      m('Estruturas lineares e tabelas', 'Compara estruturas por operação dominante.', [
        l('Arrays, listas encadeadas e dinâmicas', 40, 'Arrays oferecem acesso indexado O(1) e inserção O(n); listas encadeadas invertem esse trade-off com alocação por nó.'),
        l('Pilhas, filas e deques', 35, 'Restrições de acesso LIFO e FIFO simplificam invariantes e sustentam parsing, avaliação de expressões, BFS e escalonamento.'),
        l('Tabelas hash: funções e colisões', 45, 'Hash promete busca média O(1) sob distribuição adequada; encadeamento, sondagem e re hashing controlam colisões e fator de carga.'),
        l('Heaps e filas de prioridade', 40, 'Heap binário mantém propriedade de ordem com inserção e remoção da raiz em O(log n), base de escalonadores e Dijkstra.')
      ]),
      m('Árvores, grafos e ordenação', 'Estuda estruturas hierárquicas e relacionais.', [
        l('Árvores binárias de busca e balanceamento', 45, 'Árvores não balanceadas degeneram a O(n); AVL e árvores rubro-negras limitam altura a O(log n) por rotações e regras de cor.'),
        l('Árvores B e indexação em disco', 40, 'Nós com alta fanout reduzem altura e número de acessos a páginas, tornando-as adequadas a bancos de dados e sistemas de arquivos.'),
        l('Ordenação: comparativa e não comparativa', 45, 'Merge sort e quicksort alcançam O(n log n) médio; counting e radix sort exploram faixa de chaves com limitações de memória.'),
        l('Grafos: representação, BFS e DFS', 45, 'Listas de adjacência e matrizes trocam espaço por velocidade de consulta; BFS e DFS exploram alcançabilidade, componentes e ordem topológica.'),
        l('Menores caminhos e árvores geradoras', 45, 'Dijkstra exige pesos não negativos e usa fila de prioridade; Kruskal e Prim constroem árvore geradora mínima com união-e-busca.')
      ]),
      m('Paradigmas de projeto', 'Formece estratégias sistemáticas de resolução.', [
        l('Dividir e conquistar', 35, 'Decompor em subproblemas independentes, resolver recursivamente e combinar soluções exige subproblema bem definido e custo de merge controlado.'),
        l('Programação dinâmica e memoização', 45, 'Quando subproblemas se sobrepõem, armazenar resultados evita recomputação exponencial, desde que exista estrutura de ótimo subproblema.'),
        l('Algoritmos gulosos e prova de troca', 40, 'Escolhas localmente ótimas só são válidas quando provadas por argumento de troca ou corte, como em Huffman e Kruskal.'),
        l('Busca binária e redução de espaço de busca', 35, 'A cada comparação, descarta-se metade do espaço ordenado, requerendo monotonicidade verificável do predicado.')
      ])
    ],
    [
      q('Qual a complexidade de busca em uma árvore binária de busca balanceada com n elementos?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1, 'O balanceamento limita a altura a O(log n), e a busca percorre um caminho da raiz.'),
      q('Em tabelas hash, o fator de carga é definido como:', ['Número de colisões dividido por n', 'Número de elementos dividido pelo número de buckets', 'Altura da tabela', 'Tempo de inserção'], 1, 'O fator de carga α = n/m indica ocupação média e influencia diretamente a taxa de colisões.'),
      q('Dijkstra não é aplicável diretamente quando:', ['O grafo é dirigido', 'Existem arestas com peso negativo', 'O grafo tem ciclos', 'Há múltiplos caminhos'], 1, 'A propriedade de que caminhos parciais ótimos não pioram ao estender falha com pesos negativos.'),
      q('A programação dinâmica é apropriada quando os subproblemas:', ['São independentes e disjuntos', 'Sobrepõem-se e possuem ótimo subproblema', 'São sempre de tamanho constante', 'Não têm relação com a entrada'], 1, 'A sobreposição torna a memoização vantajosa e a estrutura de ótimo subproblema garante a recursão.')
    ]),

  c('desenvolvimento-web', 'Desenvolvimento Web', 'Intermediário', 160,
    'Arquitetura da Web: HTTP, HTML semântico, CSS responsivo, JavaScript, APIs, acessibilidade e deploy.',
    'O curso apresenta o funcionamento completo da plataforma Web, do modelo cliente-servidor e protocolos HTTP à construção de interfaces semânticas, responsivas e acessíveis, integração com APIs e publicação.',
    'Desenvolver para a Web exige compreender simultaneamente navegador, protocolo, servidor e usuário; o curso articula essas camadas em projetos reais.',
    ['Explicar o ciclo de requisição e resposta HTTP', 'Construir marcação HTML semântica e acessível', 'Aplicar CSS moderno para layouts responsivos', 'Integrar JavaScript e consumir APIs REST', 'Publicar e monitorar uma aplicação Web'],
    'Iniciantes com lógica de programação e interessados em construir aplicações Web completas.',
    ['Semântica e acessibilidade', 'Layout responsivo', 'Integração cliente-servidor', 'Boas práticas de segurança e desempenho'],
    ['Lógica de programação.'],
    'Aplicação Web responsiva e acessível com formulário validado, consumo de API, estados de carregamento e erro, e publicação documentada.',
    BIB_TEC,
    [
      m('Fundamentos da plataforma', 'Explica o que acontece entre navegador e servidor.', [
        l('Modelo cliente-servidor, DNS e TLS', 30, 'O navegador resolve o domínio via DNS, estabelece conexão criptografada TLS e envia requisições ao servidor que devolve recurso e cabeçalhos.'),
        l('Métodos, status, cabeçalhos e caches', 35, 'GET, POST, PUT e DELETE expressam intenção semântica; códigos de status e cabeçalhos de cache controlam idempotência e desempenho.'),
        l('HTML semântico e estrutura do documento', 30, 'Elementos como header, nav, main, article e form comunicam função a navegadores, leitores de tela e mecanismos de busca.'),
        l('Acessibilidade e navegação por teclado', 35, 'Contraste, hierarquia de headings, rótulos de formulário, foco visível e texto alternativo são requisitos de uso, não acessórios.')
      ]),
      m('Estilo e layout', 'Constrói interfaces adaptáveis e consistentes.', [
        l('Cascata, especificidade ebox model', 35, 'A ordem de cascata e a especificidade determinam qual regra prevalece; box-sizing, margem, padding e borda definem geometria.'),
        l('Flexbox e Grid', 45, 'Flex distribui eixos unidimensionais e Grid organiza estruturas bidimensionais, permitindo layouts complexos sem hacks de posicionamento.'),
        l('Design responsivo e unidades fluidas', 40, 'Media queries, clamp, minmax e imagens fluidas adaptam a interface a telas e preferências do usuário sem duplicar conteúdo.'),
        l('Tipografia, cor e sistema visual', 30, 'Escala tipográfica, ritmo vertical e contraste hierárquico tornam a leitura confortável e a identidade consistente.')
      ]),
      m('JavaScript e interatividade', 'Adiciona comportamento e estado à página.', [
        l('DOM, eventos e delegação', 40, 'O DOM é a árvore viva do documento; eventos propagam-se em fases e a delegação reduz listeners em listas dinâmicas.'),
        l('Assincronicidade: promises, async/await e fetch', 45, 'Operações de rede não bloqueiam a interface; promises e async/await organizam fluxos assíncronos e tratamento de erro.'),
        l('Estado, componentes e renderização', 40, 'Manter estado previsível e separar apresentação de lógica evita bugs de sincronização entre interface e dados.'),
        l('Validação de formulários e feedback', 35, 'Validação no cliente melhora a experiência, mas a validação no servidor permanece obrigatória por segurança.')
      ]),
      m('Integração, qualidade e entrega', 'Leva o projeto a produção.', [
        l('APIs REST, autenticação e CORS', 40, 'Contratos de recurso, tokens, cookies seguros e política de origem definem a comunicação segura entre cliente e servidor.'),
        l('Segurança no navegador: XSS, CSRF e CSP', 40, 'Escapar conteúdo, definir política de conteúdo e proteger sessões evita vulnerabilidades frequentes em aplicações Web.'),
        l('Desempenho: Core Web Vitals e bundle', 35, 'Carregar apenas o necessário, otimizar imagens e reduzir scripts bloqueantes melhora percepção de velocidade.'),
        l('Build, deploy e observabilidade', 30, 'Pipelines de build, hospedagem, logs e monitoramento de erros fecham o ciclo de entrega contínua.')
      ])
    ],
    [
      q('Qual elemento HTML é mais adequado para a área principal e única de conteúdo de uma página?', ['div', 'main', 'section genérica', 'span'], 1, 'main identifica o conteúdo dominante e auxilia navegação assistiva.'),
      q('O método HTTP PUT difere de POST principalmente porque é:', ['Mais rápido', 'Idempotente, destinado a substituir ou criar recurso em URI conhecida', 'Usado apenas para imagens', 'Sem cabeçalhos'], 1, 'Repeated PUT com o mesmo corpo produz o mesmo estado final do servidor.'),
      q('A delegação de eventos consiste em:', ['Criar um listener por elemento filho', 'Registrar um listener no ancestral e filtrar o alvo pelo event.target', 'Desativar eventos', 'Executar tudo no servidor'], 1, 'Reduz consumo de memória e funciona para elementos inseridos depois do registro.'),
      q('A validação de formulário apenas no navegador é insuficiente porque:', ['O CSS pode falhar', 'O cliente pode ser contornado e enviar dados diretamente ao servidor', 'O HTML não suporta formulários', 'Aumenta a latência'], 1, 'Toda entrada deve ser validada e autorizada novamente no servidor.')
    ]),

  c('desenvolvimento-backend', 'Desenvolvimento Backend', 'Avançado', 200,
    'Arquitetura de servidores, APIs, persistência, autenticação, transações, filas e observabilidade.',
    'O curso aborda a construção de serviços de servidor robustos: rotas e contratos, camadas de domínio e dados, bancos relacionais, transações, autenticação e autorização, caching, mensageria e monitoramento.',
    'O backend sustenta integridade e regras de negócio; sua qualidade mede-se por correção sob concorrência, falhas parciais e crescimento de carga.',
    ['Projetar APIs com contratos claros e versionados', 'Modelar dados e usar transações com integridade', 'Implementar autenticação, autorização e segurança de entradas', 'Aplicar caching, filas e estratégias de resiliência', 'Instrumentar logs, métricas e testes automatizados'],
    'Desenvolvedores com base em linguagem de programação e noções de Web e banco de dados.',
    ['Arquitetura em camadas', 'Modelagem de dados', 'Segurança e confiabilidade', 'Escalabilidade e observabilidade'],
    ['Lógica de programação, estruturas de dados e noções de HTTP.'],
    'Serviço REST completo com autenticação, controle de permissões, persistência relacional, validação, testes automatizados, logs e documentação de API.',
    BIB_TEC,
    [
      m('Arquitetura e contratos', 'Organiza o serviço em responsabilidades estáveis.', [
        l('Camadas: apresentação, domínio e infraestrutura', 40, 'Separar regras de negócio de transporte e persistência permite testar o domínio sem rede e trocar tecnologias com impacto limitado.'),
        l('Design de API REST e versionamento', 40, 'Recursos, verbos, códigos de status, paginação e formatos de erro consistentes tornam o contrato previsível para consumidores.'),
        l('Validação de entrada e sanitização', 40, 'Validar no limite do sistema com esquema explícito e rejeitar dados inesperados reduz superfície de ataque e corrupção de estado.'),
        l('Tratamento de erros e idempotência', 35, 'Erros devem ser tipados e seguros, sem vazar detalhes internos; operações de escrita podem exigir chave de idempotência.')
      ]),
      m('Dados e transações', 'Garante integridade da informação.', [
        l('Modelagem relacional e normalização', 45, 'Chaves, restrições e normalização eliminam dependências espúrias e anomalias de atualização, com desnormalização consciente quando medida.'),
        l('Consultas, índices e planos de execução', 45, 'Índices aceleram leituras seletivas ao custo de escrita; examinar o plano de execução evita varreduras completas não intencionais.'),
        l('Transações ACID e isolamento', 45, 'Atomicidade, consistência, isolamento e durabilidade definem o comportamento sob falhas e concorrência; níveis de isolamento trocam consistência por vazão.'),
        l('Migrations e evolução de esquema', 35, 'Alterações incrementais e reversíveis, aplicadas de forma versionada, permitem evoluir o banco sem indisponibilidade.')
      ]),
      m('Identidade, segurança e resiliência', 'Protege o serviço em produção.', [
        l('Autenticação, sessões e tokens', 45, 'Credenciais são verificadas com hash lento e sal; sessões e tokens exigem armazenamento seguro, expiração e revogação.'),
        l('Autorização e menor privilégio', 40, 'Autenticar identidade não basta: cada operação precisa verificar permissão específica sobre o recurso solicitado.'),
        l('Rate limiting e proteção contra abuso', 35, 'Limites por cliente e por rota mitigam força bruta e sobrecarga, com respostas padronizadas e cabeçalhos informativos.'),
        l('Caching, invalidação e consistência', 40, 'Cache reduz latência e carga, mas introduz risco de dado obsoleto, exigindo política explícita de chave, TTL e invalidação.')
      ]),
      m('Operação e qualidade', 'Sustenta o serviço ao longo do tempo.', [
        l('Testes unitários, de integração e de contrato', 40, 'Pirâmide de testes equilibra velocidade e confiança, utilizando bancos de teste isolados e mocks apenas nas fronteiras.'),
        l('Filas e processamento assíncrono', 40, 'Tarefas longas desacoplam-se da requisição via fila, exigindo retries com backoff, idempotência e tratamento de mensagens mortas.'),
        l('Logs estruturados, métricas e tracing', 35, 'Correlação de requisições e métricas de latência, erro e saturação permitem diagnosticar incidentes sem adivinhação.'),
        l('Deploy, health checks e rollback', 35, 'Verificações de saúde, releases incrementais e plano de reversão reduzem o risco de atualizações em produção.')
      ])
    ],
    [
      q('Qual propriedade transacional garante que todas as operações de uma transação sejam concluídas ou nenhuma?', ['Isolamento', 'Atomicidade', 'Durabilidade', 'Indexação'], 1, 'Atomicidade assegura o "tudo ou nada" mesmo diante de falha parcial.'),
      q('Um índice em uma coluna de alta seletividade:', ['Sempre prejudica consultas', 'Acelera buscas por essa coluna, com custo adicional em inserções e atualizações', 'Elimina a necessidade de chave primária', 'Garante atomicidade'], 1, 'Índices trocam espaço e custo de escrita por eficiência de leitura.'),
      q('Por que a autorização deve ser verificada no servidor e não apenas na interface?', ['Porque a interface é lenta', 'Porque requisições podem ser forjadas e contornar a UI', 'Porque o HTTP não suporta UI', 'Porque reduz o tamanho do CSS'], 1, 'Controle de acesso precisa residir na fronteira confiável do servidor.'),
      q('Em processamento assíncrono via fila, por que a idempotência é importante?', ['Para evitar retries duplicando efeitos', 'Para aumentar o tamanho da mensagem', 'Para eliminar logs', 'Para substituir o banco'], 0, 'Retries após falha parcial podem reentregar a mesma mensagem.')
    ]),

  c('desenvolvimento-frontend', 'Desenvolvimento Frontend', 'Intermediário', 160,
    'Engenharia de interfaces: componentes, estado, roteamento, acessibilidade, desempenho e testes.',
    'O curso aprofunda a construção de aplicações interativas ricas, cobrindo composição de componentes, gestão de estado, roteamento no cliente, formulários complexos, acessibilidade, otimização e testes de interface.',
    'Interfaces de qualidade exigem mais que visual: precisam responder com rapidez, manter estado coerente e funcionar para todos os usuários e dispositivos.',
    ['Projetar componentes reutilizáveis com API clara', 'Gerenciar estado local, compartilhado e assíncrono', 'Implementar roteamento e navegação acessível', 'Otimizar renderização, carregamento e acessibilidade', 'Escrever testes de componente e de fluxo'],
    'Desenvolvedores com conhecimento de HTML, CSS e JavaScript e noções de Desenvolvimento Web.',
    ['Arquitetura de componentes', 'Gestão de estado', 'Acessibilidade e UX', 'Desempenho e testabilidade'],
    ['Desenvolvimento Web ou domínio equivalente de JavaScript.'],
    'Aplicação SPA com roteamento, formulários validados, estado persistido, modo de erro e carregamento, testes de fluxo e auditoria de acessibilidade.',
    BIB_TEC,
    [
      m('Componentes e composição', 'Estrutura a interface em unidades manuteníveis.', [
        l('Composição, props e contrato de componente', 35, 'Componentes devem receber dados explícitos e comunicar eventos para o pai, evitando acoplamento e estado oculto.'),
        l('Separação entre apresentação e lógica', 35, 'Isolar a regra de apresentação do estado e dos efeitos facilita reutilização, teste e evolução visual.'),
        l('Listas, chaves estáveis e renderização condicional', 35, 'Chaves identificam unicamente cada item entre atualizações, preservando estado e evitando re-renderizações incorretas.'),
        l('Design system e tokens de interface', 35, 'Tokens de cor, espaçamento, tipografia e componentes padronizados garantem consistência e aceleram a entrega.')
      ]),
      m('Estado e dados', 'Mantém a interface sincronizada com o servidor.', [
        l('Estado local, derivado e compartilhado', 40, 'Calcular valores derivados em vez de duplicá-los no estado elimina inconsistências; elevar estado apenas quando realmente compartilhado.'),
        l('Efeitos, ciclo de vida e limpeza', 40, 'Efeitos sincronizam com sistemas externos e devem cancelar subscrições e requisições ao desmontar.'),
        l('Cache de servidor, revalidação e otimismo', 45, 'Dados remotos exigem estados de carregamento, erro e revalidação; atualizações otimistas precisam de compensação em caso de falha.'),
        l('Formulários controlados e validação', 40, 'Estado de campo, touched, mensagens de erro e foco acessível tornam formulários longos compreensíveis e corrigíveis.')
      ]),
      m('Navegação e acessibilidade', 'Garante uso por todos e em qualquer dispositivo.', [
        l('Roteamento, parâmetros e deep links', 35, 'Rotas devem ser compartilháveis e preservar estado relevante, com tratamento de rotas inexistentes e redirecionamentos.'),
        l('Semântica, foco e navegação por teclado', 40, 'Ordem de foco, armadilhas em modais, aria-live e roles corretos são essenciais para navegação assistiva.'),
        l('Feedback, estados vazios e mensagens de erro', 35, 'Cada operação deve comunicar progresso, sucesso, ausência de dados e falha de modo claro e acionável.'),
        l('Preferências do usuário e responsividade', 30, 'Respeitar reduced motion, escala de texto e orientações de tela amplia o alcance sem ramificar todo o código.')
      ]),
      m('Desempenho e qualidade', 'Valida comportamento em produção.', [
        l('Code splitting e carregamento sob demanda', 35, 'Dividir o bundle por rota e funcionalidade reduz o JavaScript inicial e melhora a primeira renderização.'),
        l('Renderização, memoização e profiling', 40, 'Otimizar com base em medição de perfil, não em suposição, evita complexidade sem ganho perceptível.'),
        l('Testes de componente e de fluxo de usuário', 40, 'Testar comportamento observável, e não detalhes internos, torna a suíte resilient a refatorações.'),
        l('Monitoramento de erros e analytics de uso', 30, 'Captura de erros de runtime e métricas reais de interação orientam melhorias baseadas em evidência.')
      ])
    ],
    [
      q('Por que calcular um valor derivado em vez de armazená-lo como estado separado?', ['Porque é mais rápido digitar', 'Para evitar divergência entre o valor calculado e a fonte de verdade', 'Porque o JavaScript não permite', 'Para reduzir o CSS'], 1, 'Estado duplicado precisa de sincronização manual e é fonte comum de bugs.'),
      q('A limpeza (cleanup) em um efeito serve para:', ['Aumentar a velocidade', 'Cancelar subscrições, timers ou requisições e evitar vazamentos', 'Substituir o roteamento', 'Gerar chaves de lista'], 1, 'Efeitos que criam recursos externos devem liberá-los ao desmontar.'),
      q('Um bom teste de interface deve verificar preferencialmente:', ['Variáveis internas do componente', 'Comportamento observável pelo usuário', 'A cor exata de cada pixel', 'A ordem das funções no arquivo'], 1, 'Testes centrados em comportamento sobrevivem a refatorações internas.'),
      q('O que caracteriza uma atualização otimista?', ['Aguardar o servidor antes de qualquer mudança', 'Aplicar a mudança na interface antes da confirmação, revertendo-a se falhar', 'Ignorar o servidor permanentemente', 'Recarregar a página'], 1, 'Melhora a percepção de resposta, mas exige tratamento de reversão.')
    ]),

  c('engenharia-de-software', 'Engenharia de Software', 'Avançado', 220,
    'Ciclo de vida, requisitos, arquitetura, padrões de projeto, qualidade, testes, versionamento e evolução de sistemas.',
    'O curso apresenta a disciplina de engenharia para construir software sustentável: elicitação de requisitos, modelagem, arquitetura, padrões, revisão de código, estratégias de teste e gestão de mudanças.',
    'Engenharia de software trata da complexidade ao longo do tempo: o custo dominante de um sistema está na manutenção e evolução, não na primeira escrita.',
    ['Elicitar e documentar requisitos verificáveis', 'Projetar arquitetura com limites e dependências explícitas', 'Aplicar padrões com critério, sem overengineering', 'Definir estratégia de testes e qualidade', 'Conduzir revisão, versionamento e evolução segura'],
    'Desenvolvedores, líderes técnicos, arquitetos e estudantes de computação.',
    ['Análise de requisitos', 'Projeto arquitetural', 'Qualidade e verificação', 'Gestão de mudança'],
    ['Experiência em desenvolvimento de software e estruturas de dados.'],
    'Documento de projeto de software completo: requisitos, casos de uso, arquitetura, decisões registradas (ADRs), plano de testes e estratégia de evolução.',
    BIB_TEC,
    [
      m('Requisitos e modelagem', 'Define o que o sistema deve fazer antes de decidir como.', [
        l('Requisitos funcionais e não funcionais', 35, 'Funcionais descrevem comportamento; não funcionais especificam desempenho, segurança, disponibilidade e manutenibilidade com critérios mensuráveis.'),
        l('Casos de uso, histórias e critérios de aceite', 40, 'Cenários concretos com critérios de aceite verificáveis reduzem ambiguidade entre stakeholders e equipe de implementação.'),
        l('Modelagem de domínio e linguagem ubíqua', 40, 'Identificar entidades, agregados e regras de negócio em vocabulário compartilhado alinha código e compreensão do domínio.'),
        l('Prototipagem e validação precoce', 30, 'Validar fluxos com usuários antes de consolidar arquitetura evita investimento em requisitos incorretos.')
      ]),
      m('Arquitetura e projeto', 'Decide limites, responsabilidades e dependências.', [
        l('Estilos arquiteturais e trade-offs', 45, 'Monolito modular, microsserviços, arquitetura em camadas e orientada a eventos resolvem problemas distintos e impõem custos operacionais diferentes.'),
        l('Acoplamento, coesão e inversão de dependência', 40, 'Módulos coesos com dependências voltadas a abstrações reduzem o impacto de mudanças e facilitam testes isolados.'),
        l('Padrões de projeto: quando aplicar e quando evitar', 45, 'Strategy, Observer, Adapter, Factory e Repository resolvem problemas recorrentes, mas adicionam indirection que só se justifica diante de variabilidade real.'),
        l('Decisões arquiteturais registradas (ADR)', 30, 'Registrar contexto, alternativas e consequências de cada decisão preserva o raciocínio para futuros mantenedores.')
      ]),
      m('Qualidade e verificação', 'Torna a correção evidenciável.', [
        l('Pirâmide de testes e testes de regressão', 40, 'Combinar testes unitários rápidos, de integração e ponta a ponta equilibra cobertura, velocidade e confiança.'),
        l('Revisão de código e inspeção sistemática', 35, 'Checklist de correção, clareza, segurança e aderência ao projeto eleva qualidade e dissemina conhecimento na equipe.'),
        l('Análise estática, métricas e dívida técnica', 35, 'Linters, complexidade ciclomática e cobertura sinalizam risco, mas métricas devem orientar decisões, não virar metas cegas.'),
        l('Integração contínua e entrega contínua', 35, 'Validar cada mudança automaticamente e preparar releases reproduzíveis reduz integração painosa e falhas em produção.')
      ]),
      m('Evolução e gestão', 'Sustenta o sistema por anos.', [
        l('Controle de versão e estratégias de branch', 30, 'Histórico legível, commits atômicos e fluxo de revisão tornam mudanças rastreáveis e reversíveis.'),
        l('Gestão de mudanças e impacto', 35, 'Avaliar dependências, dados e contratos antes de alterar reduz o risco de efeitos colaterais em produção.'),
        l('Refatoração disciplinada', 35, 'Melhorar estrutura sem alterar comportamento, amparado por testes, controla dívida técnica sem interromper entregas.'),
        l('Documentação viva e onboarding', 30, 'README, diagramas atualizados e decisões registradas reduzem o tempo para novos membros contribuírem com segurança.')
      ])
    ],
    [
      q('Qual característica distingue requisitos não funcionais?', ['Descrevem telas específicas', 'Especificam atributos de qualidade como desempenho, segurança e disponibilidade', 'São sempre opcionais', 'Referem-se apenas a cores'], 1, 'São critérios mensuráveis de como o sistema deve operar.'),
      q('O princípio da inversão de dependência recomenda que:', ['Módulos de alto nível dependam diretamente de detalhes concretos', 'Tanto alto quanto baixo nível dependam de abstrações', 'Nenhum módulo tenha interfaces', 'Todas as classes sejam concretas'], 1, 'Abstrações estáveis reduzem o acoplamento a implementações voláteis.'),
      q('Refatoração é definida como mudança que:', ['Adiciona funcionalidades novas', 'Melhora a estrutura interna sem alterar o comportamento observável', 'Corrige apenas falhas de produção', 'Remove todos os testes'], 1, 'Testes de regressão são a rede de segurança que garante preservação do comportamento.'),
      q('Uma ADR (Architecture Decision Record) registra:', ['O salário da equipe', 'Contexto, alternativas e consequências de uma decisão arquitetural', 'Apenas a lista de dependências', 'Onome do servidor'], 1, 'Preserva o porquê das escolhas para decisões futuras.')
    ]),

  c('banco-de-dados', 'Banco de Dados', 'Intermediário', 150,
    'Modelagem relacional, SQL, normalização, índices, transações e administração de sistemas de dados.',
    'O curso cobre a concepção e operação de bancos relacionais: modelo entidade-relacionamento, álgebra relacional, SQL de definição, manipulação e consulta, normalização, índices e controle de concorrência.',
    'Dados são ativo estratégico: modelo mal concebido gera inconsistências caras e difíceis de corrigir depois que o sistema está em produção.',
    ['Modelar domínio em esquema relacional normalizado', 'Escrever consultas SQL complexas com junções e agregações', 'Avaliar planos de execução e projetar índices', 'Controlar transações, concorrência e integridade'],
    'Desenvolvedores, analistas de dados e profissionais de infraestrutura.',
    ['Modelagem de dados', 'Domínio de SQL', 'Otimização de consultas', 'Integridade e concorrência'],
    ['Lógica de programação recomendada.'],
    'Projeto de banco completo: diagrama ER, DDL com restrições, consultas analíticas, índices justificados por plano de execução e política de backup.',
    BIB_TEC,
    [
      m('Modelagem e normalização', 'Constrói esquema coerente com as regras do domínio.', [
        l('Entidades, atributos e relacionamentos', 35, 'O modelo entidade-relacionamento identifica objetos do domínio, propriedades e cardinalidades antes da tradução para tabelas.'),
        l('Chaves primárias, estrangeiras e integridade', 35, 'Restrições de chave e referência implementam no banco regras que não podem depender apenas da aplicação.'),
        l('Formas normais 1FN, 2FN, 3FN e BCNF', 45, 'A normalização elimina redunância e anomalias de inserção, atualização e exclusão mediante dependências funcionais.'),
        l('Desnormalização consciente e views', 30, 'Otimizações de leitura podem duplicar dados quando justificadas por medição, exigindo estratégia explícita de manutenção.')
      ]),
      m('SQL e consultas', 'Expressa perguntas e transformações sobre os dados.', [
        l('DDL, DML e tipos de dados', 35, 'Definição de tabelas, restrições e manipulação de registros exigem escolha adequada de tipos, nulidade e valores padrão.'),
        l('SELECT, WHERE, GROUP BY e HAVING', 40, 'Filtragem antes e depois de agrupamento, agregações e filtros de grupo respondem a perguntas analíticas frequentes.'),
        l('Junções INNER, LEFT, RIGHT e FULL', 45, 'Compreender o conjunto de linhas preservado por cada junção evita perda silenciosa ou duplicação indevida de registros.'),
        l('Subconsultas, CTEs e funções de janela', 45, 'CTEs organizam consultas complexas e funções de janela calculam ranking, médias móveis e totais acumulados sem colapsar linhas.')
      ]),
      m('Desempenho e transações', 'Garante velocidade e correção sob carga.', [
        l('Índices B-tree, hash e compostos', 45, 'A ordem das colunas em índice composto e a seletividade do predicado determinam se o otimizador poderá usá-lo.'),
        l('Planos de execução e EXPLAIN', 40, 'Ler o plano revela varreduras completas, junções caras e estimativas incorretas que explicam lentidão.'),
        l('Transações ACID e níveis de isolamento', 45, 'Read committed, repeatable read e serializable oferecem garantias distintas contra leituras sujas, não repetíveis e fantasmas.'),
        l('Deadlocks e ordenação de recursos', 35, 'Acesso consistente a tabelas e transações curtas reduzem bloqueios circulares e espera em concorrência.')
      ]),
      m('Operação e segurança', 'Protege a disponibilidade e a confidencialidade.', [
        l('Controle de acesso e menor privilégio', 30, 'Usuários e papéis com permissões mínimas limitam dano acidental ou malicioso em produção.'),
        l('Backup, restauração e PITR', 35, 'Backup sem teste de restauração não é backup; recuperação pontual combina cópia base e logs transacionais.'),
        l('Replicação e alta disponibilidade', 35, 'Réplicas de leitura distribuem carga e oferecem continuidade, mas exigem atenção à latência de replicação.'),
        l('Auditória e migração de dados', 30, 'Registro de alterações e scripts versionados permitem rastrear evolução e recuperar inconsistências.')
      ])
    ],
    [
      q('Qual anomalia é eliminada pela terceira forma normal (3FN)?', ['Dependência parcial de chave composta', 'Dependência transitiva de atributos não chave', 'Ausência de chave primária', 'Duplicação de tabelas'], 1, '2FN remove dependência parcial; 3FN remove dependência transitiva entre atributos não chave.'),
      q('Em uma junção LEFT JOIN, quais linhas são preservadas?', ['Apenas correspondências em ambas as tabelas', 'Todas as linhas da tabela esquerda, com nulos onde não há correspondência', 'Apenas linhas sem correspondência', 'Todas as combinações possíveis'], 1, 'A tabela à esquerda é preservada integralmente.'),
      q('Qual prática ajuda a evitar deadlocks em transações concorrentes?', ['Transações longas com múltiplas esperas', 'Acesso a recursos em ordem consistente e transações curtas', 'Desativar restrições', 'Remover índices'], 1, 'Ordem determinística de aquisição de recursos impede ciclos de espera.'),
      q('Uma função de janela como ROW_NUMBER() difere de GROUP BY porque:', ['Sempre agrega e reduz o número de linhas', 'Calcula valores sobre partições mantendo as linhas originais', 'Só funciona sem ORDER BY', 'Substitui índices'], 1, 'Funções de janela preservam a granularidade das linhas.')
    ]),

  c('inteligencia-artificial', 'Inteligência Artificial', 'Avançado', 220,
    'Aprendizado de máquina, redes neurais, avaliação de modelos, ética e aplicações em produção.',
    'O curso apresenta os fundamentos matemáticos e práticos da IA contemporânea: aprendizado supervisionado e não supervisionado, otimização, redes neurais e deep learning, validação rigorosa, interpretabilidade e riscos.',
    'IA é engenharia estatística sob incerteza: o valor de um modelo depende da qualidade dos dados, da validação e da compreensão de seus limites, não apenas da arquitetura.',
    ['Formular problemas de aprendizado e preparar dados', 'Treinar e avaliar modelos com métricas adequadas', 'Compreender arquiteturas de redes neurais e otimização', 'Diagnosticar overfitting, viés e vazamento de dados', 'Aplicar critérios de ética, governança e deployment'],
    'Desenvolvedores, analistas de dados, engenheiros e gestores técnicos com base em matemática e programação.',
    ['Método experimental', 'Fundamentos estatísticos e computacionais', 'Avaliação crítica de modelos', 'Responsabilidade e governança'],
    ['Álgebra linear, estatística básica, cálculo diferencial e programação.'],
    'Projeto de modelagem: definição do problema, pipelines de treino/validação/teste, comparação de baselines, análise de erro, documentação de limitações e plano de monitoramento.',
    BIB_TEC,
    [
      m('Formulação e dados', 'Transforma pergunta de negócio em problema computacional.', [
        l('Tipos de aprendizado e formulação da tarefa', 35, 'Classificação, regressão, agrupamento e aprendizado por reforço diferem quanto a rótulos, objetivo e forma de avaliação.'),
        l('Preparação, limpeza e vazamento de dados', 45, 'Divisões treino/validação/teste devem ser feitas antes de qualquer transformação que use estatísticas dos dados, sob pena de otimismo ilusório.'),
        l('Engenharia de atributos e escala', 40, 'Representação adequada de variáveis e normalização afetam convergência e generalização especialmente em modelos lineares e neurais.'),
        l('Desbalanceamento e métricas de classe', 35, 'Acurácia engana quando classes são raras; precisão, recall, F1 e curva ROC/PR expressam trade-offs relevantes.')
      ]),
      m('Modelos clássicos e otimização', 'Estabelece baselines interpretáveis.', [
        l('Regressão linear e logística', 45, 'Modelos lineares estimam parâmetros por minimização de perda e oferecem base interpretável e computacionalmente eficiente.'),
        l('Árvores, ensembles e gradient boosting', 45, 'Árvores capturam interações não lineares; bagging reduz variância e boosting corrige erros sequenciais com risco de overfitting.'),
        l('Função de perda, gradiente e descida', 40, 'O treinamento ajusta parâmetros na direção oposta ao gradiente da perda, com taxa de aprendizado e regularização controlando o percurso.'),
        l('Regularização e viés–variância', 40, 'L1/L2, dropout e early stopping reduzem ajuste excessivo; a escolha do modelo equilibra erro de viés e sensibilidade à amostra.')
      ]),
      m('Redes neurais e deep learning', 'Introduz arquiteturas modernas.', [
        l('Perceptrons multicamada e retropropagação', 45, 'Camadas não lineares compostas aproximam funções complexas, com gradientes calculados eficientemente pela regra da cadeia.'),
        l('CNN e processamento de imagens', 40, 'Convoluções compartilham pesos e preservam estrutura espacial, reduzindo parâmetros e explorando invariância local.'),
        l('Sequências, atenção e transformers', 45, 'Mecanismos de atenção ponderam relações entre posições sem depender de recorrência, sustentando modelos de linguagem contemporâneos.'),
        l('Aprendizado não supervisionado e representações', 40, 'K-means, PCA e autoencoders descobrem estrutura ou reduzem dimensionalidade sem rótulos, com validade dependente do objetivo.')
      ]),
      m('Avaliação, ética e produção', 'Leva modelos à decisão responsável.', [
        l('Validação cruzada, testes e reprodutibilidade', 40, 'Sementes, versões de dados e pipelines registrados permitem reproduzir resultados e comparar modelos de modo justo.'),
        l('Interpretação, explicabilidade e análise de erro', 40, 'Examinar erros por subgrupo e usar métodos de atribuição revela falhas que métricas agregadas escondem.'),
        l('Viés, justiça e privacidade', 40, 'Dados históricos podem reproduzir desigualdades; mitigação exige métricas por grupo, consentimento e proteção de dados sensíveis.'),
        l('Deploy, monitoramento e drift', 40, 'Distribuição de entrada e desempenho mudam após o lançamento, exigindo monitoramento de drift e re-treinamento planejado.')
      ])
    ],
    [
      q('Por que o vazamento de dados (data leakage) invalida a avaliação de um modelo?', ['Porque aumenta o custo de treino', 'Porque informação do conjunto de teste influencia o treinamento, inflando a performance medida', 'Porque impede o uso de GPU', 'Porque reduz o número de atributos'], 1, 'O modelo deve ser avaliado sobre dados realmente nunca vistos.'),
      q('Em um conjunto com 99% de casos negativos, qual métrica é mais informativa que acurácia?', ['Acurácia ajustada', 'Precisão, recall ou F1 da classe minoritária', 'Número de parâmetros', 'Taxa de aprendizado'], 1, 'Um classificador trivial que prevê sempre negativo atinge 99% de acurácia sem utilidade.'),
      q('A regularização L2 tem como efeito típico:', ['Aumentar todos os pesos sem limite', 'Penalizar pesos grandes, reduzindo overfitting', 'Eliminar a função de perda', 'Garantir 100% de acurácia'], 1, 'A penalidade sobre a norma dos pesos favorece soluções mais suaves.'),
      q('O que caracteriza data drift em produção?', ['Aumento do tamanho do servidor', 'Mudança na distribuição dos dados de entrada em relação ao treinamento', 'Redução do número de camadas', 'Alteração do idioma do código'], 1, 'A mudança do ambiente invalid gradualmente as suposições do modelo.')
    ]),

  c('ciencia-de-dados', 'Ciência de Dados', 'Intermediário', 160,
    'Análise exploratória, estatística inferencial, visualização, pipelines de dados e comunicação de resultados.',
    'O curso forma o analista de dados em todo o ciclo: coleta e limpeza, análise exploratória, estatística descritiva e inferencial, visualização eficaz, experimentação e comunicação de conclusões acionáveis.',
    'Ciência de dados combina estatística, computação e domínio do negócio; o valor final está na qualidade da pergunta e da decisão informada, não no volume de dados.',
    ['Realizar análise exploratória e diagnóstico de qualidade', 'Aplicar inferência estatística e testes com pressupostos verificados', 'Construir visualizações claras e honestas', 'Estruturar pipelines reproduzíveis de dados', 'Comunicar incerteza e recomendações a stakeholders'],
    'Analistas, gestores, profissionais de tecnologia e pesquisadores que trabalham com dados.',
    ['Pensamento estatístico', 'Tratamento de dados', 'Visualização e narrativa', 'Reprodutibilidade'],
    ['Noções de planilhas ou programação e matemática básica.'],
    'Relatório analítico completo: pergunta de negócio, pipeline de limpeza documentado, análise exploratória, teste de hipótese, visualizações e recomendações com limitações explícitas.',
    BIB_TEC,
    [
      m('Ciclo e qualidade dos dados', 'Estabelece rigor antes de qualquer inferência.', [
        l('Formulação da pergunta e fontes de dados', 30, 'Definir a decisão a ser apoiada e a unidade de análise determina quais dados são necessários e quais métricas fazem sentido.'),
        l('Perfilagem, valores ausentes e inconsistências', 40, 'Diagnóstico de distribuições, duplicatas e missingness evita conclusões baseadas em artefatos de coleta.'),
        l('Limpeza e transformação rastreável', 40, 'Cada transformação deve ser documentada e reprodutível por script, permitindo auditoria e atualização automática.'),
        l('Dicionário de dados e governança', 30, 'Definições formais de campos, unidades e regras de cálculo eliminam interpretações divergentes entre equipes.')
      ]),
      m('Análise exploratória e visualização', 'Transforma tabelas em understanding.', [
        l('Estatística descritiva e distribuições', 40, 'Média, mediana, dispersão, assimetria e quantis resumem dados, mas podem esconder multimodalidade e outliers.'),
        l('Relações, correlação e-armadilhas', 40, 'Correlação não implica causalidade; variáveis de confusão e agregação indevida produzem associações enganosas.'),
        l('Princípios de visualização e percepção', 40, 'Escolher o gráfico adequado, começar eixos em zero quando apropriado e evitar ruído tornam a leitura honesta e rápida.'),
        l('Segmentação e comparação justa', 35, 'Comparar grupos exige expor tamanhos amostrais, taxas normalizadas e contexto temporal.')
      ]),
      m('Inferência e experimentação', 'Quantifica incerteza e testa hipóteses.', [
        l('Amostragem, distribuições e erro padrão', 40, 'A forma como a amostra foi obtida limita a generalização mais do que o tamanho absoluto de registros.'),
        l('Intervalos de confiança e testes de hipótese', 45, 'p-value, nível de significância e poder devem ser interpretados junto ao tamanho do efeito e ao desenho do estudo.'),
        l('Testes A/B e desenho de experimentos', 45, 'Randomização, hipótese pré-registrada, tamanho amostral e métrica guardrail evitam decisões por flutuação aleatória.'),
        l('Séries temporais e sazonalidade', 40, 'Tendência, sazonalidade e autocorrelação exigem métodos próprios e validação temporal, não splits aleatórios.')
      ]),
      m('Comunicação e impacto', 'Converte análise em decisão.', [
        l('Estruturação de relatório e narrativa', 30, 'Contexto, método, achados, incertezas e recomendação em ordem clara respeitam o tempo de quem decide.'),
        l('Comunicação de incerteza e limitações', 35, 'Declarar pressupostos, lacunas de dados e alternativas interpretais aumenta a confiança e evita falsa precisão.'),
        l('Dashboards e métricas acionáveis', 35, 'Um painel útil responde a perguntas específicas com atualização confiável e indica o próximo passo possível.'),
        l('Ética e privacidade em análise', 30, 'Anonimização, agregação cuidadosa e contexto de uso protegem indivíduos e evitam conclusões discriminatórias.')
      ])
    ],
    [
      q('Qual consequência de calcular médias e normalizações antes de dividir treino e teste?', ['Melhora a generalização', 'Introduz vazamento de informação do teste para o treinamento', 'Reduz o tamanho da amostra', 'Elimina outliers'], 1, 'Os parâmetros de transformação devem ser ajustados apenas no conjunto de treino.'),
      q('Um p-value baixo indica:', ['A probabilidade de a hipótese nula ser verdadeira', 'Incompatibilidade dos dados com a hipótese nula, sob seus pressupostos', 'Grandeza prática do efeito', 'Que a amostra é representativa'], 1, 'Significância estatística não equivale a relevância prática nem prova a hipótese alternativa.'),
      q('Ao comparar duas cidades por total de casos de uma doença, qual cuidado é essencial?', ['Ignorar a população', 'Normalizar por população e expor taxas e tamanhos amostrais', 'Usar apenas média de idade', 'Arredondar os números'], 1, 'Totais absolutos refletem tamanho populacional, não risco.'),
      q('Em séries temporais, por que a divisão aleatória de dados é inadequada?', ['Porque é mais lenta', 'Porque permite que o modelo veja o futuro ao prever o passado', 'Porque impede gráficos', 'Porque exige mais colunas'], 1, 'A validação deve respeitar a ordem cronológica.')
    ]),

  c('seguranca-da-informacao', 'Segurança da Informação', 'Avançado', 180,
    'CIA, modelagem de ameaças, criptografia, autenticação,OWASP, segurança de redes e resposta a incidentes.',
    'O curso apresenta a segurança como propriedade sistêmica: princípios de confidencialidade, integridade e disponibilidade, gestão de riscos, controles técnicos e organizacionais, análise de vulnerabilidades e conduta em incidentes.',
    'Segurança não é produto único, mas processo contínuo de modelagem de ameaças, defesa em camadas, verificação e resposta.',
    ['Aplicar modelo CIA e gestão de riscos', 'Modelar ameaças e superfícies de ataque', 'Selecionar mecanismos criptográficos adequados', 'Identificar e mitigar vulnerabilidades comuns (OWASP)', 'Planejar resposta a incidentes e continuidade'],
    'Profissionais de TI, desenvolvedores, administradores de sistemas e gestores de risco.',
    ['Pensamento adversarial', 'Controles técnicos e administrativos', 'Análise de vulnerabilidades', 'Resposta e resiliência'],
    ['Redes de computadores e sistemas operacionais básicos.'],
    'Plano de segurança para uma aplicação: modelagem de ameaças, matriz de riscos, controles priorizados, checklist de hardening e plano de resposta a incidentes.',
    BIB_TEC,
    [
      m('Princípios e gestão de riscos', 'Estabelece a linguagem e o critério de decisão.', [
        l('Confidencialidade, integridade e disponibilidade', 30, 'Os três pilares orientam a avaliação de ativos e controles; proteger um deles pode afetar os outros, exigindo ponderação explícita.'),
        l('Ativos, ameaças, vulnerabilidades e impacto', 35, 'Risco resulta da combinação de ameaça, probabilidade de exploração e impacto sobre o ativo, não da existência isolada de uma falha.'),
        l('Modelagem de ameaças e superfície de ataque', 40, 'Diagramar fluxos de dados, fronteiras de confiança e pontos de entrada permite priorizar controles antes da implementação.'),
        l('Políticas, conformidade e menor privilégio', 30, 'Normas e políticas traduzem expectativas em regras operacionais verificáveis, com permissões mínimas e segregação de funções.')
      ]),
      m('Criptografia e identidade', 'Protege dados e verifica identidades.', [
        l('Criptografia simétrica, assimétrica e híbrida', 40, 'Chaves simétricas oferecem velocidade para volume; assimétricas resolvem troca de chaves e assinatura, combinadas em protocolos híbridos.'),
        l('Hash, sal, KDF e armazenamento de senhas', 40, 'Senhas devem ser armazenadas com hash lento e sal único por usuário, nunca em texto claro ou hash rápido reversível por tabela.'),
        l('Autenticação multifator e gestão de sessões', 40, 'MFA combina fatores independentes; sessões exigem expiração, invalidação e proteção contra roubo de token.'),
        l('TLS, certificados e cadeia de confiança', 35, 'TLS autentica o servidor e criptografa o transporte, dependendo de validação correta de certificado e configuração segura.')
      ]),
      m('Segurança de aplicações e sistemas', 'Aplica defesa em profundidade.', [
        l('Top 10 OWASP: injeção, controle de acesso e XSS', 45, 'Validação de entrada, consultas parametrizadas, escape de saída e autorização por recurso bloqueiam as falhas mais exploradas na Web.'),
        l('Hardening de sistemas e gestão de patches', 35, 'Reduzir serviços expostos, configurar permissões e manter correções atualizadas elimina vetores bem conhecidos.'),
        l('Segurança de APIs e segredos', 40, 'Autenticação, rate limiting, validação de esquema e gestão segura de chaves evitam exposição e abuso de serviços.'),
        l('Backup, recuperação e resiliência', 35, 'Cópias imutáveis, testes periódicos de restauração e plano de continuidade protegem contra ransomware e falhas.')
      ]),
      m('Detecção e resposta', 'Prepara a organização para incidentes.', [
        l('Logs, monitoramento e detecção de anomalias', 35, 'Registros íntegros e centralizados com correlação temporal permitem detectar e reconstruir atividades suspeitas.'),
        l('Ciclo de resposta a incidentes', 40, 'Preparação, identificação, contenção, erradicação, recuperação e lições aprendidas estruturam a conduta sob pressão.'),
        l('Testes de penetração e gestão de achados', 35, 'Testes autorizados validam controles sob perspectiva adversarial, com escopo, critérios e plano de remediação.'),
        l('Conscientização e engenharia social', 30, 'Phishing e manipulação exploram pessoas, exigindo treinamento contínuo e processos de verificação difíceis de burlar.')
      ])
    ],
    [
      q('Qual prática protege efetivamente contra injeção de SQL?', ['Filtrar caracteres no navegador', 'Consultas parametrizadas e validação no servidor', 'Ocultar mensagens de erro apenas', 'Usar HTTPS'], 1, 'Parâmetros separam código de dados antes da execução no banco.'),
      q('Por que senhas devem usar hash lento com sal único?', ['Para permitir recuperação da senha original', 'Para resistir a força bruta offline e tabelas precomputadas', 'Para reduzir o tamanho do banco', 'Para dispensar autenticação'], 1, 'O sal impede reuso de hashes entre usuários e o KDF lento encarece tentativas.'),
      q('A autenticação multifator é mais resistente porque:', ['Elimina a necessidade de senha sempre', 'Exige combinação de fatores independentes, reduzindo impacto de uma credencial vazada', 'Aumenta a velocidade de login', 'Substitui autorização'], 1, 'Compromisso de um fator não basta para obter acesso.'),
      q('Na resposta a incidentes, qual etapa vem imediatamente após a identificação?', ['Publicar nota pública', 'Contenção, para limitar o dano em curso', 'Apagar logs', 'Reiniciar todos os serviços sem análise'], 1, 'Conter antes de erradicar evita propagação e perda adicional.')
    ]),

  c('redes-de-computadores', 'Redes de Computadores', 'Intermediário', 140,
    'Modelo TCP/IP, endereçamento IP, roteamento, transporte, DNS, HTTP e introdução à segurança de rede.',
    'O curso explica como dados trafegam entre sistemas: encapsulamento em camadas, endereçamento IPv4/IPv6, sub-redes, protocolos de transporte, resolução de nomes e diagnóstico de falhas.',
    'Redes são a infraestrutura invisível de qualquer aplicação distribuída; compreender latência, perda e fragmentação é essencial para projetar e depurar sistemas.',
    ['Explicar encapsulamento e função de cada camada TCP/IP', 'Calcular sub-redes e interpretar máscaras IPv4', 'Distinguir TCP de UDP e seus casos de uso', 'Diagnosticar conectividade com ferramentas padrão'],
    'Estudantes de computação, técnicos de infraestrutura e desenvolvedores de sistemas distribuídos.',
    ['Análise de protocolos', 'Endereçamento e roteamento', 'Diagnóstico de rede', 'Compreensão de desempenho'],
    ['Noções de sistemas operacionais e linha de comando.'],
    'Plano de endereçamento e topologia para uma organização fictícia com VLANs, sub-redes, roteamento, DNS e relatório de diagnóstico.',
    BIB_TEC,
    [
      m('Arquitetura em camadas', 'Organiza a complexidade da comunicação.', [
        l('Modelo OSI e pilha TCP/IP', 30, 'Cada camada oferece serviços à superior e encapsula dados com cabeçalhos próprios, permitindo interoperabilidade entre implementações.'),
        l('Enquadramento, endereços MAC e Ethernet', 30, 'A camada de enlace entrega quadros dentro de uma rede local usando endereços físicos e detecção de colisão em meios compartilhados.'),
        l('IPv4, IPv6 e cabeçalhos', 35, 'O IPv4 usa 32 bits com esgotamento mitigado por NAT, enquanto o IPv6 amplia o espaço de endereços e simplifica configuração.'),
        l('MTU, fragmentação e descoberta de MTU', 30, 'Pacotes maiores que a unidade máxima de transmissão são fragmentados ou descartados, afetando desempenho e confiabilidade.')
      ]),
      m('Endereçamento e roteamento', 'Define como pacotes alcançam destinos.', [
        l('Máscaras, CIDR e cálculo de sub-redes', 45, 'A máscara divide endereço em parte de rede e parte de host, permitindo agregação de rotas e dimensionamento eficiente de blocos.'),
        l('Gateway, tabela de rotas e roteamento', 40, 'Roteadores escolhem o próximo salto por correspondência de prefixo mais longa, trocando informações por protocolos de roteamento.'),
        l('NAT e tradução de endereços', 35, 'NAT preserva endereços públicos e oculta topologia interna, mas adiciona estado e complexidade a certas aplicações.'),
        l('ARP, DHCP e configuração automática', 35, 'ARP resolve IP para MAC em rede local e DHCP atribui endereço, máscara, gateway e servidores DNS dinamicamente.')
      ]),
      m('Transporte e serviços', 'Garante entrega e resolução de nomes.', [
        l('TCP: handshake, confiabilidade e controle de congestionamento', 45, 'TCP estabelece conexão, numera segmentos, retransmite perdas e ajusta janela para evitar colapso da rede.'),
        l('UDP: datagramas e casos de uso', 30, 'UDP oferece baixa latência sem garantia de entrega nem ordenação, adequado a voz, vídeo ao vivo e consultas rápidas.'),
        l('DNS: hierarquia, cache e registros', 40, 'O DNS traduz nomes em endereços por consultas recursivas e iterativas, com tipos de registro e TTL controlando disseminação.'),
        l('Portas, sockets e multiplexação', 30, 'A combinação de endereço IP, porta e protocolo identifica o processo destino e permite múltiplas conexões simultâneas.')
      ]),
      m('Diagnóstico e segurança', 'Transforma sintomas em causas.', [
        l('Ping, traceroute, dig e ss', 35, 'Ferramentas padrão isolam falhas de resolução, roteamento, alcance e porta aberta em etapas ordenadas.'),
        l('Latência, jitter, perda e largura de banda', 35, 'Desempenho percebido depende de mais que velocidade nominal: filas, perda e variação afetam aplicações interativas.'),
        l('Firewalls, ACLs e segmentação', 35, 'Políticas de filtragem e divisão em redes restringem movimento lateral e expõem apenas serviços necessários.'),
        l('TLS, VPN e comunicação segura', 30, 'Criptografia protege dados em trânsito contra interceptação e alteração em redes não confiáveis.')
      ])
    ],
    [
      q('Qual protocolo garante entrega ordenada e confiável com controle de congestionamento?', ['UDP', 'TCP', 'ARP', 'DHCP'], 1, 'TCP usa handshake, números de sequência, ACKs e janela de congestionamento.'),
      q('Em CIDR /26, quantos endereços de host utilizáveis existem por sub-rede IPv4?', ['62', '64', '126', '254'], 0, '32 − 26 = 6 bits de host → 64 endereços, menos rede e broadcast = 62.'),
      q('O papel principal do DNS é:', ['Criptografar pacotes', 'Resolver nomes de domínio em endereços IP', 'Atribuir portas', 'Rotear entre autonomias'], 1, 'O sistema de nomes hierárquico mapeia domínios a registros, como A e AAAA.'),
      q('Qual comando permite consultar registros DNS diretamente?', ['traceroute', 'dig', 'ipconfig /flush', 'netstat -r'], 1, 'dig realiza consultas DNS e exibe seção de resposta, autoridade e adicionais.')
    ]),

  c('computacao-em-nuvem', 'Computação em Nuvem', 'Intermediário', 130,
    'Modelos de serviço, implantação, elasticidade, containers, arquitetura distribuída, custos e governança.',
    'O curso apresenta os fundamentos de computação em nuvem e arquitetura distribuída: IaaS, PaaS, SaaS, regiões e zonas, escalabilidade, balanceamento, storage, containers, orquestração e FinOps.',
    'A nuvem não é "servidor de outra pessoa": é um modelo de recursos sob demanda que exige redesenho de arquitetura para tirar proveito de elasticidade e resiliência.',
    ['Diferenciar modelos de serviço e de implantação', 'Projetar para escalabilidade horizontal e tolerância a falhas', 'Aplicar containers, orquestração e infraestrutura como código', 'Analisar custos, segurança e conformidade em nuvem'],
    'Desenvolvedores, arquitetos, administradores de sistemas e gestores de tecnologia.',
    ['Arquitetura distribuída', 'Operação e automação', 'Gestão de custos e riscos', 'Resiliência'],
    ['Redes de computadores e noções de sistemas operacionais.'],
    'Arquitetura de implantação em nuvem com diagrama de componentes, política de escalabilidade, plano de backup, controle de acesso e estimativa de custo mensal.',
    BIB_TEC,
    [
      m('Modelos e infraestrutura', 'Define o vocabulário e os blocos disponíveis.', [
        l('IaaS, PaaS, SaaS e responsabilidade compartilhada', 35, 'Cada modelo transferediferentes fatias de gestão ao provedor, mas segurança de dados e configuração permanecem responsabilidade do cliente.'),
        l('Regiões, zonas de disponibilidade e latência', 30, 'Distribuir recursos entre zonas e regiões aumenta disponibilidade e aproxima dados dos usuários, com custos de replicação.'),
        l('Compute: instâncias, funções serverless e containers', 40, 'Máquinas virtuais oferecem controle, containers padronizam execução e funções eliminam gestão de servidores para cargas eventuais.'),
        l('Armazenamento: objetos, blocos e arquivos', 35, 'Objetos escalam horizontalmente com acesso via API, blocos oferecem baixa latência para discos e arquivos preservam hierarquia compartilhada.')
      ]),
      m('Arquitetura distribuída', 'Projeta sistemas que sobrevivem a falhas.', [
        l('Escalabilidade vertical e horizontal', 40, 'Escalar horizontalmente adicionando instâncias aumenta capacidade e redundância, exigindo aplicação sem estado local.'),
        l('Balanceamento de carga e health checks', 35, 'O balanceador distribui requisições entre instâncias saudáveis e remove automaticamente nós que falham.'),
        l('Bancos gerenciados, réplicas e cache', 40, 'Réplicas de leitura, cache distribuído e particionamento melhoram vazão, mas exigem decisões explícitas sobre consistência.'),
        l('Mensageria, filas e desacoplamento', 35, 'Filas absorvem picos e permitem processamento assíncrono, aumentando resiliência diante de falhas temporárias.')
      ]),
      m('Automação e operação', 'Substitui configuração manual por processo verificável.', [
        l('Infraestrutura como código e versionamento', 40, 'Descrever recursos em arquivos versionados permite revisão, reprodução de ambientes e redução de drift de configuração.'),
        l('Containers, imagens e orquestração', 45, 'Imagens imutáveis e orquestradores automatizam deploy, reinício, escala e descoberta de serviços.'),
        l('Observabilidade: logs, métricas e traces', 35, 'Instrumentação consistente correlaciona sintomas de latência e erro a componentes específicos do sistema distribuído.'),
        l('CI/CD e ambientes reproduzíveis', 30, 'Pipelines automatizados e ambientes parametrizados reduzem diferenças entre desenvolvimento, homologação e produção.')
      ]),
      m('Segurança, custo e governança', 'Sustenta a operação de modo responsável.', [
        l('Identidade, permissões e segredos', 40, 'Papéis com menor privilégio, MFA e cofres de segredos reduzem o risco de comprometimento de credenciais.'),
        l('Redes privadas, firewalls e exposição mínima', 35, 'Segmentar redes e evitar exposição pública desnecessária limita a superfície de ataque.'),
        l('Gestão de custos e FinOps', 35, 'Etiquetagem, orçamento por serviço, dimensionamento correto e desligamento de recursos ociosos controlam a fatura.'),
        l('Continuidade, backup e conformidade', 30, 'Backups imutáveis, testes de recuperação e políticas de retenção atendem a requisitos legais e operacionais.')
      ])
    ],
    [
      q('Qual característica define escalabilidade horizontal?', ['Aumentar a potência de uma única máquina', 'Adicionar mais instâncias para dividir a carga', 'Reduzir o número de requisições', 'Aumentar o tamanho do disco'], 1, 'Escalar horizontalmente amplia capacidade adicionando nós, favorecendo redundância.'),
      q('A responsabilidade compartilhada em nuvem implica que:', ['O provedor é responsável por tudo', 'A segurança dos dados e a configuração do cliente continuam sob responsabilidade do cliente', 'O cliente não gerencia usuários', 'Não há necessidade de backup'], 1, 'Mesmo em PaaS/SaaS, configuração de acesso e classificação de dados cabem ao cliente.'),
      q('Infraestrutura como código traz como principal benefício:', ['Aumento de configurações manuais', 'Ambientes reproduzíveis, revisáveis e versionados', 'Eliminação de redes', 'Redução da segurança'], 1, 'A descrição declarativa permite repetir e auditar a infraestrutura.'),
      q('Para cargas assíncronas com picos variáveis, qual padrão é mais adequado?', ['Processamento síncrono em uma única instância', 'Filas com consumidores escaláveis', 'Armazenamento local de estado', 'Desativação de health checks'], 1, 'Filas desacoplam produtores e consumidores e absorvem variações de demanda.')
    ]),

  c('desenvolvimento-de-jogos', 'Desenvolvimento de Jogos', 'Avançado', 220,
    'Design de jogos, loop de jogo, física, renderização, IA de NPCs, áudio e pipeline de produção.',
    'O curso cobre as disciplinas que sustentam um jogo: mecânicas e balanceamento, arquitetura de loop e estado, input, colisão e física, renderização 2D/3D, comportamento de NPCs, áudio interativo e publicação.',
    'Jogos são sistemas interativos complexos nos quais código, arte, som e design de interação convergem a cada frame.',
    ['Projetar mecânicas, regras e loop de jogo', 'Implementar atualização por tempo delta e gerenciar estados', 'Resolver colisões e integrar física básica', 'Criar comportamentos de NPCs e áudio reativo', 'Estruturar pipeline de produção e otimização'],
    'Desenvolvedores, designers, artistas técnicos e criadores independentes.',
    ['Design sistêmico', 'Programação em tempo real', 'Física e interação', 'Pipeline e otimização'],
    ['Programação intermediária e estruturas de dados.'],
    'Protótipo jogável vertical slice com mecânica central, estados de jogo, colisão, inimigo com IA simples, áudio e documentação de balanceamento.',
    BIB_TEC,
    [
      m('Design e sistema', 'Define a experiência antes do motor.', [
        l('Mecânicas, dinâmicas e estética', 35, 'Regras formais produzem dinâmicas durante o jogo, que por sua vez sustentam a experiência emocional e a identidade estética.'),
        l('Loop de jogo: input, atualização, renderização', 40, 'A cada frame o sistema lê entrada, atualiza estado com tempo delta e desenha a cena, exigindo separação entre lógica e apresentação.'),
        l('Máquinas de estado e fluxo de telas', 35, 'Estados explícitos (menu, jogo, pausa, vitória, derrota) evitam transições ambíguas e bugs de input.'),
        l('Balanceamento, dificuldade e feedback ao jogador', 35, 'Curvas de progressão, recompensa e punição são ajustadas por playtesting, não apenas por intuição do designer.')
      ]),
      m('Espaço, colisão e física', 'Implementa a interação com o mundo.', [
        l('Coordenadas, câmera e transformações', 35, 'Sistemas de coordenadas de mundo, câmera e tela exigem conversões consistentes para input, colisão e renderização.'),
        l('AABB, círculos e detecção de colisão', 40, 'Volumes simples permitem testes rápidos; detecção separa-se de resposta, que decide empurrão, dano ou bloqueio.'),
        l('Movimento, aceleração e integração por delta time', 40, 'Atualizar posição com tempo delta torna o comportamento independente da taxa de quadros e evita saltos em telas distintas.'),
        l('Física rígida, gravidade e restrições', 35, 'Motores físicos resolvem forças e restrições, mas exigem limites de velocidade e camadas de colisão para estabilidade.')
      ]),
      m('Inteligência, áudio e conteúdo', 'Dá vida ao mundo interativo.', [
        l('Comportamento de NPCs: máquinas de estado e pathfinding', 45, 'Patrulhar, perseguir e atacar organizam-se em estados; busca de caminho em grade ou navmesh permite deslocamento coerente.'),
        l('Áudio interativo eeventos', 35, 'Música adaptativa e efeitos disparados por estado ou posição integram o retorno sensorial à ação do jogador.'),
        l('Animação, sprites e blending', 35, 'Transições suaves entre estados de animação e sincronia com hitboxes evitam descompasso entre imagem e mecânica.'),
        l('Dados externos e ferramentas de level design', 35, 'Separar parâmetros de balanceamento e fases em arquivos editáveis acelera iteração sem recompilar o jogo.')
      ]),
      m('Produção e otimização', 'Leva o protótipo a produto.', [
        l('Perfilamento de CPU, GPU e memória', 40, 'Medir tempo por sistema e alocações por frame identifica gargalos reais antes de otimizações especulativas.'),
        l('Batching, culling e gestão de recursos', 40, 'Reduzir draw calls, não renderizar o que está fora de tela e carregar recursos sob demanda sustentam taxa de quadros estável.'),
        l('Salvamento, serialização e versões', 30, 'Formato versionado e validado protege progresso do jogador contra corrupção e mudanças futuras.'),
        l('Playtesting, telemetria e lançamento', 35, 'Observar jogadores revela problemas de clareza e dificuldade que o próprio autor não percebe; testes fecham o ciclo.')
      ])
    ],
    [
      q('Por que atualizar posição usando tempo delta (dt)?', ['Para aumentar a resolução', 'Para manter a velocidade consistente independentemente da taxa de quadros', 'Para reduzir o tamanho da memória', 'Para eliminar colisões'], 1, 'Sem dt, o jogo corre mais rápido em telas com maior frame rate.'),
      q('A detecção de colisão difere da resposta de colisão porque:', ['São sinônimos', 'A primeira identifica sobreposição; a segunda decide o efeito resultante', 'A primeira só vale para 3D', 'A segunda é opcional sempre'], 1, 'Separar as etapas permite reutilizar detecção com diferentes regras de reação.'),
      q('Uma máquina de estados em NPCs serve para:', ['Gerar texturas', 'Organizar modos de comportamento e transições bem definidas', 'Comprimir áudio', 'Substituir a câmera'], 1, 'Estados explícitos reduzem condições espagueti e tornam o comportamento previsível.'),
      q('O culling é uma técnica de otimização que:', ['Aumenta a quantidade de polígonos', 'Evita processar e desenhar objetos fora do campo de visão', 'Remove a física', 'Acelera a internet'], 1, 'Não processar o que não é visível economiza CPU e GPU.')
    ]),

  c('robotica', 'Robótica', 'Avançado', 200,
    'Cinemática, dinâmica, sensores, atuadores, controle, percepção e programação de robôs manipuladores e móveis.',
    'O curso introduz a engenharia robótica integrando mecanismos, eletrônica, modelagem matemática e controle: cinemática direta e inversa, sensores, atuadores, controladores PID, navegação e arquitetura de software.',
    'Robótica é systems engineering físico: decisões de software interagem com inércia, atrito, ruído de sensor e limitações de energia.',
    ['Modelar cinemática direta e inversa de manipuladores', 'Selecionar sensores e atuadores conforme requisitos', 'Projetar controladores de posição e velocidade', 'Integrar percepção, planejamento e execução segura'],
    'Engenheiros, estudantes de automação, mecatrônica, computação e entusiastas com base técnica.',
    ['Modelagem matemática de mecanismos', 'Controle e instrumentação', 'Integração hardware-software', 'Segurança operacional'],
    ['Álgebra linear, cálculo, programação e noções de eletricidade.'],
    'Projeto de célula robótica simplificada: modelagem cinemática, escolha de atuadores e sensores, projeto de controle, simulação de trajetória e análise de segurança.',
    BIB_TEC,
    [
      m('Mecanismos e cinemática', 'Descreve geometricamente o movimento.', [
        l('Graus de liberdade, juntas e espaço de trabalho', 35, 'A quantidade e o tipo de juntas definem os graus de liberdade e o volume acessível pelo efetor do robô.'),
        l('Transformações homogêneas e cinemática direta', 45, 'Matrizes 4×4 encadeiam translações e rotações para obter a pose do efetor a partir dos ângulos das juntas.'),
        l('Cinemática inversa e singularidades', 45, 'Calcular ângulos a partir da pose desejada pode ter múltiplas soluções ou nenhuma; singularidades reduzem controlabilidade.'),
        l('Trajetórias, interpolação e jerk', 35, 'Planejar posição, velocidade e aceleração ao longo do tempo reduz vibração, desgaste mecânico e erro de seguimento.')
      ]),
      m('Sensores, atuadores e eletrônica', 'Conecta o controlador ao mundo físico.', [
        l('Motores DC,motores de passo e servos', 40, 'Cada atuador oferece trade-offs de torque, precisão, velocidade e realimentação, definindo a arquitetura de controle.'),
        l('Encoders, IMUs e sensores de proximidade', 40, 'Sensores fornecem realimentação para posição, orientação e detecção de obstáculos, com resolução, ruído e latência próprios.'),
        l('Condicionamento de sinal e aquisição', 35, 'Filtragem, amplificação e conversão A/D determinam a fidelidade com que o controlador observa o ambiente.'),
        l('Alimentação, segurança elétrica e atuação', 30, 'Dimensionamento de fonte, proteção contra sobrecorrente e parada de emergência são requisitos de projeto.')
      ]),
      m('Controle e percepção', 'Faz o sistema alcançar objetivos com precisão.', [
        l('Malha aberta, malha fechada e realimentação', 40, 'Medir a saída e corrigir o erro permite compensar perturbações e variações de carga que a malha aberta não percebe.'),
        l('Controlador PID e sintonia', 45, 'Termos proporcional, integral e derivativo equilibram rapidez, erro estacionário e overshoot; sintonia deve ser validada no sistema real.'),
        l('Modelo dinâmico, atrito e inércia', 40, 'A dinâmica explica por que comandos não produzem movimento instantâneo e orienta estratégias de compensação.'),
        l('Fusão de sensores e localização', 40, 'Combinar fontes complementares, como IMU e odometria, reduz incerteza e sustenta navegação em robôs móveis.')
      ]),
      m('Arquitetura e segurança', 'Organiza software e operação confiável.', [
        l('Arquitetura em tempo real e ROS', 40, 'Nós, tópicos e serviços estruturam a comunicação entre percepção, planejamento e controle com requisitos de latência.'),
        l('Planejamento de movimento e evitamento', 40, 'Mapas de ocupação e algoritmos de busca geram trajetórias livres de colisão em ambientes conhecidos ou parciais.'),
        l('Simulação, calibração e validação', 35, 'Testar em simulação reduz risco, mas a calibração e os testes físicos permanecem indispensáveis.'),
        l('Segurança humano-robô e normas', 35, 'Zonas de segurança, limites de força, parada emergencial e avaliação de risco protegem operadores em espaço compartilhado.')
      ])
    ],
    [
      q('A cinemática direta calcula:', ['Os ângulos das juntas a partir da pose final', 'A pose do efetor a partir dos ângulos e parâmetros das juntas', 'A força necessária', 'O consumo energético'], 1, 'Parte-se do espaço de juntas para o espaço cartesiano.'),
      q('O termo integral de um controlador PID atua principalmente sobre:', ['A velocidade de resposta inicial', 'O erro acumulado ao longo do tempo, reduzindo erro estacionário', 'Apenas o ruído do sensor', 'A alimentação do motor'], 1, 'A integral elimina offset persistente, mas pode aumentar overshoot se mal sintonizada.'),
      q('Uma singularidade cinemática ocorre quando:', ['O robô atinge a velocidade máxima', 'Perde-se grau de liberdade efetivo e a matriz jacobiana fica mal condicionada', 'O sensor falha', 'A bateria acaba'], 1, 'Nessas configurações, pequenas mudanças na pose exigem velocidades muito altas nas juntas.'),
      q('A fusão de sensores é empregada para:', ['Aumentar o número de cabos', 'Reduzir incerteza combinando fontes com erros complementares', 'Eliminar atuadores', 'Substituir o controle'], 1, 'Fontes distintas compensam limitações mútuas, como drift e ruído.')
    ]),

  c('arquitetura-de-computadores', 'Arquitetura de Computadores', 'Avançado', 180,
    'Organização de processadores, memória hierárquica, cache, pipeline, instruções e parallelismo.',
    'O curso examina como um computador executa programas: representação de dados, conjuntos de instruções, ciclo de busca e execução, hierarquia de memória, cache, pipeline e paralelismo.',
    'Compreender arquitetura explica por que certos algoritmos são rápidos ou lentos em hardware real e fundamenta otimizações de desempenho e segurança.',
    ['Explicar ciclo de instrução e conjunto de instruções', 'Analisar hierarquia de memória e comportamento de cache', 'Identificar hazards em pipeline', 'Avaliar paralelismo e limites de desempenho'],
    'Estudantes de engenharia da computação, sistemas e desenvolvedores interessados em desempenho.',
    ['Pensamento de baixo nível', 'Análise de desempenho', 'Localidade de memória', 'Compreensão de paralelismo'],
    ['Lógica de programação, álgebra binária e noções de eletrônica digital.'],
    'Relatório de análise de desempenho: medir efeito de padrões de acesso à memória em cache e explicar resultado com base em localidade e custo de miss.',
    BIB_TEC,
    [
      m('Representação e instruções', 'Estabelece a base binária da execução.', [
        l('Dados binários, complemento de dois e ponto flutuante', 35, 'Inteiros com sinal usam complemento de dois e reais seguem IEEE 754, com limites de precisão e overflow que afetam cálculos.'),
        l('Portas lógicas, ALU e caminho de dados', 35, 'Combinacões de portas implementam operações aritméticas e lógicas que a ALU executa sobre registradores.'),
        l('ISA, modos de endereçamento e codificação', 40, 'O conjunto de instruções define a interface entre software e hardware, incluindo registradores, operandos e modos de acesso.'),
        l('Ciclo fetch-decode-execute e interrupções', 35, 'O processador busca instrução, decodifica e executa; interrupções redirecionam a execução para tratar eventos externos.')
      ]),
      m('Memória e cache', 'Explica o papel da localidade no desempenho.', [
        l('Hierarquia: registradores, L1, L2, L3, RAM e disco', 40, 'Níveis mais próximos do processador são menores e mais rápidos, explorando localidade temporal e espacial dos programas.'),
        l('Mapeamento de cache, miss e políticas de substituição', 45, 'Conjuntos e associatividade determinam conflitos; miss obriga busca em nível inferior e penaliza latência.'),
        l('Memória virtual, paginação e TLB', 40, 'Tradução de endereços por páginas isola processos e amplia espaço endereçável, com TLB acelerando traduções frequentes.'),
        l('Localidade e layout de dados', 35, 'Percorrer arrays em ordem contígua e estruturar dados alinhados pode produzir ganhos maiores que micro-otimizações aritméticas.')
      ]),
      m('Pipeline e paralelismo', 'Analisa como aumentar vazão de execução.', [
        l('Pipeline de instruções e hazards', 45, 'Sobrepor estágios aumenta vazão, mas dependências de dados, de controle e de recursos exigem encaminhamento ou bolhas.'),
        l('Previsão de desvios e execução especulativa', 40, 'Prever saltos mantém o pipeline cheio; erro de previsão obriga a descartar trabalho especulativo e incorre em penalidade.'),
        l('Superscalar, out-of-order e multicore', 40, 'Múltiplas unidades e reordenação explorem paralelismo em nível de instrução, enquanto múltiplos núcleos exigem paralelismo explícito.'),
        l('Lei de Amdahl e limites de escalonamento', 35, 'A porção serial do programa limita o ganho máximo de paralelização, independentemente do número de núcleos.')
      ]),
      m('Sistema e medição', 'Conecta teoria a evidência de desempenho.', [
        l('Barramento, DMA e coordenação de E/S', 35, 'DMA permite transferência de blocos sem ocupar o processador, exigindo arbitragem de acesso à memória.'),
        l('Contadores de desempenho e profiling', 35, 'Eventos de hardware como cache misses, branch mispredictions e ciclos por instrução orientam diagnóstico fundamentado.'),
        l('Consumo energético e limites térmicos', 30, 'O desempenho sustentável depende de dissipação e orçamento de energia, afetando frequência e projeto de sistemas móveis.'),
        l('Segurança em nível de arquitetura', 35, 'Execução especulativa e cache compartilhado introduzem canais laterais, mitigados por barreiras e isolamento.')
      ])
    ],
    [
      q('Qual tipo de localidade explica reutilizar rapidamente a mesma variável em um laço?', ['Localidade espacial', 'Localidade temporal', 'Localidade de rede', 'Localidade de disco'], 1, 'Localidade temporal refere-se à reutilização de endereço em intervalo curto.'),
      q('Um cache miss ocorre quando:', ['O dado está no registrador', 'O bloco solicitado não está no nível de cache consultado', 'A ALU executa uma divisão', 'O sistema reinicia'], 1, 'A requisição precisa então ser atendida por um nível inferior mais lento.'),
      q('A Lei de Amdahl estabelece que o ganho de paralelização é limitado por:', ['Número de núcleos apenas', 'A fração do programa que permanece serial', 'Tamanho do cache', 'Frequência do barramento'], 1, 'Mesmo com núcleos infinitos, a parte serial define o tempo mínimo.'),
      q('Um hazard de dados em pipeline pode ser resolvido por:', ['Desativar a memória', 'Encaminhamento (forwarding) ou inserção de bolhas', 'Aumentar a fonte', 'Remover interrupções'], 1, 'Forwarding entrega o resultado antes de gravá-lo no registrador; bolhas aguardam a escrita.')
    ])
];