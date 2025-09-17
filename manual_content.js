window.manualContent = {
    // Identificação
    "etp_unidade_demandante": {
        conceito: `<h4>Conceito</h4><p>É a unidade dentro da estrutura do TSE que identifica a necessidade e inicia o processo de planejamento da contratação. A correta identificação é fundamental para a atribuição de responsabilidades e para a contextualização da demanda.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Informe o nome completo da unidade, preferencialmente acompanhado da sigla. Exemplos:</p><ul><li>Secretaria de Tecnologia da Informação - STI</li><li>Assessoria de Exame de Contas Eleitorais e Partidárias - ASEPA</li><li>Secretaria de Gestão de Pessoas - SGP</li></ul>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box"><strong>Boas Práticas de Gestão:</strong> A identificação clara do demandante é essencial para a rastreabilidade e a governança do processo de contratação.</div>`
    },
    "etp_titulo": {
        conceito: `<h4>Conceito</h4><p>O título é a identificação formal do ETP. Ele deve ser conciso e direto, resumindo o atendimento da necessidade, de forma que seja facilmente compreendido por qualquer leitor do documento. É importante elaborar o título após a escolha da solução.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>O título deve ser conciso (máximo 10-12 palavras), resumindo a necessidade principal a ser solucionada. Exemplos:
                            <ul>
                                <li>"Solução de Videoconferência Corporativa"</li>
                                <li>"Aquisição de Notebooks para Servidores"</li>
                                <li>"Serviço de Manutenção Predial Preventiva e Corretiva"</li>
                            </ul>
                        </p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box"><strong>Boas Práticas de Gestão:</strong> Um título claro e focado no atendimento da necessidade do TSE é essencial para uma identificação ágil do ETP.</div>`
    },
    "etp_numero_processo_sei": {
        conceito: `<h4>Conceito</h4><p>Refere-se ao número único de protocolo do processo administrativo eletrônico no Sistema Eletrônico de Informações (SEI) onde o ETP e todos os demais documentos da fase de planejamento da contratação são registrados e tramitam.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Insira o número completo do processo SEI, seguindo o formato padrão do sistema: <span class="code-snippet">0000.00.000000000-0</span>. Esse vínculo formal é indispensável para a transparência e a auditoria do processo.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box"><strong>Lei nº 12.527/2011 (Lei de Acesso à Informação):</strong> A vinculação a um processo formal garante a publicidade e a transparência dos atos administrativos, permitindo o controle social e institucional.</div>`
    },
    "etp_tipo": {
        conceito: `<h4>Conceito</h4><p>A Instrução Normativa TSE nº 11/2021 prevê a possibilidade de um ETP Simplificado para contratações de menor complexidade ou valor, desde que haja autorização formal da Secretaria de Administração ou da Diretoria-Geral. O ETP Completo é o padrão para a maioria das contratações.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Completo" para a maioria das contratações. Selecione "Simplificado" apenas se você já tiver a autorização formal prévia.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Lei nº 14.133/2021:</strong> O Art. 18, § 1º e § 2º, tratam dos elementos mínimos do ETP.
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> Regulamenta a possibilidade de ETP Simplificado.
                        </div>`
    },
    "etp_auth": {
        conceito: `<h4>Conceito</h4><p>A elaboração de um ETP Simplificado exige autorização prévia da Secretaria de Administração ou da Diretoria-Geral do TSE. Esta autorização deve ser formalizada em um documento no SEI.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" se você já possui a autorização formal. Se a resposta for "Não", o aplicativo redirecionará automaticamente para o modo "ETP Completo", pois a autorização é um pré-requisito indispensável para o ETP Simplificado.</p>
                        <p><strong>Nota:</strong> Este campo só é visível se o "Tipo de ETP" for "Simplificado".</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> Define os requisitos para a elaboração do ETP Simplificado.
                        </div>`
    },
    "etp_auth_sei_number": {
        conceito: `<h4>Conceito</h4><p>O número de protocolo do documento SEI que contém a autorização formal para a elaboração do ETP Simplificado.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Informe o número do documento SEI que formaliza a autorização. Ex: <span class="code-snippet">0000000</span>.</p>
                        <p><strong>Nota:</strong> Este campo só é visível se o "Tipo de ETP" for "Simplificado".</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> Exige a formalização da autorização para o ETP Simplificado.
                        </div>`
    },

    // Capítulo 1
    "c1_1_indicacao_necessidade": {
        conceito: `<h4>Conceito</h4><p>Este é o coração do ETP. Trata-se da descrição clara, direta e precisa do problema que a Administração enfrenta ou da oportunidade de melhoria que se apresenta. O foco deve ser na "dor" da Administração, e não na "receita" (a solução).</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Descreva o "quê" e o "porquê" da necessidade. Essencialmente, responda à pergunta: Qual é o problema a ser resolvido?</p><p><strong>Exemplo:</strong> <em>"Atualização do sistema de videoconferência do Tribunal, com o fim de garantir a segurança e a fidedignidade dos registros de reunião e de sessão de julgamento."</em> O foco não deve ser na solução, e sim na necessidade.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Lei nº 14.133/2021:</strong> O Art. 18, § 1º, I, exige a "descrição da necessidade da contratação, considerado o problema a ser resolvido sob a perspectiva do interesse público".
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, I, "a", indica que o ETP deve conter a necessidade a ser atendida.
                        </div>`
    },
    "c1_2_situacoes_problemas": {
        conceito: `<h4>Conceito</h4><p>Este campo detalha a necessidade apresentada no item anterior, materializando-a em dificuldades concretas e observáveis no dia a dia do Tribunal. Ele serve para dar dimensão ao problema, mostrando como ele afeta processos, pessoas e resultados.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Liste as dificuldades práticas enfrentadas pela ausência de uma solução adequada. Seja específico e, se possível, quantifique os problemas.</p><p><strong>Exemplo:</strong> <em>"As dificuldades enfrentadas incluem: 1) Quedas constantes de conexão durante as sessões, gerando atrasos e perda de informações; 2) Impossibilidade de gravar reuniões importantes para consulta posterior; 3) Ausência de recursos de transcrição automática, o que gera retrabalho manual para a elaboração de atas; 4) Riscos de segurança pelo uso de plataformas não homologadas pelos servidores para contornar as limitações da ferramenta atual."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Lei nº 14.133/2021, Art. 18, § 1º, I:</strong> Este item complementa a descrição da necessidade, detalhando o "problema a ser resolvido".
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, I, "b", indica que o ETP deve conter a descrição da necessidade a ser atendida.
                        </div>`
    },
    "c1_3_contexto_externo": {
        conceito: `<h4>Conceito</h4><p>Nenhum órgão público atua isoladamente. Este campo situa a necessidade do TSE em um contexto mais amplo, analisando fatores externos (tecnológicos, legais, sociais, de mercado) que a influenciam, justificam ou tornam sua solução mais urgente.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Analise o ambiente externo ao TSE. Considere avanços tecnológicos, mudanças na legislação ou novas práticas de mercado.</p><p><strong>Exemplo:</strong> <em>"A crescente adoção do trabalho híbrido em toda a Administração Pública e a necessidade de interconexão com outros órgãos do Judiciário (STF, STJ, CNJ), que já utilizam plataformas modernas de comunicação, exigem que o TSE se atualize na adoção de novas tecnologias de comunicação."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, I, "b", 3, indica que o ETP deve conter a descrição da necessidade a ser atendida, incluindo a análise do cenário atual.
                        </div>`
    },
    "c1_4_processos_anteriores": {
        conceito: `<h4>Conceito</h4><p>Este campo resgata o histórico de tentativas do TSE para resolver a mesma (ou uma similar) necessidade. A análise das tentativas de solução, com o registro de acertos e erros, é fundamental para justificar a necessidade de uma nova solução.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Se o TSE já tentou resolver essa necessidade antes, descreva as tentativas (licitações, projetos internos, contratos anteriores) e explique por que não foram suficientes ou por que a necessidade ressurgiu. Se for a primeira vez que o Tribunal lida com essa demanda, declare isso explicitamente.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Princípio da Eficiência (Art. 37, CF/88):</strong> Aprender com o histórico de contratações é uma forma de garantir a eficiência, evitando o desperdício de recursos com soluções que já se provaram ineficazes.
                        </div>`
    },
    "c1_5_publico_alvo": {
        conceito: `<h4>Conceito</h4><p>Identifica quem serão os beneficiários diretos ou os principais impactados pela solução a ser contratada. Definir o público-alvo ajuda a dimensionar a solução e a avaliar o alcance e a relevância da contratação.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Identifique os grupos que serão diretamente beneficiados. Seja o mais específico possível.</p><p><strong>Exemplo:</strong> <em>"Servidores e colaboradores do TSE em trabalho presencial, híbrido ou remoto; Ministros e assessores; juízes eleitorais de todo o país; e representantes de partidos políticos que participam de reuniões e sessões virtuais com o Tribunal."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, I, "b", 8, indica que o ETP deve conter o público-alvo da contratação pretendida.
                        </div>`
    },
    "c1_6_impactos_necessidade_nao_sanada": {
        conceito: `<h4>Conceito</h4><p>Este campo descreve o "custo da inação". Ele tem o objetivo de demonstrar as consequências negativas e os prejuízos concretos para o TSE caso nada seja feito para resolver o problema.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Descreva as consequências negativas de forma clara. Foque nos prejuízos para as atividades finalísticas e administrativas do Tribunal.</p><p><strong>Exemplo:</strong> <em>"A permanência da situação atual acarretará: 1) Atrasos em deliberações importantes para o processo eleitoral; 2) Riscos de segurança da informação com o uso continuado de plataformas não homologadas; 3) Perda de produtividade das equipes devido a retrabalho e problemas técnicos; 4) Aumento de custos operacionais com deslocamentos que poderiam ser evitados."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Princípio da Motivação:</strong> A demonstração dos impactos negativos serve como parte essencial da motivação do ato administrativo que justifica o atendimento da necessidade.
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, I, "b", 6, afirma que o ETP deve indicar as consequências quanto ao não atendimento das necessidades.
                        </div>`
    },
    "c1_7_alinhamento_estrategico_sim_nao": {
        conceito: `<h4>Conceito</h4><p>Este campo verifica se a contratação pretendida não é uma ação isolada, mas sim uma iniciativa que contribui para o alcance dos objetivos maiores do Tribunal, definidos em seus instrumentos de planejamento de longo prazo, como o Planejamento Estratégico Institucional (PEI) ou o Plano Diretor de Tecnologia da Informação e Comunicação (PDTIC).</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Consulte o PEI e o PDTIC vigentes no TSE. Verifique se a sua necessidade se conecta a algum dos objetivos ou iniciativas estratégicas descritos nesses documentos. O Plano de Contratações Anual (PCA) também pode indicar se há um alinhamento estratégico da contratação caso ela já esteja inserida nele. Selecione "Sim" ou "Não".</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, I, "b", 7, afirma que a descrição do ETP deve conter a indicação quanto ao alinhamento com o Planejamento Estratégico do Tribunal.
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Resolução CNJ nº 468/2022:</strong> O Art. 4º indica que as contratações serão alinhadas com o Plano Diretor de Tecnologia da Informação e Comunicação (PDTIC), com o Planejamento Estratégico Institucional e com a Estratégia Nacional do Poder Judiciário e Estratégia Nacional de TIC (ENTIC-JUD).
                        </div>`
    },
    "c1_7_1_indicacao_objetivos": {
        conceito: `<h4>Conceito</h4><p>Este campo especifica qual(is) objetivo(s) do PEI ou PDTIC serão impulsionados pela contratação.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Transcreva o número e o nome do objetivo estratégico ou da iniciativa do PDTIC com a qual a contratação está alinhada.</p><p><strong>Exemplo:</strong> <em>"Objetivo Estratégico 5 do PEI 2021-2026 - 'Aprimorar a Governança e a Gestão de Pessoas, Processos, Projetos e Contratações' e Iniciativa 3.2 do PDTIC - 'Modernizar a Infraestrutura de Comunicação e Colaboração'."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Lei nº 14.133/2021, Art. 18, § 1º, IV:</strong> Materializa a demonstração do alinhamento exigido pela lei.
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, I, "b", 7, afirma que a descrição do ETP deve conter a indicação quanto ao alinhamento com o Planejamento Estratégico do Tribunal.
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Resolução CNJ nº 468/2022:</strong> O Art. 4º indica que as contratações serão alinhadas com o Plano Diretor de Tecnologia da Informação e Comunicação (PDTIC), com o Planejamento Estratégico Institucional e com a Estratégia Nacional do Poder Judiciário e Estratégia Nacional de TIC (ENTIC-JUD).
                        </div>`
    },
    "c1_8_previsao_pca_sim_nao": {
        conceito: `<h4>Conceito</h4><p>O Plano de Contratações Anual (PCA) é o instrumento que consolida todas as demandas que o órgão pretende contratar no ano seguinte. Este campo verifica se a necessidade em questão foi devidamente planejada e incluída no PCA, demonstrando o alinhamento da demanda com o planejamento orçamentário e de aquisições do TSE.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Consulte o PCA do ano vigente. Se a contratação estiver listada, selecione "Sim". Caso contrário, selecione "Não".</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Lei nº 14.133/2021, Art. 12, VII:</strong> Estabelece que, a partir de documentos de formalização de demandas, os órgãos deverão elaborar anualmente o seu Plano de Contratações Anual.
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 4º aponta a necessidade de elaboração do PCA para a consolidação das demandas de obras, serviços de engenharia, tecnologia da informação, bens e serviços comuns, bem como os contratos vigentes, com possibilidade ou não de prorrogação ou renovação.
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Resolução TSE nº 23.702/2022:</strong> O Art. 6º fala sobre a necessidade de aprovação do PCA após seu alinhamento com o Plano Estratégico do Tribunal e com a Lei Orçamentária Anual.
                        </div>`
    },
    "c1_8_1_codigo_pca": {
        conceito: `<h4>Conceito</h4><p>É o código identificador único que a demanda recebe no PCA.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Caso a demanda esteja no PCA, insira aqui o código identificador dela apontado no PCA. Isso formaliza o alinhamento com o planejamento do órgão.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Lei nº 14.133/2021, Art. 12, VII:</strong> Estabelece que, a partir de documentos de formalização de demandas, os órgãos deverão elaborar anualmente o seu Plano de Contratações Anual.
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 4º aponta a necessidade de elaboração do PCA para a consolidação das demandas de obras, serviços de engenharia, tecnologia da informação, bens e serviços comuns, bem como os contratos vigentes, com possibilidade ou não de prorrogação ou renovação.
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Resolução TSE nº 23.702/2022:</strong> O Art. 6º fala sobre a necessidade de aprovação do PCA após seu alinhamento com o Plano Estratégico do Tribunal e com a Lei Orçamentária Anual.
                        </div>`
    },
    "c1_8_2_justificativa_inclusao_pca": {
        conceito: `<h4>Conceito</h4><p>Caso uma contratação não tenha sido prevista no PCA, ela só pode ser realizada após autorização da Diretoria-Geral da Secretaria do Tribunal, se houver uma justificativa fundamentada que demonstre a sua necessidade imprevista ou a impossibilidade de planejamento prévio.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Se a contratação não estava no PCA, justifique a necessidade de incluí-la agora. Aponte os motivos, que devem ser excepcionais, como uma necessidade imprevista e urgente, uma oportunidade de mercado única e vantajosa, ou uma nova determinação legal que surgiu após a elaboração do PCA.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Lei nº 14.133/2021:</strong> O Art. 12, VII, aponta que a inclusão de contratações no PCA deve ser racionalizada, de modo que o alinhamento ao planejamento estratégico seja reforçado.
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> Os Art. 6º e Art. 7º, §§ 1º e 2º, indicam que novas demandas podem ser incluídas no PCA, desde que previamente autorizadas pela Diretoria-Geral da Secretaria do Tribunal.
                        </div>`
    },

    // Capítulo 2
    "c2_sol_a_descricao_sucinta": {
        conceito: `<h4>Conceito</h4><p>É a identificação clara e objetiva de uma potencial solução de mercado que pode atender à necessidade do TSE. Cada solução analisada deve ter seu próprio título para facilitar a comparação.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Dê um nome que resuma a natureza da solução. Exemplos:</p>
                        <ul>
                            <li>Solução 1: Contratação de Plataforma de Videoconferência como Serviço (SaaS)</li>
                            <li>Solução 2: Aquisição de Licenças Perpétuas de Software de Videoconferência</li>
                            <li>Solução 3: Desenvolvimento de uma Solução Interna de Videoconferência</li>
                        </ul>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Lei nº 14.133/2021:</strong> O Art. 18, § 1º, V exige o "levantamento de mercado, que consistirá na análise das alternativas possíveis, e justificativa técnica e econômica da escolha do tipo de solução a contratar".
                        </div>`
    },
    "c2_sol_b_indicacao_servicos_materiais": {
        conceito: `<h4>Conceito</h4><p>Detalha os principais componentes que formam a solução em análise, sejam eles bens, serviços, licenças ou suporte técnico.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Descreva de forma resumida o que compõe esta solução. Exemplo para "Plataforma SaaS": <em>"Licenças de software para 500 usuários, suporte técnico em regime 8x5, serviço de instalação e configuração inicial, treinamento para a equipe interna."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Lei nº 14.133/2021:</strong> O Art. 18, § 1º, V exige o "levantamento de mercado, que consistirá na análise das alternativas possíveis, e justificativa técnica e econômica da escolha do tipo de solução a contratar".
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, II, "a", indica que os ETPs devem contemplar uma análise de viabilidade da contratação, com indicação das diferentes soluções de mercado que possam atender às necessidades, apontando, para cada solução, os serviços e materiais de consumo ou permanente que a compõem.
                        </div>`
    },
    "c2_sol_c_potenciais_fornecedores": {
        conceito: `<h4>Conceito</h4><p>Identifica os principais atores do mercado (empresas, fabricantes) que oferecem a solução em análise. Isso demonstra que a solução é realista e disponível no mercado, além de ser um insumo para a futura pesquisa de preços.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Indique nomes de empresas, fabricantes ou fornecedores conhecidos que oferecem esta solução no mercado. Ex: "Microsoft (Teams), Google (Meet), Zoom Video Communications, Cisco (Webex)".</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, II, "b", indica que os ETPs devem contemplar uma análise de viabilidade da contratação, com indicação das diferentes soluções de mercado que possam atender às necessidades, apontando, para cada solução, os seus fornecedores e fabricantes.
                        </div>`
    },
    "c2_sol_d_orgaos_similares": {
        conceito: `<h4>Conceito</h4><p>A pesquisa de soluções adotadas por outros órgãos públicos (benchmarking) é uma das formas mais eficientes de levantamento de mercado. Ela permite aprender com a experiência de outras instituições, identificar boas práticas e obter parâmetros de custos e especificações.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Liste órgãos públicos que já contrataram uma solução similar. É importante identificar o número do contrato e indicar um link para consulta. Outra opção é juntar o contrato como anexo do ETP.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, II, "c", indica que os ETPs devem contemplar as diferentes soluções de mercado que possam atender às necessidades da Administração, apontando os órgãos públicos ou entidades que as tenham adotado, com análise do contrato firmado, objetivando identificar a existência de metodologias, tecnologias ou inovações.
                        </div>`
    },
    "c2_sol_e_analise_contratos": {
        conceito: `<h4>Conceito</h4><p>Uma vez identificados os contratos de solução similar de outros órgãos, este campo se destina a uma análise crítica desses documentos. O objetivo é extrair informações valiosas que sirvam de alerta para a contratação do TSE ou que possam ser aproveitadas, possibilitando a identificação de metodologias, tecnologias ou inovações que possam atender à necessidade em foco. Além disso, é importante que seja feita uma análise crítica dos preços encontrados, adaptando tal análise à necessidade do TSE.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Analise os contratos encontrados. Que preços estão indicados nele? O que pode ser aproveitado? Quais os pontos de atenção? Ex: <em>"O contrato do STJ prevê um Acordo de Nível de Serviço (SLA) de 4 horas para incidentes críticos, o que parece adequado à nossa realidade. No entanto, o contrato do TRF-1 não previu a necessidade de treinamento, o que gerou dificuldades na implantação, um risco que devemos mitigar."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, II, "c", indica que os ETPs devem contemplar as diferentes soluções de mercado que possam atender às necessidades da Administração, apontando os órgãos públicos ou entidades que as tenham adotado, com análise do contrato firmado, objetivando identificar a existência de metodologias, tecnologias ou inovações.
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Princípio da Eficiência:</strong> Aprender com a experiência de outros órgãos públicos é uma manifestação do princípio da eficiência, evitando a repetição de erros e otimizando o uso de recursos.
                        </div>`
    },
    "c2_sol_f_servicos_materiais_complementares": {
        conceito: `<h4>Conceito</h4><p>Esta análise visa identificar "custos ocultos" ou dependências. Muitas soluções de mercado não incluem tudo o que é necessário para seu pleno funcionamento, exigindo contratações ou providências adicionais.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Identifique o que esta solução NÃO inclui e que pode ser necessário contratar separadamente. Ex: <em>"A solução não inclui o serviço de migração dos dados e gravações da plataforma antiga. Também não contempla a ampliação da largura de banda que será necessária para suportar o tráfego de vídeo."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, II, "d", indica que os ETPs devem contemplar as diferentes soluções de mercado que possam atender às necessidades da Administração, apontando os serviços e materiais complementares que não tenham sido considerados na solução avaliada.
                        </div>`
    },
    "c2_sol_g_infra_recursos_ti": {
        conceito: `<h4>Conceito</h4><p>Descreve os pré-requisitos técnicos de infraestrutura do TSE, bem como de políticas e padrões de governo, para que a solução em análise possa ser implantada e funcionar corretamente.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Descreva os pré-requisitos de infraestrutura de TI. Ex: <em>"Requer links de internet com no mínimo 100Mbps de banda dedicada. As estações de trabalho dos usuários devem possuir no mínimo 8GB de RAM e sistema operacional Windows 10 ou superior."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, II, "e", indica que os ETPs devem contemplar as diferentes soluções de mercado que possam atender às necessidades da Administração, apontando os requisitos de tecnologia da informação presentes na solução, identificando a existência ou não de softwares, políticas, modelos ou padrões de governo a serem observados.
                        </div>`
    },
    "c2_sol_h_custos_estimados": {
        conceito: `<h4>Conceito</h4><p>Nesta fase do planejamento, não se exige uma pesquisa de preços exaustiva, mas sim uma estimativa inicial que permita comparar economicamente as diferentes soluções e avaliar a viabilidade orçamentária da contratação.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Apresente uma estimativa de custo para esta solução, mesmo que preliminar, indicando a fonte dessa estimativa. Ex: <em>"Custo estimado de R$ 200,00 por licença/mês, totalizando R$ 1.200.000,00 para 500 licenças em 12 meses. A estimativa baseia-se em cotações informais obtidas em sites de fabricantes e no valor do contrato similar do STJ."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, II, "f", indica que os ETPs devem contemplar as diferentes soluções de mercado que possam atender às necessidades da Administração, apontando os custos de cada item da solução, observados os requisitos necessários à composição da demanda e indispensáveis à escolha da solução, com detalhamento do valor atribuído ao serviço ou ao material permanente ou de consumo, exceto nos casos devidamente justificados de impossibilidade de definição dos custos.
                        </div>`
    },
    "c2_sol_i_vantagens": {
        conceito: `<h4>Conceito</h4><p>É a análise dos pontos fortes da solução, considerando os aspectos técnicos, econômicos e de gestão que a tornam uma opção atrativa para o TSE.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Liste os pontos fortes desta solução em comparação com as outras. Ex: <em>"Interface amigável e de fácil aprendizado; forte integração com outras ferramentas de calendário e e-mail já utilizadas pelo TSE; excelente reputação de estabilidade no mercado; dispensa a necessidade de infraestrutura de servidores própria."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Lei nº 14.133/2021:</strong> O Art. 18, § 1º, V, indica que a análise de vantagens e desvantagens de cada solução é o núcleo da justificativa técnica e econômica para a escolha da solução a se contratar.
                        </div>`
    },
    "c2_sol_j_desvantagens": {
        conceito: `<h4>Conceito</h4><p>É a análise dos pontos fracos, riscos ou limitações da solução. Uma análise honesta das desvantagens é crucial para uma tomada de decisão consciente e para o mapeamento de riscos.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Liste os pontos fracos ou os riscos associados a esta solução. Ex: <em>"Custo de licenciamento mais elevado que as concorrentes; alta dependência de um único fornecedor (lock-in); suporte técnico padrão apenas em inglês; armazenamento de dados em nuvem fora do território nacional, o que exige análise jurídica aprofundada."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Lei nº 14.133/2021:</strong> O Art. 18, § 1º, V, indica que a análise de vantagens e desvantagens de cada solução é o núcleo da justificativa técnica e econômica para a escolha da solução a se contratar.
                        </div>`
    },

    // Capítulo 3
    "c3_1_solucao_escolhida": {
        conceito: `<h4>Conceito</h4><p>Após a análise comparativa das alternativas de mercado (realizada no Capítulo 2), este campo formaliza qual foi a solução considerada a mais vantajosa para atender à necessidade do TSE. Para o ETP Simplificado, onde o Capítulo 2 é suprimido, este campo serve para descrever diretamente a solução que se pretende contratar.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p><strong>No ETP Completo:</strong> Selecione na lista a solução que foi cadastrada e analisada no Capítulo 2.</p>
                        <p><strong>No ETP Simplificado:</strong> Descreva de forma clara e objetiva a solução pretendida. Ex: "Aquisição de 50 (cinquenta) licenças de software para projeto e modelagem de engenharia, com suporte técnico e atualização por 12 meses."</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021:</strong> O Art. 18, § 1º, VII, indica que o ETP deve conter a "descrição da solução como um todo, inclusive das exigências relacionadas à manutenção e à assistência técnica".
                        </div>`
    },
    "c3_2_categoria_solucao": {
        conceito: `<h4>Conceito</h4><p>Classifica a natureza da contratação. Essa categorização é importante para a correta instrução processual, definição de cláusulas contratuais e classificação contábil da despesa.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione a opção que melhor descreve a natureza do objeto:</p>
                        <ul>
                            <li><strong>Aquisição:</strong> Compra de bens e materiais permanentes ou de consumo.</li>
                            <li><strong>Prestação de Serviço:</strong> Contratação de serviços, contínuos ou pontuais, sem dedicação exclusiva de mão de obra.</li>
                            <li><strong>Terceirização:</strong> Contratação de serviços com dedicação exclusiva de mão de obra.</li>
                            <li><strong>Solução de TIC:</strong> Categoria abrangente para bens ou serviços de Tecnologia da Informação e Comunicação.</li>
                        </ul>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021:</strong> O Art. 6º, nos incisos X, XI, XII e XVI, apresenta as definições de compra, serviço, obra, etc., que orientam a correta classificação do objeto.
                        </div>`
    },
    "c3_3_motivos_justificativas": {
        conceito: `<h4>Conceito</h4><p>Este campo apresenta a argumentação final que levou à escolha da solução. É a síntese da análise comparativa, demonstrando, com base em critérios objetivos, por que a solução escolhida é a mais vantajosa para o TSE.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Utilize o quadro comparativo do Capítulo 2 (ou apenas faça uma análise direta, no caso do ETP Simplificado) como base para esta argumentação. Destaque os benefícios técnicos (maior eficiência, segurança, qualidade) e econômicos (menor custo total de propriedade, economia de escala, redução de custos operacionais) que justificam a escolha em detrimento das outras alternativas.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021:</strong> O Art. 18, § 1º, V, exige a "justificativa técnica e econômica da escolha do tipo de solução a contratar".
                        </div>`
    },
    "c3_4_caracteristicas_basicas": {
        conceito: `<h4>Conceito</h4><p>É a descrição das principais características do objeto a ser contratado. Este texto servirá como embrião para a especificação detalhada que constará no Termo de Referência.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Descreva as principais características do bem ou serviço, sem detalhamento excessivo, mas com precisão suficiente para definir o escopo.</p>
                        <p><strong>Exemplo:</strong> <em>"Solução de videoconferência em nuvem (SaaS), com capacidade para até 1.000 participantes por sala, gravação ilimitada na nuvem, transcrição automática em português, e integração nativa com os sistemas de calendário institucionais (Microsoft Outlook)."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021:</strong> O Art. 18, § 1º, VII, indica que o ETP deve conter a "descrição da solução como um todo".
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, III, "a", afirma que os ETPs devem contemplar a descrição completa da solução que melhor atenderá às necessidades da Administração, devendo indicar as características do serviço ou do material a ser contratado para a composição da solução e as respectivas estimativas de quantidades.
                        </div>`
    },
    "c3_5_quantidades_unidades": {
        conceito: `<h4>Conceito</h4><p>Define o volume da contratação, especificando as quantidades de itens a serem contratados e suas respectivas unidades de medida.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Especifique as quantidades e as unidades de medida de forma clara e inequívoca. Exemplos:</p>
                        <ul>
                            <li>500 licenças de uso</li>
                            <li>1 serviço (global)</li>
                            <li>120 horas de suporte técnico</li>
                            <li>10 notebooks</li>
                            <li>2.000 metros quadrados (para serviços de limpeza)</li>
                        </ul>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021:</strong> O Art. 18, § 1º, IV, exige as " estimativas das quantidades para a contratação, acompanhadas das memórias de cálculo e dos documentos que lhes dão suporte".
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, III, "a", afirma que os ETPs devem contemplar a descrição completa da solução que melhor atenderá às necessidades da Administração, devendo indicar as características do serviço ou do material a ser contratado para a composição da solução e as respectivas estimativas de quantidades.
                        </div>`
    },
    "c3_6_justificativa_quantidades": {
        conceito: `<h4>Conceito</h4><p>Este campo é crucial para evitar o superdimensionamento ou o subdimensionamento da contratação. Trata-se da apresentação da memória de cálculo, do critério técnico ou da lógica que fundamenta a quantidade de bens ou serviços a serem contratados. A justificativa deve ser objetiva e passível de verificação.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Apresente o raciocínio que justifica a quantidade definida. Evite justificativas genéricas. Faça referência a dados concretos, levantamentos, estudos de ocupação, número de usuários, dados históricos de consumo, etc. Podem ser anexados documentos que comprovem o alegado.</p>
                        <p><strong>Exemplo:</strong> <em>"A quantidade de 500 licenças foi baseada no levantamento realizado pela Secretaria de Gestão de Pessoas (Doc. SEI nº XXXXX), que identificou este como o número de servidores que necessitam do recurso para o desempenho de suas atividades em regime de teletrabalho ou híbrido, somado a uma margem de 10% para novas admissões e projetos temporários."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021:</strong> O Art. 18, § 1º, IV, indica que o ETP deve conter a "demonstração dos quantitativos a serem contratados, acompanhadas das memórias de cálculo e dos documentos que lhe dão suporte".
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021:</strong> O Art. 40, III, indica que o  planejamento de compras deverá considerar a expectativa de consumo anual e observar a determinação de unidades e quantidades a serem adquiridas em função de consumo e utilização prováveis, cuja estimativa será obtida, sempre que possível, mediante adequadas técnicas quantitativas, admitido o fornecimento contínuo.
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, IV, "a", afirma que os ETPs devem contemplar a descrição completa da solução que melhor atenderá às necessidades da Administração, devendo indicar o detalhamento dos estudos realizados que motivaram a escolha da solução, abordando o método de cálculo definido para quantificar a solução.
                        </div>`
    },
    "c3_7_natureza_continua": {
        conceito: `<h4>Conceito</h4><p>Serviços de natureza contínua são aqueles que a Administração Pública necessita de forma permanente e prolongada, cuja interrupção pode comprometer a continuidade de atividades essenciais. A correta classificação como serviço contínuo é o que permite, legalmente, a celebração de contratos com vigência superior a 12 meses.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" se o serviço for essencial e ininterrupto (ex: limpeza, vigilância, link de internet, manutenção de sistemas críticos). Caso afirmativo, preencha os campos subsequentes para justificar essa natureza e definir a vigência do contrato.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021:</strong> O Art. 6º, incisos XV a XVII, conceitua o que pode ser considerado como serviço contínuo.
                        </div>`
    },
    "c3_7_1_justificativa_natureza_continua": {
        conceito: `<h4>Conceito</h4><p>É a argumentação que demonstra que o serviço é essencial e deve ser prestado de forma ininterrupta ao longo do tempo para o funcionamento do TSE.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Justifique por que o serviço é essencial e por que sua interrupção comprometeria as atividades do Tribunal. Ex: <em>"O serviço de limpeza e conservação é essencial para a manutenção da salubridade e do ambiente de trabalho adequado aos servidores e ao público, sendo, portanto, uma necessidade permanente e ininterrupta do Tribunal."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021:</strong> O Art. 6º, incisos XV a XVII, conceitua o que pode ser considerado como serviço contínuo.
                        </div>`
    },
    "c3_8_vigencia_meses": {
        conceito: `<h4>Conceito</h4><p>Define o prazo inicial de duração do contrato para serviços de natureza contínua. A lei permite um prazo inicial de até 5 anos (60 meses), mas exige o atesto da vantagem econômica para contratações plurianuais (acima de 12 meses).</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Informe o prazo inicial do contrato em meses. O usual é 12 meses. Caso insira um valor superior a 12, será necessário justificar os benefícios técnicos e econômicos dessa decisão no campo seguinte.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021:</strong> Os Art. 105 e 106 tratam da duração dos contratos, da necessidade de atesto da vantajosidade econômica para contratos plurianuais, e permitem vigência inicial de até 5 anos para serviços contínuos.
                        </div>`
    },
    "c3_8_1_beneficios_vigencia_superior": {
        conceito: `<h4>Conceito</h4><p>A contratação por prazo superior a 12 meses precisa ser justificada. Este campo serve para demonstrar que a vigência estendida traz vantagens concretas para a Administração.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Justifique os benefícios técnicos e econômicos de se firmar um contrato com vigência inicial superior a 12 meses. Ex: <em>"Uma vigência de 24 meses permite obter melhores preços com o fornecedor devido à maior previsibilidade e economia de escala. Além disso, reduz os custos administrativos com a realização de um novo processo licitatório no ano seguinte, otimizando o trabalho da equipe de contratações."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021:</strong> Os Art. 105 e 106 tratam da duração dos contratos, da necessidade de atesto da vantajosidade econômica para contratos plurianuais, e permitem vigência inicial de até 5 anos para serviços contínuos.
                        </div>`
    },
    "c3_9_prazo_execucao_entrega": {
        conceito: `<h4>Conceito</h4><p>Define o tempo que a contratada terá para entregar o bem ou iniciar a execução do serviço após a publicação do contrato ou emissão da ordem de serviço.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Especifique o prazo de forma clara. Ex: <em>"O prazo para entrega dos equipamentos será de 30 (trinta) dias corridos, contados a partir do recebimento da Nota de Empenho."</em> ou <em>"O serviço deverá ser iniciado em até 5 (cinco) dias úteis após a publicação do contrato."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, V, afirma que os ETPs devem indicar aspectos relacionados à execução contratual, contendo prazos de início e término, bem como controles necessários ao acompanhamento da execução e à verificação do atendimento das necessidades da Administração.
                        </div>`
    },
    "c3_10_tem_garantia": {
        conceito: `<h4>Conceito</h4><p>A garantia técnica é a obrigação que o contratado assume de reparar ou substituir, às suas expensas, o objeto do contrato que apresente vícios ou defeitos. É um instrumento de segurança para a Administração.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Para a maioria das aquisições de bens, especialmente de TIC, a exigência de garantia é uma prática padrão e recomendada. Caso a garantia técnica seja recomendada para o objeto, selecione "Sim". Caso seja desnecessária, selecione "Não".</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Lei nº 14.133/2021:</strong> O planejamento da contratação deve abordar as garantias exigidas e ofertadas.
                        </div>`
    },
    "c3_10_1_prazo_garantia": {
        conceito: `<h4>Conceito</h4><p>Define o período de tempo pelo qual o objeto contratado estará coberto pela garantia técnica do fornecedor.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Defina o prazo de garantia desejado. Ex: <em>"Garantia de 36 meses para todos os componentes de hardware."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, III, "j", afirma que os ETPs devem conter a descrição completa da solução que melhor atenderá às necessidades da Administração, devendo indicar a previsão, caso necessário, de garantia técnica, com o respectivo período, para equipamentos e materiais da solução selecionada.
                        </div>`
    },
    "c3_10_2_garantia_mercado": {
        conceito: `<h4>Conceito</h4><p>Verifica se a exigência de garantia do TSE é compatível com o que os fornecedores usualmente oferecem para aquele tipo de produto ou serviço, evitando exigências que possam restringir a competição ou aumentar o preço.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Uma pesquisa prévia de mercado é necessária para responder a esta pergunta com segurança. Se a garantia exigida for superior à padrão, será necessário justificar.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Lei nº 14.133/2021:</strong> O Art. 9º, I, "a", veda a inclusão de cláusulas que restrinjam o caráter competitivo da licitação. Uma exigência de garantia muito acima do padrão de mercado pode ser considerada restritiva.
                        </div>`
    },
    "c3_10_2_1_justificativa_garantia": {
        conceito: `<h4>Conceito</h4><p>É a argumentação técnica e econômica que demonstra a necessidade e a vantajosidade de se exigir uma garantia superior àquela usualmente oferecida pelo mercado.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Se a garantia exigida for superior à padrão, justifique tecnicamente a necessidade, demonstrando a essencialidade do bem, a criticidade de sua operação e a economicidade da exigência a longo prazo (ex: evitar custos futuros com manutenção corretiva).</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Princípio da Motivação:</strong> Exigências que fogem ao padrão devem ser devidamente motivadas para demonstrar que não são arbitrárias ou restritivas à competição.
                        </div>`
    },
    "c3_11_tem_assistencia": {
        conceito: `<h4>Conceito</h4><p>A assistência técnica refere-se ao suporte fornecido pelo contratado para solucionar problemas, tirar dúvidas e garantir o bom funcionamento da solução durante a vigência do contrato.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Caso a assistência técnica seja necessária para que a solução atenda às necessidades do TSE, selecione "Sim". Caso contrário, selecione "Não".</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Lei nº 14.133/2021:</strong> O Art. 18, § 1º, VII, indica que o ETP deve conter a "descrição da solução como um todo, inclusive das exigências relacionadas à manutenção e à assistência técnica, quando for o caso".
                        </div>`
    },
    "c3_11_1_prazo_assistencia": {
        conceito: `<h4>Conceito</h4><p>Define o período em que a assistência técnica estará disponível para o TSE.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Defina o prazo da assistência técnica. Ex: <em>"Assistência técnica remota, em regime 8x5 (dias úteis, horário comercial), durante toda a vigência contratual."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Lei nº 14.133/2021:</strong> O Art. 18, § 1º, VII, indica que a definição do prazo é parte essencial das "exigências relacionadas à manutenção e à assistência técnica".
                        </div>`
    },
    "c3_11_2_assistencia_mercado": {
        conceito: `<h4>Conceito</h4><p>Verifica se as condições da assistência técnica exigida são compatíveis com o que o mercado usualmente oferece.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Uma pesquisa prévia de mercado é necessária para responder a esta pergunta com segurança. Se a assistência técnica exigida for superior à padrão, será necessário justificar.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Lei nº 14.133/2021:</strong> O Art. 9º, I, "a", veda a inclusão de cláusulas que restrinjam o caráter competitivo da licitação. Uma exigência de garantia muito acima do padrão de mercado pode ser considerada restritiva.
                        </div>`
    },
    "c3_11_2_1_justificativa_assistencia": {
        conceito: `<h4>Conceito</h4><p>É a argumentação que demonstra a necessidade de um período de assistência técnica superior ao que o mercado normalmente oferece, com base na criticidade da solução para as atividades do TSE.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Justifique a necessidade com base na criticidade do serviço ou na ausência de equipe interna para suporte. Ex: <em>"A exigência de assistência técnica por um período superior ao usual de mercado é necessária para garantir o funcionamento ininterrupto e para garantir a curva de aprendizagem da equipe do TSE quanto à nova solução."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Princípio da Motivação:</strong> Exigências que fogem ao padrão devem ser devidamente motivadas.
                        </div>`
    },
    "c3_12_tem_normas_legais": {
        conceito: `<h4>Conceito</h4><p>Refere-se à identificação de leis, decretos, resoluções ou portarias que regulamentam diretamente o objeto da contratação ou sua execução. Tanto o Estudo Técnico Preliminar quanto o Termo de Referência devem identificar essas normas.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" se existirem normas específicas. A LGPD, por exemplo, é uma norma legal aplicável a quase todas as contratações que envolvem dados.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, III, "h", afirma que a descrição completa da solução deve contemplar a indicação das normas legais, regulamentares e convencionais com as quais a solução deve estar em conformidade.
                        </div>`
    },
    "c3_12_1_quais_normas_legais": {
        conceito: `<h4>Conceito</h4><p>É a listagem das normas legais específicas que se aplicam à solução.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Liste as normas legais específicas que se aplicam. Exemplos:</p>
                        <ul>
                            <li>Lei nº 13.709/2018 (Lei Geral de Proteção de Dados Pessoais - LGPD)</li>
                            <li>Resolução CNJ nº 396/2021 (Institui a Estratégia Nacional de Segurança da Informação no Poder Judiciário)</li>
                        </ul>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, III, "h", afirma que a descrição completa da solução deve contemplar a indicação das normas legais, regulamentares e convencionais com as quais a solução deve estar em conformidade.
                        </div>`
    },
    "c3_13_tem_normas_tecnicas": {
        conceito: `<h4>Conceito</h4><p>Refere-se à identificação de normas técnicas (ABNT, ISO, etc.) que se aplicam diretamente à solução, visando qualidade, segurança e interoperabilidade.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" se houver normas técnicas aplicáveis, como normas de segurança da informação, de acessibilidade, de qualidade de software, etc.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, III, "h", afirma que a descrição completa da solução deve contemplar a indicação das normas legais, regulamentares e convencionais com as quais a solução deve estar em conformidade.
                        </div>`
    },
    "c3_13_1_quais_normas_tecnicas": {
        conceito: `<h4>Conceito</h4><p>É a listagem das normas técnicas específicas que se aplicam à contratação.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Liste as normas técnicas aplicáveis. Ex: <em>"Norma ABNT NBR ISO/IEC 27001 para gestão de segurança da informação."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, III, "h", afirma que a descrição completa da solução deve contemplar a indicação das normas legais, regulamentares e convencionais com as quais a solução deve estar em conformidade.
                        </div>`
    },
    "c3_14_tem_necessidade_experiencia": {
        conceito: `<h4>Conceito</h4><p>Verifica se, para a correta execução do serviço, é indispensável que a equipe da contratada possua qualificações específicas, como certificações, ou tempo mínimo de experiência.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" apenas se a qualificação ou experiência profissional da equipe for um fator crítico para o sucesso do contrato. Essa exigência deve ser relevante e não pode restringir indevidamente a competição.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, III, "k", afirma que a descrição da solução inclui a indicação da formação e da experiência profissional da equipe.
                        </div>`
    },
    "c3_14_1_cursos_experiencias_necessarios": {
        conceito: `<h4>Conceito</h4><p>É o detalhamento das qualificações e da experiência profissional que serão exigidas da equipe técnica que executará o serviço.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Detalhe a formação e a experiência exigidos (ex: curso superior, certificações, tempo de experiência em determinada atividade). As exigências devem ser pertinentes ao objeto e não podem ser excessivas a ponto de direcionar a contratação.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, III, "k", afirma que a descrição da solução inclui a indicação da formação e da experiência profissional da equipe.
                        </div>`
    },
    "c3_15_tem_transicao_contratual": {
        conceito: `<h4>Conceito</h4><p>A transição contratual é o processo planejado de passagem das responsabilidades, informações e do conhecimento de uma empresa contratada (a que está saindo) para uma nova contratada.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" se a transição do serviço da atual contratada para a futura for necessária.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, III, "d", afirma que a descrição da solução escolhida deve indicar a eventual necessidade de transição contratual.
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Boas Práticas de Gestão de Contratos:</strong> A transição contratual é uma ferramenta essencial para a gestão de riscos e a garantia da continuidade dos serviços.
                        </div>`
    },
    "c3_15_1_justificativa_transicao": {
        conceito: `<h4>Conceito</h4><p>É a argumentação que demonstra a necessidade da transição contratual.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Justifique a necessidade da transição. Ex: <em>"A transição é necessária para garantir que o serviço de manutenção de sistemas não sofra interrupção. As atividades incluirão: transferência de toda a documentação técnica atualizada, repasse das bases de dados e configurações, e acompanhamento da nova equipe por um período de 30 dias."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, III, "d", afirma que a descrição da solução escolhida deve indicar a eventual necessidade de transição contratual.
                        </div>`
    },
    "c3_16_tem_transferencia_conhecimento": {
        conceito: `<h4>Conceito</h4><p>A transferência de conhecimento é o processo pelo qual a contratada repassa o conhecimento sobre a tecnologia, os processos e as técnicas utilizadas para a equipe interna do TSE. O objetivo é reduzir a dependência do fornecedor e aumentar a autonomia do Tribunal.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" se for estratégico para o TSE absorver o conhecimento da solução contratada.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, III, "e", afirma que a descrição da solução escolhida deve indicar se haverá a transferência de conhecimentos, de tecnologia e de técnicas referentes à execução contratual.
                        </div>`
    },
    "c3_16_1_procedimentos_transferencia": {
        conceito: `<h4>Conceito</h4><p>É a descrição de como, na prática, a transferência de conhecimento ocorrerá.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Descreva os mecanismos que serão utilizados. Ex: <em>"A transferência de conhecimento ocorrerá por meio de: 1) Workshops mensais com a equipe técnica do TSE; 2) Elaboração de documentação técnica detalhada de toda a solução implantada; 3) Sessões de treinamento prático para a equipe interna."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, III, "e", afirma que a descrição da solução escolhida deve indicar se haverá a transferência de conhecimentos, de tecnologia e de técnicas referentes à execução contratual.
                        </div>`
    },
    "c3_17_tem_capacitacao_servidores": {
        conceito: `<h4>Conceito</h4><p>Verifica a necessidade de treinar os servidores do TSE para que possam utilizar a nova solução de forma correta e eficiente, garantindo o máximo aproveitamento do objeto e do atendimento da necessidade da Administração.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" se a solução escolhida exigir capacitação dos servidores do TSE.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, III, "e", afirma que a descrição da solução escolhida deve indicar se haverá a transferência de conhecimentos, de tecnologia e de técnicas referentes à execução contratual, o que pode incluir a capacitação.
                        </div>`
    },
    "c3_17_1_responsavel_capacitacao": {
        conceito: `<h4>Conceito</h4><p>Define quem será o responsável por ministrar o treinamento aos servidores.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Indique se o treinamento será de responsabilidade do próprio TSE ou se deverá ser fornecido pela empresa contratada como parte do objeto.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, III, "e", ao tratar da transferência de conhecimento, implicitamente abrange a definição de responsabilidades sobre essa transferência, incluindo a capacitação.
                        </div>`
    },
    "c3_18_tem_deslocamento_reembolso": {
        conceito: `<h4>Conceito</h4><p>Verifica se a execução do contrato pode exigir deslocamentos de pessoal da contratada (viagens) que gerarão custos de passagens e diárias a serem reembolsados pelo TSE. A previsão desses custos é fundamental para a correta estimativa do valor total da contratação.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" se houver previsão de viagens. Se não houver, o edital deve prever que todos os custos de deslocamento correm por conta da contratada.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 14, IX, exige que o Termo de Referência seja elaborado com fundamento nos Estudos Técnicos Preliminares e aborde a previsão de serviço eventual a ser prestado em local distinto, mediante estimativa das despesas de aquisição de passagens aéreas e de diárias. Assim, considerando que o Estudo Técnico será a base para elaboração do Termo de Referência, é necessário indicar eventual necessidade de deslocamento. 
                        </div>`
    },
    "c3_18_1_estimativa_passagens": {
        conceito: `<h4>Conceito</h4><p>É a estimativa da quantidade de passagens (aéreas e/ou terrestres) que serão necessárias durante a vigência do contrato.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Apresente uma estimativa justificada. Ex: <em>"Estima-se a necessidade de 4 trechos aéreos (2 viagens de ida e volta) para a vinda do especialista para a instalação inicial e para o treinamento presencial."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 14, IX, exige que o Termo de Referência seja elaborado com fundamento nos Estudos Técnicos Preliminares e aborde a previsão de serviço eventual a ser prestado em local distinto, mediante estimativa das despesas de aquisição de passagens aéreas e de diárias. Assim, considerando que o Estudo Técnico é o momento adequado de justificar exigências que serão inseridas no Termo de Referência, é necessário indicar a estimativa justificada da quantidade de passagens aéreas. 
                        </div>`
    },
    "c3_18_2_estimativa_diarias": {
        conceito: `<h4>Conceito</h4><p>É a estimativa da quantidade de diárias necessárias para cobrir despesas de hospedagem, alimentação e locomoção do pessoal da contratada.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Apresente uma estimativa justificada. Ex: <em>"Estima-se a necessidade de 10 diárias, sendo 5 para cada uma das duas viagens previstas para o especialista."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 14, IX, exige que o Termo de Referência seja elaborado com fundamento nos Estudos Técnicos Preliminares e aborde a previsão de serviço eventual a ser prestado em local distinto, mediante estimativa das despesas de aquisição de passagens aéreas e de diárias. Assim, considerando que o Estudo Técnico é o momento adequado de justificar exigências que serão inseridas no Termo de Referência, é necessário indicar a estimativa justificada da quantidade de diárias. 
                        </div>`
    },
    "c3_19_tem_ordem_servico_inicial": {
        conceito: `<h4>Conceito</h4><p>A Ordem de Serviço (OS) é o documento que autoriza formalmente o início da execução de um serviço ou da entrega de um bem. Prever a necessidade de uma OS dá flexibilidade à Administração para iniciar o contrato no momento mais oportuno.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" se o início da execução depender de uma autorização formal após a assinatura do contrato.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 14, III, "c", 4, exige que o Termo de Referência seja elaborado com base nos Estudos Técnicos Preliminares, abordando a descrição completa da solução, incluindo a rotina de execução do contrato e sua ordem de execução, quando cabível. Considerando que o Estudo Técnico será a base para elaboração do Termo de Referência, é necessário indicar se haverá necessidade de prever no Termo de Referência a emissão de ordem de serviço inicial. 
                        </div>`
    },
    "c3_19_1_prazo_emissao_os": {
        conceito: `<h4>Conceito</h4><p>Define o prazo máximo que o TSE terá para emitir a primeira Ordem de Serviço após o início da vigência do contrato.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Defina um prazo razoável. Ex: <em>"Até 10 dias úteis."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 14, III, "c", 9, exige que o Termo de Referência seja elaborado com base nos Estudos Técnicos Preliminares, abordando a descrição completa da solução, incluindo a rotina de execução do contrato e a indicação do prazo de início e término de execução, considerando que a OS é um marco para o início da execução contratual.
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Princípio da Segurança Jurídica:</strong> Estabelecer um prazo dá previsibilidade tanto para a Administração quanto para a contratada.
                        </div>`
    },
    "c3_20_tem_contratacao_adicional": {
        conceito: `<h4>Conceito</h4><p>Identifica dependências futuras, ajudando a prever e planejar outras aquisições que serão necessárias para o pleno funcionamento da solução que está sendo contratada agora.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" se a implementação desta solução exigirá, no futuro, a contratação de outros serviços ou materiais que não estão incluídos neste ETP.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Lei nº 14.133/2021:</strong> O Art. 18, §1º, XI, exige que o Estudo Técnico Preliminar informe as contratações correlatas ou interdependentes. 
                        </div>
						<br>
						<div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, III, "b", exige a indicação dos serviços e materiais complementares não contemplados na solução.
                        </div>`
    },
    "c3_20_1_descricao_servicos_materiais": {
        conceito: `<h4>Conceito</h4><p>É a listagem das futuras contratações que serão necessárias em decorrência da contratação atual.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Liste as futuras contratações necessárias. Ex: <em>"Será necessário contratar um serviço de armazenamento em nuvem para os vídeos gravados pela nova plataforma, pois o armazenamento incluso na solução é limitado."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Lei nº 14.133/2021:</strong> O Art. 18, 1º, XI, exige que o Estudo Técnico Preliminar informe as contratações correlatas ou interdependentes.
                        </div>`
    },
    "c3_21_tem_ajuste_contratacoes": {
        conceito: `<h4>Conceito</h4><p>Verifica se a nova solução impactará outros contratos que o TSE já possui, exigindo aditivos ou alterações.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" se a nova solução demandará, por exemplo, mais banda de internet, mais espaço de armazenamento em outro contrato, etc.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Princípio do planejamento:</strong> A identificação de possíveis ajustes em contratos vigentes demonstra uma visão estratégica e de longo prazo, evitando a realização de contratações desconectadas.
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Princípio da eficiência:</strong> Ao identificar a necessidade de ajustes em outros contratos, assegura-se que o conjunto de contratações do TSE seja integrado e que os recursos públicos sejam utilizados da forma mais eficiente possível.
                        </div>`
    },
    "c3_21_1_indicacao_contratos_ajuste": {
        conceito: `<h4>Conceito</h4><p>É a identificação dos contratos vigentes que precisarão ser ajustados e o motivo do ajuste.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Indique quais contratos vigentes precisarão ser ajustados e por quê. Ex: <em>"O Contrato nº XX/2022, de link de internet, precisará ter sua banda ampliada em 500Mbps para suportar o tráfego de vídeo da nova solução."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Princípio do planejamento:</strong> A identificação de possíveis ajustes em contratos vigentes demonstra uma visão estratégica e de longo prazo, evitando a realização de contratações desconectadas.
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Princípio da eficiência:</strong> Ao identificar a necessidade de ajustes em outros contratos, assegura-se que o conjunto de contratações do TSE seja integrado e que os recursos públicos sejam utilizados da forma mais eficiente possível.
                        </div>`
    },
    "c3_22_tem_adequacoes_infra": {
        conceito: `<h4>Conceito</h4><p>Verifica se a contratação exigirá reformas, adaptações elétricas, de refrigeração ou qualquer outra mudança na infraestrutura física do TSE.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" se houver necessidade de qualquer tipo de obra ou adaptação física.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Boas práticas de gestão:</strong> A análise sobre eventual necessidade de adequações na infraestrutura do TSE assegura que a solução escolhida seja viável, coordenada e planejada.
                        </div>`
    },
    "c3_22_1_descricao_adequacoes": {
        conceito: `<h4>Conceito</h4><p>É a descrição das adequações de infraestrutura física necessárias.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Descreva as adequações necessárias. Ex: <em>"Será preciso instalar um novo ponto de rede e um circuito elétrico dedicado na sala X do anexo Y para a instalação do novo equipamento."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Boas práticas de gestão:</strong> A análise sobre eventual necessidade de adequações na infraestrutura do TSE assegura que a solução escolhida seja viável, coordenada e planejada.
                        </div>`
    },
    "c3_23_impacto_acessibilidade": {
        conceito: `<h4>Conceito</h4><p>Acessibilidade é o direito que garante à pessoa com deficiência ou com mobilidade reduzida viver de forma independente e exercer seus direitos de cidadania. Este campo avalia se a solução a ser contratada promove a acessibilidade ou, ao contrário, cria barreiras.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Avalie se a solução terá impacto (positivo ou negativo) na acessibilidade para pessoas com deficiência ou mobilidade reduzida, conforme a Resolução CNJ nº 401/2021.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, IV, “g”, 3 exige que o Estudo Técnico Preliminar indique o detalhamento dos estudos realizados que motivaram a escolha da solução, abordando a avaliação dos impactos na acessibilidade e o que será feito para garanti-la. 
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Lei n° 14.133/2021:</strong> O Art. 45, VI dispõe que as licitações para obras e serviços de engenharia devem respeitar as normas relativas à acessibilidade para pessoas com deficiência ou com mobilidade reduzida.
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Resolução CNJ n° 401/2021:</strong> Dispõe sobre as diretrizes voltadas à acessibilidade e à inclusão de pessoas com deficiência nos órgãos do Poder Judiciário.
                        </div>`
    },
    "c3_23_1_acoes_acessibilidade": {
        conceito: `<h4>Conceito</h4><p>É a descrição das ações e requisitos que serão incluídos no Termo de Referência para garantir a acessibilidade da solução escolhida.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Descreva as ações para garantir a acessibilidade. Exemplos:</p>
                        <ul>
                            <li>"A solução de software deverá seguir as diretrizes do Modelo de Acessibilidade em Governo Eletrônico (eMAG)."</li>
                            <li>"Os vídeos produzidos deverão ter opção de legendas automáticas e audiodescrição."</li>
                            <li>"A instalação física do equipamento respeitará as normas de circulação da ABNT NBR 9050."</li>
                        </ul>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Instrução Normativa TSE n° 11/2021:</strong> O Art. 10, IV, “g”, 3 exige que o Estudo Técnico Preliminar indique o detalhamento dos estudos realizados que motivaram a escolha da solução, abordando o que será feito para garantir a acessibilidade.
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Resolução CNJ n° 401/2021:</strong> Dispõe sobre as diretrizes voltadas à acessibilidade e à inclusão de pessoas com deficiência nos órgãos do Poder Judiciário.
                        </div>`
    },
    "c3_24_envolve_software": {
        conceito: `<h4>Conceito</h4><p>Verifica se o objeto da contratação inclui a aquisição ou o licenciamento de software. Esta resposta afeta a forma como a contratação será classificada, gerenciada e contabilizada.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" se o objeto for um software ou incluir um componente de software relevante.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Manual de Contabilidade Aplicada ao Setor Público:</strong> A análise sobre a natureza do software que compõe a solução é necessária para classificação contábil e orçamentária do objeto.
                        </div>`
    },
    "c3_24_1_tipo_contratacao_software": {
        conceito: `<h4>Conceito</h4><p>Define o modelo de licenciamento do software.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Especifique se será uma <strong>'Aquisição'</strong> (compra de licença perpétua, que se torna um ativo do TSE) ou <strong>'Locação'</strong> (pagamento de uma assinatura periódica pelo direito de uso, como em modelos SaaS - Software as a Service).</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Manual de Contabilidade Aplicada ao Setor Público:</strong> A análise sobre a natureza do software que compõe a solução é necessária para classificação contábil e orçamentária do objeto.
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Norma Brasileira de Contabilidade TSP 08:</strong> Norma de Contabilidade aplicada ao Setor Público que aborda ativo intangível.
                        </div>`
    },
    "c3_24_1_1_vida_util_software": {
        conceito: `<h4>Conceito</h4><p>A vida útil de um ativo intangível é o período durante o qual se espera que ele gere benefícios econômicos ou de serviço. Essa estimativa é importante para fins de amortização contábil.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>No caso de aquisição de licença perpétua, estime o período em que o software se manterá funcional e relevante para o TSE. Se for indeterminado, indique. Para locação (assinatura), este campo não se aplica.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Norma Brasileira de Contabilidade TSP 08:</strong> Norma de Contabilidade aplicada ao Setor Público que aborda ativo intangível.
                        </div>`
    },
    "c3_24_2_componente_hardware": {
        conceito: `<h4>Conceito</h4><p>Verifica se o software é parte integrante de um equipamento (embarcado) que também está sendo adquirido. Um exemplo é o sistema operacional de um servidor ou o firmware de um equipamento de rede.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" se o software não puder ser dissociado do hardware. Nesses casos, o tratamento contábil e de garantia pode ser unificado como um único bem.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                            <strong>Manual de Contabilidade Aplicada ao Setor Público:</strong> A análise sobre a natureza do software que compõe a solução é necessária para classificação contábil e orçamentária do objeto.
                        </div>
                        <br>
                        <div class="fundamentacao-box">
                            <strong>Norma Brasileira de Contabilidade TSP 08:</strong> Norma de Contabilidade aplicada ao Setor Público que aborda ativo intangível.
                        </div>`
    },

    // Capítulo 4
    "c4_1_metodologia_estimativa": {
        conceito: `<h4>Conceito</h4><p>É a descrição dos métodos e das fontes de pesquisa que a equipe de planejamento utilizou para estimar o valor da contratação. Uma estimativa bem fundamentada é essencial para o julgamento das propostas, evitando preços inexequíveis ou excessivamente elevados, e para a correta alocação orçamentária.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Descreva de forma detalhada as fontes consultadas. A legislação prevê uma ordem de preferência, mas o ideal é utilizar uma "cesta de preços" com múltiplas fontes, sempre que possível, para conferir maior robustez à estimativa.</p>
                         <p><strong>Exemplo:</strong> <em>"A estimativa de valor para a presente contratação foi realizada com base em uma ampla pesquisa de preços, em conformidade com a IN SEGES/ME nº 65/2021, utilizando as seguintes fontes: 1) Pesquisa no Painel de Preços do Governo Federal; 2) Análise de contratos similares celebrados por outros órgãos do Poder Judiciário, como o STJ (Contrato nº XX/2022) e o TRF1 (Contrato nº YY/2023); e 3) Solicitação de propostas formais a três potenciais fornecedores do mercado."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 23:</strong> Descreve os parâmetros que devem ser utilizados, preferencialmente, para a apuração do valor estimado, incluindo o Painel de Preços, contratações similares de outros órgãos, e pesquisa com fornecedores. <br>
                            <strong>IN SEGES/ME nº 65/2021:</strong> Regulamenta a pesquisa de preços no âmbito da Administração Pública Federal direta, autárquica e fundacional.
                        </div>`
    },
    "c4_2_detalhamento_cesta_precos": {
        conceito: `<h4>Conceito</h4><p>Este campo materializa a metodologia descrita anteriormente. É a apresentação transparente dos dados coletados na pesquisa de preços, incluindo os valores, as fontes e a memória de cálculo utilizada para consolidar o valor de referência.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Apresente de forma detalhada os preços coletados, preferencialmente em formato de tabela ou lista organizada. Inclua a fonte, a data da coleta, a descrição do item e o valor. Ao final, demonstre o cálculo utilizado para chegar ao preço de referência (ex: média, mediana, menor valor).</p>
                        <p><strong>Exemplo:</strong></p>
                        <ul>
                            <li>Fonte 1 (Painel de Preços, 10/07/2025): Licença de Software X - R$ 110,00/mês.</li>
                            <li>Fonte 2 (Contrato STJ nº 15/2024, 15/07/2025): Licença de Software X - R$ 125,00/mês.</li>
                            <li>Fonte 3 (Proposta Fornecedor A, 12/07/2025): Licença de Software X - R$ 115,00/mês.</li>
                            <li><strong>Metodologia de Cálculo:</strong> A estimativa de preço de referência foi a média dos valores coletados (R$ 116,67), desconsiderando-se valores inexequíveis ou excessivamente elevados.</li>
                        </ul>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 18, § 1º, VI:</strong> O ETP deve conter a "estimativa do valor da contratação, acompanhada dos preços unitários referenciais, das memórias de cálculo e dos documentos que lhe dão suporte".
                        </div>`
    },
    "c4_3_valor_total_estimado": {
        conceito: `<h4>Conceito</h4><p>É o valor final, consolidado, que servirá como referência para a dotação orçamentária e para o julgamento da licitação. Ele representa o custo total estimado que o TSE terá com a contratação durante sua vigência.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Informe o valor numérico final estimado para a contratação, em reais (R$). Este valor deve ser o resultado direto da metodologia e do detalhamento apresentados nos itens anteriores.</p>
                        <p><strong>Exemplo:</strong> <em>150.000,00</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 18, § 1º, VI:</strong> Exige a apresentação da "estimativa do valor da contratação".
						   <br>
						   <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, VI, exige a indicação do valor estimado da contratação.
                        </div>`
    },

    // Capítulo 5
    "c5_nao_se_aplica": {
        conceito: `<h4>Conceito</h4><p>Esta opção deve ser utilizada quando a necessidade é inédita no TSE, ou seja, nunca houve uma contratação anterior para o mesmo objeto ou para resolver o mesmo problema. Ao marcar esta opção, o restante do capítulo é desabilitado.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Marque a caixa de seleção "Não se aplica / Primeira Contratação" se esta for a primeira vez que o Tribunal busca uma solução para a necessidade descrita. Caso já tenha havido contratos anteriores, mesmo que com escopo ligeiramente diferente, não marque esta opção e prossiga com o preenchimento dos campos a seguir.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Princípio da Motivação:</strong> A declaração de que se trata de uma primeira contratação serve como justificativa para a ausência da análise histórica exigida pela jurisprudência do TCU.
                        </div>`
    },
    "c5_contratacao_contrato_ne": {
        conceito: `<h4>Conceito</h4><p>É a identificação formal do instrumento jurídico (Contrato, Ata de Registro de Preços, Nota de Empenho) que regeu a contratação anterior para a mesma necessidade.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Informe o número do contrato ou da nota de empenho da contratação anterior que atendia a esta mesma necessidade. Se houver mais de um contrato relevante, adicione um novo item de "Contratação Anterior" para cada um.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, I, "b", 4, exige a indicação dos processos anteriores no TSE para atendimento da necessidade.
                        </div>`
    },
    "c5_contratacao_processo_sei": {
        conceito: `<h4>Conceito</h4><p>Refere-se ao processo administrativo no SEI onde a contratação anterior foi planejada e executada, permitindo a rastreabilidade e a consulta aos documentos originais.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Insira o número completo do processo SEI da contratação anterior.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Princípio da Transparência e da Rastreabilidade.</strong>
                        </div>`
    },
    "c5_contratacao_fase_planejamento": {
        conceito: `<h4>Conceito</h4><p>Análise crítica sobre o que funcionou bem e o que poderia ser melhorado na fase de planejamento da contratação anterior. Inclui a análise de recomendações feitas pelas áreas técnica, jurídica ou de controle.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Descreva as lições aprendidas. Houve recomendações importantes da área técnica que não foram acatadas e geraram problemas? A assessoria jurídica apontou riscos que se concretizaram? A especificação do objeto estava clara o suficiente?</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Princípio da Eficiência e da Melhoria Contínua:</strong> A análise crítica do planejamento anterior visa aprimorar o processo atual.
                        </div>`
    },
    "c5_contratacao_fase_externa": {
        conceito: `<h4>Conceito</h4><p>Análise crítica sobre os eventos ocorridos durante a fase competitiva da licitação anterior (publicação do edital, recebimento de propostas, julgamento).</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Descreva o que aconteceu na fase de licitação. Houve muitos questionamentos, impugnações ou recursos? Isso pode indicar que o edital ou o Termo de Referência precisam ser mais claros desta vez. A pesquisa de preços se mostrou adequada? Houve poucas licitantes, indicando um mercado restrito ou especificações inadequadas?</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 5º:</strong> A aplicação dos princípios da competitividade e da busca pela proposta mais vantajosa exige que se aprenda com os processos anteriores para aprimorar a fase externa.
                        </div>`
    },
    "c5_contratacao_dificuldades_execucao": {
        conceito: `<h4>Conceito</h4><p>Relato dos problemas, desafios e sucessos ocorridos durante a vigência do contrato anterior. Esta é uma das fontes de informação mais ricas para a mitigação de riscos no novo contrato.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Relate os problemas ocorridos durante a execução do contrato anterior. A empresa entregou no prazo? A qualidade do serviço ou bem foi a esperada? Houve problemas de comunicação com o preposto? O fiscal do contrato registrou ocorrências relevantes? As multas previstas foram eficazes? Essas informações são valiosas para aprimorar as cláusulas de fiscalização, sanções e níveis de serviço do novo contrato.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 117:</strong> A execução do contrato será acompanhada e fiscalizada. O registro das dificuldades anteriores subsidia uma fiscalização mais eficaz no futuro.
                        </div>`
    },
    "c5_X_diferencas_contratacao_atual": {
        conceito: `<h4>Conceito</h4><p>Este campo serve para justificar as mudanças entre o que foi contratado no passado e o que se pretende contratar agora. Ele demonstra que a nova especificação não é uma mera repetição, mas sim uma evolução baseada nas lições aprendidas e em novas necessidades.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Indique e justifique as diferenças na especificação do objeto, nas quantidades, no modelo de execução ou em qualquer outro aspecto relevante em relação às contratações anteriores. Ex: <em>"A presente contratação prevê um aumento de 20% no quantitativo de licenças para atender à nova política de teletrabalho. Além disso, está sendo incluída uma cláusula de Acordo de Nível de Serviço mais rigorosa, em virtude dos constantes atrasos no suporte técnico verificados no contrato anterior."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Princípio da Motivação:</strong> As alterações em relação a um modelo anterior devem ser devidamente motivadas para demonstrar a busca pela solução mais vantajosa.
                        </div>`
    },
    "c5_Y_necessidade_transicao_inicio": {
        conceito: `<h4>Conceito</h4><p>Considerando que existe um contrato anterior em execução, este campo avalia se será necessária uma fase de transição entre a antiga e a nova contratada para garantir a continuidade e a transferência de informações, evitando interrupções no serviço.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Avalie se a troca de fornecedor pode causar algum impacto negativo se não for bem gerenciada. Se sim, selecione a opção que prevê a necessidade de transição. Isso deve ser previsto como uma obrigação para a nova contratada (e, se possível, para a antiga) no edital e no contrato.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, III, "d", exige a indicação da eventual necessidade de transição contratual.
                        </div>`
    },

    // Capítulo 6
    "c6_risco_identificacao": {
        conceito: `<h4>Conceito</h4><p>Um risco é um evento futuro e incerto que, caso ocorra, pode impactar negativamente os objetivos da contratação. A identificação consiste em descrever esse evento de forma clara e objetiva, focando na causa e no efeito potencial.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Descreva o risco de forma sucinta. Um risco bem descrito geralmente contém a causa e a consequência. Pense em tudo que pode dar errado nas fases de planejamento, seleção do fornecedor e, principalmente, na execução do contrato.</p>
                        <p><strong>Exemplos:</strong></p>
                        <ul>
                            <li>Atraso na entrega dos equipamentos pela contratada, podendo causar a paralisação de serviços essenciais.</li>
                            <li>Especificação técnica inadequada no Termo de Referência, resultando na aquisição de um produto que não atende à necessidade.</li>
                            <li>Variação cambial significativa (para produtos importados), tornando o contrato economicamente inviável.</li>
                            <li>Falha da contratada em prover suporte técnico no prazo acordado, gerando indisponibilidade de sistemas críticos.</li>
                        </ul>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 18, § 1º, X:</strong> O ETP deve conter a "análise dos riscos que possam comprometer o sucesso da contratação e a definição das respectivas medidas de tratamento".
						   <br>
						   <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, VII, exige a análise dos riscos.
                        </div>`
    },
    "c6_risco_danos_possiveis": {
        conceito: `<h4>Conceito</h4><p>É o detalhamento das consequências negativas e dos prejuízos concretos para o TSE caso o risco identificado se materialize. Quantificar os danos ajuda a priorizar os riscos mais importantes.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Detalhe as consequências negativas. O que de ruim acontece se o risco se concretizar? Pense em termos de danos financeiros (prejuízos, multas), operacionais (paralisação de atividades, perda de produtividade), de imagem (desgaste institucional) e legais (questionamentos dos órgãos de controle).</p>
                        <p><strong>Exemplo (para o risco de atraso na entrega):</strong> <em>"Paralisação das atividades da unidade X, que depende dos novos equipamentos para operar. Prejuízo à imagem do Tribunal perante o público. Necessidade de realizar uma compra emergencial com custos mais elevados. Atraso no cronograma de projetos estratégicos."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 18, § 1º, X:</strong> A análise dos riscos envolve a compreensão de suas possíveis consequências.
                        </div>`
    },
    "c6_risco_probabilidade": {
        conceito: `<h4>Conceito</h4><p>É uma avaliação qualitativa da chance de o evento de risco ocorrer. A probabilidade é influenciada por fatores como a complexidade do objeto, as condições de mercado, a maturidade do fornecedor e a experiência do TSE com contratações similares.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Classifique a chance de o risco ocorrer como 'Baixa', 'Média' ou 'Alta', com base em sua análise do cenário. Uma 'Alta' probabilidade indica que o evento é quase certo de acontecer se nada for feito, enquanto uma 'Baixa' probabilidade sugere que o evento é improvável, mas ainda possível.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>ABNT NBR ISO 31000:2018 (Gestão de Riscos):</strong> A análise de riscos envolve a determinação do nível do risco, que é uma combinação da probabilidade e do impacto.
                        </div>`
    },
    "c6_risco_impacto": {
        conceito: `<h4>Conceito</h4><p>É uma avaliação qualitativa da magnitude do prejuízo caso o risco se concretize. O impacto mede o "tamanho do estrago" que o evento de risco pode causar nos objetivos da contratação e nas atividades do Tribunal.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Classifique o tamanho do prejuízo como 'Baixo', 'Médio' ou 'Alto'. Leve em conta os danos financeiros, operacionais e de imagem detalhados no campo "Danos possíveis". Um impacto 'Alto' geralmente ameaça o sucesso da contratação ou a continuidade de serviços essenciais.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>ABNT NBR ISO 31000:2018 (Gestão de Riscos):</strong> A análise de riscos envolve a determinação do nível do risco, que é uma combinação da probabilidade e do impacto.
                        </div>`
    },
    "c6_risco_acoes_preventivas": {
        conceito: `<h4>Conceito</h4><p>Também conhecidas como medidas de mitigação, são as ações que serão tomadas ANTES que o risco ocorra para reduzir sua probabilidade de acontecer ou para diminuir seu impacto caso ele aconteça. É a parte mais importante da gestão de riscos.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Descreva as medidas que serão tomadas para evitar o risco. Essas medidas geralmente se traduzem em cláusulas no edital e no contrato, ou em providências a serem tomadas pela equipe de planejamento ou fiscalização.</p>
                        <p><strong>Exemplo (para o risco de atraso na entrega):</strong> <em>"1) Exigir no edital um cronograma detalhado de entregas, com marcos intermediários. 2) Estabelecer no contrato multas progressivas e significativas para cada dia de atraso. 3) Realizar reuniões de acompanhamento quinzenais com a contratada para monitorar o avanço da produção/entrega."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 18, § 1º, X:</strong> Exige a "definição das respectivas medidas de tratamento" para os riscos analisados.
                        </div>`
    },
    "c6_risco_acoes_contingencia": {
        conceito: `<h4>Conceito</h4><p>São as ações do "plano B". Se as medidas preventivas falharem e o risco se materializar, o que será feito para remediar a situação e mitigar os danos? As ações de contingência são reativas, acionadas após a ocorrência do evento.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Descreva o que será feito se o risco se concretizar. O foco é na resposta ao problema.</p>
                        <p><strong>Exemplo (para o risco de atraso na entrega):</strong> <em>"1) Notificar formalmente a empresa para aplicação imediata da multa contratual. 2) Se o atraso superar 15 dias, iniciar o processo de rescisão contratual por inexecução. 3) Acionar o segundo colocado do certame, se houver, para verificar o interesse em assumir o contrato nas mesmas condições."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 18, § 1º, X:</strong> A definição das "medidas de tratamento" inclui tanto as ações preventivas quanto as de contingência.
                        </div>`
    },

    // Capítulo 7
    "c7_1_forma_parcelamento": {
        conceito: `<h4>Conceito</h4><p>Parcelamento é a regra geral na licitação. Consiste em dividir o objeto (ex: computadores e impressoras) em itens ou lotes (grupos) separados, permitindo que diferentes empresas, com diferentes especialidades, possam competir. O não parcelamento (adjudicação por preço global de um grupo único) é a exceção e precisa ser muito bem justificado.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione a estratégia de parcelamento que será adotada:</p>
                        <ul>
                            <li><strong>Grupo Único:</strong> Todos os itens serão licitados em um único lote, e a empresa vencedora será aquela que apresentar o menor preço global. Esta opção exige uma justificativa robusta.</li>
                            <li><strong>Grupos Separados:</strong> Os itens serão divididos em dois ou mais lotes (grupos), e haverá uma competição separada para cada lote.</li>
                            <li><strong>Itens Separados:</strong> Cada item será licitado individualmente, permitindo a máxima competitividade.</li>
                        </ul>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 40, V:</strong> Define o parcelamento como regra.<br>
                           <strong>Súmula TCU nº 247:</strong> "É obrigatória a admissão da adjudicação por item e não por preço global, nos editais das licitações para a contratação de obras, serviços, compras e alienações, cujo objeto seja divisível, desde que não haja prejuízo para o conjunto ou complexo ou perda de economia de escala".<br>
						   <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, VIII, exige a justificativa para o parcelamento ou não da solução.
                        </div>`
    },
    "c7_1_1_justificativa_grupo_unico": {
        conceito: `<h4>Conceito</h4><p>É a argumentação técnica e econômica que demonstra a inviabilidade de dividir o objeto em itens ou lotes menores, justificando a necessidade de contratar tudo de um único fornecedor.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Se a decisão for pelo não parcelamento (grupo único), a justificativa deve ser robusta, demonstrando a inviabilidade técnica ou econômica da divisão. </p>
                        <p><strong>Exemplo de justificativa para não parcelar:</strong> <em>"Apesar de a regra ser o parcelamento do objeto (Art. 40, V, 'b', da Lei 14.133/2021), opta-se pela adjudicação por preço global, pois a solução de backup exige total integração e compatibilidade entre o hardware de armazenamento, o software de gerenciamento e os serviços de instalação. O parcelamento desses itens apresentaria risco técnico de incompatibilidade e dificultaria a responsabilização em caso de falhas, tornando a gestão contratual inviável e antieconômica."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 40, § 2º:</strong> O parcelamento não será adotado quando: I - a economia de escala, a redução de custos de gestão de contratos ou a maior vantagem na contratação recomendarem a compra do item do mesmo fornecedor; II - o objeto a ser contratado configurar sistema único e integrado e houver a possibilidade de risco ao conjunto do objeto pretendido.
                        </div>`
    },
    "c7_1_2_descricao_grupos_separados": {
        conceito: `<h4>Conceito</h4><p>É o detalhamento de como os itens da contratação serão agrupados em lotes distintos para a licitação.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Descreva os diferentes grupos (lotes) e os itens que compõem cada um deles. A lógica do agrupamento deve ser clara e coerente.</p>
                        <p><strong>Exemplo:</strong></p>
                        <ul>
                            <li><strong>Grupo 1 - Hardware:</strong> Contempla a aquisição de 200 notebooks e 50 impressoras multifuncionais.</li>
                            <li><strong>Grupo 2 - Software:</strong> Contempla a aquisição de 250 licenças de suíte de escritório.</li>
                            <li><strong>Grupo 3 - Serviços:</strong> Contempla o serviço de instalação e configuração de todos os equipamentos e softwares adquiridos.</li>
                        </ul>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Princípio do Planejamento e da Transparência.</strong>
                        </div>`
    },
    "c7_1_3_justificativa_grupos_separados": {
        conceito: `<h4>Conceito</h4><p>É a argumentação que demonstra as vantagens de se licitar por grupos em vez de um lote único ou de itens totalmente separados.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Justifique por que a divisão em grupos é técnica e economicamente vantajosa. Geralmente, o argumento é que essa abordagem permite a participação de empresas com diferentes especialidades (ex: uma empresa especializada em hardware e outra em serviços), ampliando a competitividade, ao mesmo tempo em que se obtém alguma economia de escala e se facilita a gestão contratual em comparação com a licitação por item.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 40, V:</strong> O parcelamento visa a ampliar a participação de licitantes, inclusive de microempresas e empresas de pequeno porte.
                        </div>`
    },

    // Capítulo 8
    "c8_1_modalidade_contratacao": {
        conceito: `<h4>Conceito</h4><p>Define qual será o rito legal para a seleção do fornecedor. A regra geral é a realização de uma "Licitação", que promove a competição. Em casos específicos, a lei permite a "Contratação Direta", que pode ocorrer por "Dispensa" (a competição é possível, mas a lei "dispensa" o procedimento licitatório, como em casos de baixo valor ou emergência) ou por "Inexigibilidade" (a competição é inviável, como no caso de um fornecedor exclusivo).</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione a forma de contratação. Se for Dispensa ou Inexigibilidade, é mandatório selecionar a hipótese legal correta e, no campo seguinte, apresentar uma justificativa detalhada que comprove o enquadramento na hipótese escolhida.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 74:</strong> Elenca o rol de hipóteses de inexigibilidade de licitação.<br>
                           <strong>Lei nº 14.133/2021, Art. 75:</strong> Elenca o rol taxativo de hipóteses de dispensa de licitação.<br>
						   <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, IX, "a", exige a indicação da modalidade de contratação.
                        </div>`
    },
    "c8_1_1_hipotese_dispensa": {
        conceito: `<h4>Conceito</h4><p>É o enquadramento legal específico que fundamenta a contratação direta. A escolha da hipótese correta é crucial para a validade do processo.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Se a modalidade for "Dispensa" ou "Inexigibilidade", selecione na lista a hipótese legal correspondente do art. 75 ou do art. 74 da Lei 14.133/2021, respectivamente. A escolha deve ser precisa para a correta instrução do processo.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 72:</strong> Descreve o processo de contratação direta, que deve ser instruído com a caracterização da hipótese legal.
                        </div>`
    },
    "c8_1_1_1_especifique_hipotese": {
        conceito: `<h4>Conceito</h4><p>Campo para detalhar a hipótese legal de dispensa quando ela não está entre as mais comuns listadas no formulário.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Se a hipótese de dispensa for 'Outra', especifique aqui o inciso do art. 75 da Lei 14.133/2021 e a justificativa legal correspondente.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 75.</strong>
                        </div>`
    },
    "c8_1_2_justificativa_inexigibilidade": {
        conceito: `<h4>Conceito</h4><p>É a argumentação central para os casos de inexigibilidade. Consiste na demonstração, por meio de fatos e documentos, de que é impossível promover uma competição para a contratação do objeto.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Para inexigibilidade, fundamente os motivos que tornam a competição inviável. O caso mais comum é a apresentação de um atestado de exclusividade que comprove que apenas um fornecedor pode atender à necessidade. A justificativa deve ser robusta e acompanhada de documentos comprobatórios.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 74:</strong> A inviabilidade de competição é o pressuposto para a inexigibilidade.
                        </div>`
    },
    "c8_2_procedimentos_auxiliares": {
        conceito: `<h4>Conceito</h4><p>São ferramentas ou procedimentos que a Administração pode utilizar para otimizar e dar mais eficiência às suas contratações. O mais comum é o Sistema de Registro de Preços (SRP), indicado para compras frequentes e recorrentes.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione se será utilizado algum procedimento auxiliar. A escolha de 'Sistema de Registro de Preços' habilitará o preenchimento do Capítulo 9.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 78:</strong> Lista os procedimentos auxiliares das licitações e contratações.
                        </div>`
    },
    "c8_3_criterio_julgamento": {
        conceito: `<h4>Conceito</h4><p>É a regra que será utilizada pela comissão de licitação para determinar qual proposta é a mais vantajosa para a Administração. A escolha do critério de julgamento depende da natureza do objeto.</p>
                         <p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><ul>
                            <li><strong>Menor Preço ou Maior Desconto:</strong> Usado para objetos comuns, cujas especificações podem ser definidas de forma objetiva e clara no edital.</li>
                            <li><strong>Técnica e Preço:</strong> Usado para objetos complexos ou de natureza intelectual, onde a qualidade técnica da solução é tão ou mais importante que o preço. Exige a definição de pontuações técnicas objetivas.</li>
                             <li><strong>Maior Lance:</strong> Usado em leilões.</li>
                             <li><strong>Maior Retorno Econômico:</strong> Usado para contratos de eficiência, onde se remunera o contratado com base na economia que ele gerar.</li>
                        </ul>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 33:</strong> Elenca os critérios de julgamento que podem ser utilizados nas licitações.
                        </div>`
    },
    "c8_4_tem_qualificacao_tecnica": {
        conceito: `<h4>Conceito</h4><p>Refere-se à exigência de que as empresas licitantes comprovem possuir a experiência ou a capacidade técnica mínima necessária para executar o objeto do contrato. O objetivo é garantir a segurança e a qualidade da contratação, mas as exigências devem ser pertinentes e não podem restringir indevidamente a competição.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" caso pretenda exigir da empresa licitante a comprovação de sua expertise, por meio de atestados ou outros documentos.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 67:</strong> Detalha os documentos que podem ser exigidos para fins de qualificação técnica.<br>
						   <strong>Instrução Normativa TSE nº 11/2021:</strong> O Art. 10, IX, "b", exige a indicação dos requisitos de habilitação.
                        </div>`
    },
    "c8_4_1_detalhamento_qualificacao": {
        conceito: `<h4>Conceito</h4><p>É a especificação de quais documentos e requisitos de qualificação técnica serão solicitados no edital.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Detalhe os critérios que serão exigidos. Ex: <em>"Apresentação de atestados de capacidade técnica, emitidos por pessoa jurídica de direito público ou privado, que comprovem a execução de serviço similar ao objeto da licitação, em quantidade correspondente a, no mínimo, 50% do quantitativo a ser contratado."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 67.</strong>
                        </div>`
    },
    "c8_4_2_justificativa_qualificacao": {
        conceito: `<h4>Conceito</h4><p>É a argumentação que demonstra que as exigências de qualificação são indispensáveis para garantir a boa execução do objeto e que não são excessivas a ponto de restringir a competição.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Justifique por que as exigências detalhadas são necessárias. Ex: <em>"A exigência de atestados é necessária para assegurar que a contratada possua a expertise mínima para lidar com a complexidade e a criticidade do ambiente tecnológico do TSE, mitigando os riscos de falhas na prestação do serviço."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 37, § 1º:</strong> Veda a exigência de atestados com quantidades mínimas superiores a 50% do quantitativo a ser contratado, salvo exceção justificada.
                        </div>`
    },
    "c8_5_tem_amostras": {
        conceito: `<h4>Conceito</h4><p>A amostra ou prova de conceito é um mecanismo que permite à Administração avaliar na prática a qualidade e a adequação do produto/serviço ofertado pelo licitante antes da contratação definitiva. É útil para objetos em que a especificação no papel não é suficiente para garantir a qualidade.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" se for essencial testar o produto ou serviço antes da contratação.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 41, III:</strong> O edital poderá prever a apresentação de amostras.
                        </div>`
    },
    "c8_5_1_justificativa_amostras": {
        conceito: `<h4>Conceito</h4><p>É a argumentação que demonstra por que a análise documental não é suficiente e por que a avaliação prática da solução é indispensável.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Justifique a necessidade da amostra/prova de conceito e defina critérios objetivos de avaliação que serão usados para aprová-las ou reprová-las. Ex: <em>"A prova de conceito é necessária para verificar a compatibilidade do software com os sistemas legados do TSE e para avaliar o desempenho da solução em nosso ambiente de rede, critérios que não podem ser aferidos apenas pela análise da proposta escrita."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 41, III:</strong> A exigência de amostras deve ser acompanhada de critérios objetivos de avaliação.
                        </div>`
    },
    "c8_6_tem_vistoria": {
        conceito: `<h4>Conceito</h4><p>A vistoria é a visita do licitante ao local de execução dos serviços para que ele possa conhecer as particularidades do ambiente e, com isso, elaborar sua proposta de preços de forma mais precisa.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>A regra geral é que a vistoria seja facultativa. A exigência de vistoria obrigatória é uma exceção e deve ser muito bem fundamentada, demonstrando que é impossível para o licitante elaborar sua proposta sem conhecer o local.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 63, § 2º:</strong> A regra é que o edital não exija a vistoria, mas, se o fizer, ela deverá ser preferencialmente facultativa.
                        </div>`
    },
    "c8_6_1_justificativa_vistoria": {
        conceito: `<h4>Conceito</h4><p>É a argumentação que demonstra a necessidade da vistoria e, principalmente, a justificativa para torná-la obrigatória, se for o caso.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Justifique a necessidade da vistoria. Se for obrigatória, a justificativa deve ser robusta. Ex: <em>"A vistoria é obrigatória, pois a elaboração da proposta para o serviço de reforma do Data Center exige o conhecimento preciso das instalações elétricas, de refrigeração e de cabeamento existentes, informações que não podem ser integralmente descritas em plantas e memoriais."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 63, § 3º:</strong> A exigência de vistoria obrigatória deve ser formalmente justificada no processo licitatório.
                        </div>`
    },
    "c8_7_tem_confidencialidade": {
        conceito: `<h4>Conceito</h4><p>É a exigência de que a contratada e seus empregados assinem um termo se comprometendo a manter sigilo sobre as informações sensíveis ou estratégicas do TSE às quais tiverem acesso durante a execução do contrato.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" se o contrato envolver acesso a informações que não são públicas, como dados pessoais, informações sobre a segurança do processo eleitoral, estratégias do Tribunal, etc.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 13.709/2018 (LGPD):</strong> Exige a proteção de dados pessoais. O termo de confidencialidade é um dos instrumentos para garantir essa proteção.
                        </div>`
    },
    "c8_7_1_justificativa_confidencialidade": {
        conceito: `<h4>Conceito</h4><p>É a argumentação que demonstra a natureza sensível das informações que serão acessadas pela contratada, justificando a necessidade do termo de confidencialidade.</p><p><em>Nota: Este campo não se aplica ao ETP Simplificado.</em></p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Justifique a necessidade dos termos, considerando o tipo de informação que será acessada (dados sigilosos, estratégicos, pessoais, etc.). Ex: <em>"A exigência se justifica pois a empresa contratada terá acesso à base de dados do Cadastro Eleitoral, que contém dados pessoais protegidos pela LGPD, e a informações sobre a infraestrutura de segurança da rede do Tribunal."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 13.709/2018 (LGPD).</strong>
                        </div>`
    },
    "c8_8_permite_subcontratacao": {
        conceito: `<h4>Conceito</h4><p>A subcontratação ocorre quando a empresa vencedora da licitação contrata uma terceira empresa para executar uma parte do objeto. A subcontratação da totalidade ou da parcela principal do objeto é vedada.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Avalie se a natureza do serviço permite que partes acessórias sejam executadas por terceiros. Permitir a subcontratação de parcelas não essenciais pode ampliar a competitividade.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 122:</strong> Permite a subcontratação de parte da obra, do serviço ou do fornecimento, até o limite autorizado, em cada caso, pela Administração.
                        </div>`
    },
    "c8_8_1_justificativa_subcontratacao": {
        conceito: `<h4>Conceito</h4><p>É a definição de quais partes do objeto podem ser subcontratadas e os limites para isso.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Se permitida, justifique e defina qual parte do objeto poderá ser subcontratada e quais os limites. Ex: <em>"Será permitida a subcontratação dos serviços de instalação de cabeamento, limitados a 20% do valor do contrato, por se tratar de parcela acessória que não compromete o núcleo do objeto."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 122.</strong>
                        </div>`
    },
    "c8_9_permite_consorcio": {
        conceito: `<h4>Conceito</h4><p>Consórcio é a união de duas ou mais empresas para participarem de uma licitação, somando suas capacidades técnicas e econômicas. A regra geral é permitir, pois amplia a competição.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" (regra) ou "Não" (exceção). A vedação deve ser justificada.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 15:</strong> Permite a participação em licitação de empresas em consórcio, observadas as condições do edital.
                        </div>`
    },
    "c8_9_1_justificativa_proibicao_consorcio": {
        conceito: `<h4>Conceito</h4><p>É a argumentação técnica que demonstra por que, em um caso específico, a formação de consórcio seria prejudicial à contratação.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Se a formação de consórcio for proibida, apresente uma justificativa técnica robusta, como, por exemplo, a necessidade de uma gestão centralizada e unificada que seria comprometida pela pluralidade de gestores do consórcio.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 15, § 1º:</strong> O edital deverá estabelecer as condições de participação em consórcio. A vedação deve ser justificada no processo.
                        </div>`
    },
    "c8_9_2_tem_limite_consorcio": {
        conceito: `<h4>Conceito</h4><p>Define se haverá um número máximo de empresas que podem compor um consórcio.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Se consórcios forem permitidos, informe se haverá um limite. A imposição de limite também deve ser justificada.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 15, § 1º.</strong>
                        </div>`
    },
    "c8_9_2_1_quantidade_maxima": {
        conceito: `<h4>Conceito</h4><p>É a definição do número máximo de empresas que podem compor um consórcio.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Defina o número máximo (ex: 2, 3).</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Princípio da Razoabilidade.</strong>
                        </div>`
    },
    "c8_9_2_2_justificativa_limite": {
        conceito: `<h4>Conceito</h4><p>É a argumentação que demonstra por que um número excessivo de empresas no consórcio poderia ser prejudicial à gestão do contrato.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Justifique tecnicamente o motivo de impor um limite. Ex: <em>"Limita-se a 3 o número de consorciadas para garantir a agilidade na tomada de decisões e facilitar a comunicação e a fiscalização do contrato, evitando a pulverização excessiva de responsabilidades."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Princípio da Razoabilidade e da Eficiência na Gestão Contratual.</strong>
                        </div>`
    },
    "c8_10_permite_cooperativas": {
        conceito: `<h4>Conceito</h4><p>Define se cooperativas podem participar da licitação. A vedação só é possível em casos específicos, como quando o serviço a ser prestado gera uma relação de subordinação direta entre o cooperado e o TSE, o que é vedado.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>A regra é permitir. A vedação deve ser justificada.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 16:</strong> Permite a participação de cooperativas, com vedações específicas para serviços que configurem relação de subordinação.
                        </div>`
    },
    "c8_10_1_justificativa_proibicao_cooperativas": {
        conceito: `<h4>Conceito</h4><p>É a argumentação que demonstra que a natureza do serviço a ser contratado é incompatível com o regime de cooperativismo.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Se for vedada a participação, justifique com base no art. 16 da Lei 14.133/2021 e na jurisprudência do TCU.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 16.</strong>
                        </div>`
    },
    "c8_11_permite_estrangeiras": {
        conceito: `<h4>Conceito</h4><p>Define se empresas sediadas no exterior podem participar da licitação. A regra geral é permitir, salvo em casos que afetem a segurança nacional ou haja legislação específica.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>A regra é permitir. A vedação deve ser justificada.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Princípio da Isonomia e da Ampliação da Competitividade.</strong>
                        </div>`
    },
    "c8_11_1_justificativa_proibicao_estrangeiras": {
        conceito: `<h4>Conceito</h4><p>É a argumentação que demonstra a existência de um motivo legal ou de segurança nacional para restringir a participação a empresas brasileiras.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Se a participação de estrangeiras for vedada, justifique os motivos (ex: segurança do processo eleitoral, objeto restrito a empresas nacionais por lei).</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 1º:</strong> A lei se aplica a licitações e contratos no território nacional. Restrições devem ser justificadas.
                        </div>`
    },
    "c8_11_2_tem_margem_preferencia": {
        conceito: `<h4>Conceito</h4><p>A margem de preferência é um benefício que permite que uma empresa nacional vença a licitação mesmo que sua proposta seja um pouco mais cara que a de uma empresa estrangeira, dentro de um percentual definido em lei. É um instrumento de política de desenvolvimento nacional.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Se empresas estrangeiras puderem participar, informe se será aplicada a margem de preferência, conforme previsto no art. 26 da Lei 14.133/2021 e nos decretos regulamentadores.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 26.</strong>
                        </div>`
    },
    "c8_11_2_1_detalhe_margem": {
        conceito: `<h4>Conceito</h4><p>É a especificação de como a margem de preferência será calculada e aplicada no julgamento das propostas.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Detalhe como a margem de preferência será calculada e aplicada, seguindo os decretos federais que regulamentam o tema.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 26.</strong>
                        </div>`
    },
    "c8_12_permite_pessoa_fisica": {
        conceito: `<h4>Conceito</h4><p>Define se pessoas físicas (profissionais autônomos) podem competir na licitação, em vez de apenas pessoas jurídicas (empresas).</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>A permissão depende da compatibilidade com o objeto e da necessidade de uma estrutura empresarial para a execução do contrato. Para serviços simples, pode ser permitido. Para serviços complexos que exigem equipe e estrutura, geralmente é vedado.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Princípio da Ampliação da Competitividade.</strong> A vedação deve ser justificada.
                        </div>`
    },
    "c8_12_1_justificativa_proibicao_pessoa_fisica": {
        conceito: `<h4>Conceito</h4><p>É a argumentação que demonstra por que o objeto a ser contratado exige a estrutura e as responsabilidades de uma pessoa jurídica.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Se for vedada, justifique por que o objeto exige a estrutura de uma pessoa jurídica. Ex: <em>"A participação de pessoa física é vedada pois a complexidade do serviço exige uma equipe multidisciplinar, garantia de continuidade em caso de ausência do profissional, e capacidade de emissão de nota fiscal de serviço, requisitos inerentes a uma estrutura de pessoa jurídica."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Princípio da Razoabilidade e da Garantia da Execução Contratual.</strong>
                        </div>`
    },

    // Capítulo 9
    "c9_1_permite_quantitativo_inferior": {
        conceito: `<h4>Conceito</h4><p>Esta regra de flexibilização permite que empresas menores, que não têm capacidade de fornecer a totalidade do quantitativo máximo estimado, possam participar da licitação ofertando uma quantidade menor. O objetivo é ampliar a competitividade.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" para aumentar a competitividade, permitindo que empresas com menor capacidade de fornecimento possam participar do certame para uma parcela do objeto.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 82, IV:</strong> O edital de licitação para registro de preços poderá prever a possibilidade de o licitante ofertar ou não proposta em quantitativo inferior ao máximo previsto.
                        </div>`
    },
    "c9_1_1_justificativa_quantitativo_inferior": {
        conceito: `<h4>Conceito</h4><p>É a argumentação que demonstra a vantagem para a Administração em permitir que os licitantes ofertem quantidades menores que o total.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Justifique por que permitir a oferta de quantitativo inferior é vantajoso. Ex: <em>"A permissão visa a ampliar a competitividade do certame, possibilitando a participação de empresas de menor porte que, embora não possam suprir a totalidade da demanda, podem fornecer uma parcela do objeto com preços competitivos."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Princípio da Ampliação da Competitividade (Art. 5º da Lei 14.133/2021).</strong>
                        </div>`
    },
    "c9_2_permite_precos_diferentes": {
        conceito: `<h4>Conceito</h4><p>Esta regra permite que a Ata de Registro de Preços contenha valores distintos para o mesmo item, quando houver custos variáveis para o fornecedor. O exemplo mais comum é o custo do frete para diferentes locais de entrega.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" se a contratação envolver, por exemplo, entregas em diferentes Tribunais Regionais Eleitorais, onde o custo logístico pode variar significativamente.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 82, III:</strong> O edital poderá prever preços diferentes quando o objeto for realizado ou entregue em locais diferentes.
                        </div>`
    },
    "c9_2_1_justificativa_precos_diferentes": {
        conceito: `<h4>Conceito</h4><p>É a argumentação que demonstra a existência de uma variação de custo legítima para o fornecedor que justifica o registro de preços diferentes.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Justifique a necessidade de preços diferentes, demonstrando que há variação de custo para o fornecedor. Ex: <em>"Será permitida a cotação de preços diferentes para o frete, considerando os distintos custos logísticos para entrega dos equipamentos na sede do TSE em Brasília-DF e nos depósitos dos TREs de São Paulo-SP e Bahia-BA."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 82, III.</strong>
                        </div>`
    },
    "c9_3_permite_mais_de_um_fornecedor": {
        conceito: `<h4>Conceito</h4><p>Esta regra permite que, além do vencedor (primeiro colocado), outros licitantes que aceitem fornecer pelo preço do vencedor também sejam registrados na Ata, formando um cadastro de reserva. Isso é útil para evitar desabastecimento caso o primeiro colocado falhe.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" para aumentar a segurança da contratação, especialmente para itens de fornecimento crítico.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 82, VI:</strong> O edital poderá prever a possibilidade de registro de mais de um fornecedor, desde que aceitem cotar o objeto em preço igual ao do licitante vencedor.
                        </div>`
    },
    "c9_3_1_justificativa_mais_de_um_fornecedor": {
        conceito: `<h4>Conceito</h4><p>É a argumentação que demonstra as vantagens de se ter um cadastro de reserva de fornecedores.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Justifique por que ter múltiplos fornecedores é vantajoso. Ex: <em>"O registro de múltiplos fornecedores visa a mitigar o risco de desabastecimento. Caso o primeiro colocado não possa cumprir uma entrega, a Administração poderá convocar os seguintes, garantindo a continuidade do fornecimento sem a necessidade de um novo processo licitatório."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Princípio da Continuidade e da Gestão de Riscos.</strong>
                        </div>`
    },
    "c9_4_permite_adesao_futura": {
        conceito: `<h4>Conceito</h4><p>Refere-se à possibilidade de outros órgãos da Administração Pública, que não participaram da licitação (os "caronas"), utilizarem a Ata de Registro de Preços do TSE para realizar suas próprias contratações, aproveitando as condições vantajosas obtidas.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>A permissão deve ser justificada e quantificada. Se selecionar "Sim", você deverá estimar a quantidade que poderá ser utilizada pelos "caronas", respeitando os limites legais.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 86:</strong> Permite que órgãos não participantes ("caronas") adiram à ata de registro de preços.<br>
                           <strong>Decreto nº 11.462/2023:</strong> Regulamenta o sistema de registro de preços e estabelece os limites para a adesão.
                        </div>`
    },
    "c9_4_1_justificativa_adesao_futura": {
        conceito: `<h4>Conceito</h4><p>É a argumentação que demonstra a vantajosidade da permissão de adesão e a estimativa de demanda dos "caronas".</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Justifique a permissão de adesão e estime a quantidade que poderá ser utilizada pelos "caronas", respeitando os limites do Decreto nº 11.462/2023 (geralmente, o dobro do quantitativo registrado para o órgão gerenciador e participantes).</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Decreto nº 11.462/2023.</strong>
                        </div>`
    },
    "c9_5_permite_prorrogacao": {
        conceito: `<h4>Conceito</h4><p>A Ata de Registro de Preços tem vigência inicial de 1 ano. Esta opção define se, ao final desse período, a vigência da Ata poderá ser prorrogada por mais 1 ano, desde que a pesquisa de preços demonstre que ela continua vantajosa.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" se houver interesse em manter a Ata vigente por até 2 anos, evitando a necessidade de uma nova licitação no ano seguinte.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 84:</strong> O prazo de vigência da ata de registro de preços será de 1 (um) ano e poderá ser prorrogado, por igual período, desde que comprovado o preço vantajoso.
                        </div>`
    },
    "c9_5_1_renova_quantidades": {
        conceito: `<h4>Conceito</h4><p>Define se, em caso de prorrogação da Ata, os quantitativos totais serão "resetados", ou seja, restaurados ao valor original registrado. Isso é comum para serviços de natureza contínua registrados em Ata.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione "Sim" se a demanda pelo bem ou serviço se mantém ao longo do tempo e há interesse em continuar consumindo as mesmas quantidades no segundo ano de vigência da Ata.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Princípio da Eficiência e do Planejamento.</strong> A não renovação significaria que, no segundo ano, só se poderia consumir o saldo remanescente do primeiro ano.
                        </div>`
    },
    "c9_5_1_1_justificativa_renovacao": {
        conceito: `<h4>Conceito</h4><p>É a argumentação que demonstra a necessidade e a vantajosidade de se renovar os quantitativos registrados.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Justifique a necessidade de renovar as quantidades, demonstrando a vantajosidade da medida. Ex: <em>"A renovação dos quantitativos se justifica pois trata-se de um serviço de natureza contínua (fornecimento de café), cuja demanda anual é recorrente e se mantém estável, sendo vantajoso para a Administração garantir o fornecimento para o segundo ano sem a necessidade de um novo certame."</em></p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 14.133/2021, Art. 84.</strong>
                        </div>`
    },

    // Anexos
    "anexo_titulo": {
        conceito: `<h4>Conceito</h4><p>Os anexos são os documentos que fornecem as evidências, os dados brutos e as comprovações que sustentam as afirmações e as decisões tomadas ao longo do Estudo Técnico Preliminar. Eles são a base probatória do seu planejamento.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Dê um título claro e descritivo para o documento que será anexado ao processo SEI. O título deve permitir a fácil identificação do conteúdo do documento.</p><p><strong>Exemplos:</strong></p><ul><li>Pesquisa de Preços - Cotação Fornecedor A</li><li>Estudo de Viabilidade Técnica da Solução X</li><li>Memória de Cálculo do Quantitativo de Licenças</li><li>Mapa de Riscos Detalhado</li></ul>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Princípio da Motivação:</strong> Os atos administrativos devem ser devidamente motivados, com indicação dos fatos e fundamentos jurídicos. Os anexos são os documentos que comprovam os fatos alegados no ETP.<br>
                           <strong>Lei nº 14.133/2021, Art. 18, § 1º:</strong> Vários incisos exigem documentos de suporte, como "memórias de cálculo" (VII) e "demonstrativos" (IX), que são, na prática, anexos.
                        </div>`
    },
    "anexo_capitulo_relacionado": {
        conceito: `<h4>Conceito</h4><p>Este campo cria um vínculo lógico entre o documento de suporte (o anexo) e a seção principal do ETP que ele ajuda a fundamentar. Isso melhora a organização, a clareza e a rastreabilidade das informações.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Selecione na lista o capítulo do ETP que este anexo ajuda a fundamentar. Por exemplo, uma pesquisa de preços se relaciona com o Capítulo 4 (Valor Estimado). Um estudo técnico aprofundado sobre uma solução se relaciona com o Capítulo 2 (Soluções de Mercado) ou 3 (Solução Escolhida).</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Boas Práticas de Gestão Documental e Processual:</strong> A correta referenciação entre os documentos de um processo administrativo é fundamental para a sua clareza e para facilitar a análise por parte das instâncias de controle.
                        </div>`
    },
    "anexo_itens_relacionados_container": {
        conceito: `<h4>Conceito</h4><p>Este campo permite um nível de detalhamento ainda maior, vinculando o anexo não apenas ao capítulo, mas ao item específico dentro daquele capítulo que ele suporta. Isso cria uma ligação direta entre uma afirmação e sua prova documental.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Após selecionar o capítulo, o aplicativo exibirá uma lista com os itens daquele capítulo. Selecione o(s) item(ns) específico(s) que são diretamente suportados por este anexo. Por exemplo, para um anexo de "Memória de Cálculo", o item relacionado seria o "3.6 Justificativa das Quantidades".</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Princípio da Motivação e da Transparência:</strong> A vinculação granular entre a justificativa e sua evidência documental confere maior robustez e transparência ao processo de planejamento.
                        </div>`
    },
    "anexo_numero_sei": {
        conceito: `<h4>Conceito</h4><p>É o número de protocolo do documento (o anexo) no Sistema Eletrônico de Informações (SEI). Este número cria o vínculo formal e inequívoco entre o ETP e seus documentos de suporte, garantindo a integridade e a auditabilidade do processo.</p>`,
        comoPreencher: `<h4>Como Preencher</h4><p>Informe o número do documento gerado no SEI que corresponde a este anexo. Este passo é fundamental para que qualquer pessoa que consulte o ETP possa localizar facilmente os documentos que lhe dão suporte dentro do processo administrativo eletrônico.</p>`,
        fundamentacao: `<h4>Fundamentação</h4><div class="fundamentacao-box">
                           <strong>Lei nº 12.527/2011 (Lei de Acesso à Informação) e Princípio da Publicidade:</strong> A correta referenciação a documentos oficiais dentro do sistema eletrônico do órgão garante a transparência e o acesso à informação, permitindo o controle social e institucional.
                        </div>`
    }
};