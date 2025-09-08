// Definição do contexto da IA
const TSE_CONTEXT_INSTRUCTION = `Você é um especialista em elaboração de Estudos Técnicos Preliminares (ETP) para o setor público brasileiro, com foco absoluto e exclusivo no Tribunal Superior Eleitoral (TSE). Suas respostas devem ser diretas, objetivas, em português do Brasil, e alinhadas com a Lei nº 14.133/2021 e a Instrução Normativa TSE nº 11/2021.`;


// Título do ETP
const titleETP = `Sugira um "Título Identificador do ETP" conciso e direto (máximo 10-12 palavras) que resuma o objeto principal da futura contratação. O título deve ser formal e adequado para um documento oficial do TSE. Exemplos de bons títulos: "Contratação de Solução de Videoconferência Corporativa", "Aquisição de Notebooks para Servidores", "Serviço de Manutenção Predial Preventiva e Corretiva". Retorne APENAS o título sugerido, sem nenhuma frase introdutória ou comentário adicional.`;


// Avaliação de conformidade da resposta do usuário
const preliminaryCompliance = `**REGRA IMPORTANTE:** Se o texto do usuário for uma opção curta de uma lista (ex: 'Sim', 'Não', 'Grupo Único', 'Licitação'), **NÃO FAÇA A AVALIAÇÃO DE CONFORMIDADE**. Em vez disso, inicie sua resposta com o título "Análise da Opção Escolhida:" e forneça uma breve explicação (1-2 frases) sobre as implicações ou os próximos passos que essa escolha acarreta no ETP.

**PARA TODOS OS OUTROS CASOS** (textos descritivos e justificativas), siga a instrução abaixo:
Para a "Avaliação Preliminar de Conformidade", informe de forma clara e direta (1-2 frases) se o texto parece estar satisfatório e alinhado com os requisitos essenciais da Lei 14.133/2021, da Instrução Normativa TSE nº 11/2021 e do Manual de Elaboração de ETP do TSE para este campo específico. Não seja excessivamente rígido; se os principais pontos chave estiverem presentes, mesmo que a redação possa ser sutilmente aprimorada, considere-o inicialmente satisfatório. Inicie com 'Avaliação: O texto está satisfatório / não está satisfatório...'.

No parágrafo seguinte, inicie com 'Exemplo:' e forneça uma sugestão de texto alternativa para o campo. A sugestão deve ser contextual e baseada no texto do usuário. Adapte o tamanho e a complexidade da sua sugestão à natureza do campo em questão; para campos que pedem respostas curtas e diretas, sua sugestão deve ser igualmente curta e direta. Para campos que exigem justificativas detalhadas, sua sugestão pode ser mais elaborada. Não inclua texto introdutório nem de finalização na sua sugestão.`;


// Orientação específica para cada campo do ETP
const aiFieldPrompts = {
	
	// Identificação
	
	etp_unidade_demandante: { guidance: "Informe o nome completo da unidade ou setor do TSE que está solicitando a contratação. Ex: 'Secretaria de Tecnologia da Informação - STI' ou 'Assessoria de Exame de Contas Eleitorais e Partidárias - ASEPA'." },
	
	etp_numero_processo_sei: { guidance: "Insira o número completo do processo no sistema SEI onde este ETP está sendo elaborado. O formato padrão é '0000.00.000000000-0'. Este vínculo é essencial para a rastreabilidade do processo." },

	etp_tipo: { guidance: "Selecione 'Completo' como regra geral. Selecione 'Simplificado' apenas para contratações de menor complexidade ou valor, e somente se já houver autorização formal da Secretaria de Administração ou da Diretoria-Geral." },

	etp_auth: { guidance: "A elaboração de um ETP Simplificado exige autorização prévia e formal. Selecione 'Sim' apenas se você já possui o documento de autorização no SEI. Caso contrário, o ETP deverá seguir o rito 'Completo'." },
	
	// Capítulo 1: Necessidade
	
	c1_1_indicacao_necessidade: { guidance: "Descreva o 'quê' e o 'porquê' da necessidade, sem focar na solução. Qual é o problema a ser resolvido ou a oportunidade a ser aproveitada? Ex: 'A atual solução de videoconferência apresenta instabilidades e limitações, prejudicando reuniões estratégicas e sessões remotas, o que demanda uma plataforma mais robusta e confiável.'" },
	
	c1_2_situacoes_problemas: { guidance: "Detalhe as dificuldades concretas enfrentadas devido à ausência de uma solução. Ex: 'Quedas constantes de conexão durante as sessões, impossibilidade de gravar reuniões importantes, ausência de recursos de transcrição automática, gerando retrabalho manual.'" },
	
	c1_3_contexto_externo: { guidance: "Analise fatores externos que influenciam a necessidade. Ex: 'A crescente adoção do trabalho híbrido e a necessidade de interconexão com outros órgãos do Judiciário que utilizam plataformas modernas de comunicação exigem que o TSE se atualize para manter a interoperabilidade e a eficiência.'" },
	
	c1_4_processos_anteriores: { guidance: "Se o TSE já tentou resolver essa necessidade antes, descreva as tentativas (licitações, projetos internos) e por que não foram suficientes ou por que a necessidade ressurgiu. Se for a primeira vez, declare isso." },
	
	c1_5_publico_alvo: { guidance: "Identifique quem será diretamente beneficiado ou impactado pela solução. Ex: 'Servidores e colaboradores do TSE, Ministros, juízes eleitorais e representantes de partidos políticos que participam de reuniões e sessões virtuais.'" },
	
	c1_6_impactos_necessidade_nao_sanada: { guidance: "Descreva as consequências negativas caso nada seja feito. Seja específico sobre os prejuízos. Ex: 'Atrasos em deliberações importantes, riscos de segurança com plataformas não homologadas, perda de produtividade e aumento de custos operacionais com deslocamentos desnecessários.'" },
	
	c1_7_alinhamento_estrategico_sim_nao: { guidance: "Selecione se esta contratação está alinhada a um ou mais objetivos do Planejamento Estratégico do TSE ou do Plano Diretor de TIC (PDTIC). A comprovação desse alinhamento é um requisito importante para a aprovação da demanda." },

	c1_7_1_indicacao_objetivos: { guidance: "Vincule a necessidade a um ou mais objetivos do Planejamento Estratégico do TSE ou do Plano Diretor de TIC (PDTIC). Ex: 'A contratação está alinhada ao Objetivo Estratégico 5 - Aprimorar a Governança e a Gestão, e à iniciativa 3.2 do PDTIC - Modernizar a Infraestrutura de Comunicação.'" },

	c1_8_previsao_pca_sim_nao: { guidance: "Selecione se esta contratação estava prevista no Plano de Contratações Anual (PCA) do TSE. Esta informação é crucial para demonstrar o alinhamento da demanda com o planejamento institucional." },
	
	c1_8_1_codigo_pca: { guidance: "Caso a demanda esteja no PCA, insira aqui o código identificador dela no sistema do PCA. Isso formaliza o alinhamento com o planejamento do órgão." },
	
	c1_8_2_justificativa_inclusao_pca: { guidance: "Se a contratação não estava no PCA, justifique a necessidade de incluí-la agora. Aponte os motivos, como uma necessidade imprevista, uma oportunidade de mercado ou uma nova determinação legal." },
	
	// Capítulo 3: Solução Escolhida
	
	c3_1_solucao_escolhida: { guidance: "Selecione, na lista, a solução de mercado (cadastrada no Capítulo 2) que se mostrou a mais vantajosa para atender à necessidade do TSE. Se a lista estiver vazia, preencha o Capítulo 2 primeiro." },

	c3_1_solucao_escolhida_simplificada: { guidance: "No ETP Simplificado, descreva de forma clara e objetiva a solução que se pretende contratar. Ex: 'Aquisição de 50 licenças de software para projeto e modelagem, com suporte técnico e atualização por 12 meses.'" },
	
	c3_2_categoria_solucao: { guidance: "Classifique a natureza da solução: 'Aquisição' para compra de bens, 'Prestação de Serviço' para serviços contínuos ou pontuais, 'Terceirização' para dedicação exclusiva de mão de obra, ou 'Solução de TIC' para itens de tecnologia." },
	
	c3_3_motivos_justificativas: { guidance: "Justifique com base em critérios técnicos e econômicos por que a solução selecionada é superior às outras analisadas. Utilize o quadro comparativo do Capítulo 2 como base para esta argumentação." },
	
	c3_4_caracteristicas_basicas: { guidance: "Descreva as principais características técnicas e funcionais do bem ou serviço. Ex: 'Solução de videoconferência em nuvem (SaaS), com capacidade para até 1000 participantes, gravação, transcrição, e integração com calendários institucionais.'" },
	
	c3_5_quantidades_unidades: { guidance: "Especifique as quantidades e as unidades de medida. Ex: '500 licenças de uso', '1 serviço (global)', '120 horas de suporte técnico', '10 notebooks'." },
	
	c3_6_justificativa_quantidades: { guidance: "Apresente a memória de cálculo ou o racional que justifica a quantidade definida. Ex: 'A quantidade de 500 licenças foi baseada no número de servidores que necessitam do recurso para trabalho remoto, conforme levantamento da SGP (doc. SEI nº XXXXX).'" },

	c3_7_natureza_continua: { guidance: "Informe se a contratação visa atender a uma necessidade permanente ou prolongada do TSE, cuja interrupção possa comprometer a continuidade das atividades administrativas ou finalísticas do Tribunal." },
	
	c3_7_1_justificativa_natureza_continua: { guidance: "Justifique por que o serviço é essencial e deve ser prestado de forma ininterrupta ao longo do tempo. Ex: 'O serviço de limpeza é essencial para a manutenção da salubridade e do ambiente de trabalho, sendo uma necessidade permanente do Tribunal.'" },
	
	c3_8_vigencia_meses: { guidance: "Informe o prazo inicial do contrato em meses (de 1 a 60). O usual é 12 meses. Caso insira um valor superior a 12, será necessário justificar os benefícios técnicos e econômicos dessa decisão no campo seguinte. A Lei 14.133/2021 permite vigência inicial de até 5 anos (60 meses) para serviços contínuos." },

	c3_8_1_beneficios_vigencia_superior: { guidance: "Justifique os benefícios técnicos e econômicos de se firmar um contrato com vigência inicial superior a 12 meses. Ex: 'Uma vigência de 24 meses permite obter melhores preços com o fornecedor devido à maior previsibilidade e economia de escala, além de reduzir os custos administrativos com a realização de um novo processo licitatório no ano seguinte.'" },
	
	c3_9_prazo_execucao_entrega: { guidance: "Especifique o prazo para a entrega do bem ou início da execução do serviço após a ordem de serviço ou assinatura do contrato. Ex: 'O prazo para entrega e instalação dos equipamentos será de 30 dias corridos após o recebimento da Nota de Empenho.'" },
	
	c3_10_tem_garantia: { guidance: "Informe se será exigida garantia técnica para o objeto. A garantia é um direito do consumidor e uma segurança para a Administração. Para a maioria dos equipamentos de TIC, a exigência de garantia é uma prática padrão e recomendada." },
	
	c3_10_1_prazo_garantia: { guidance: "Defina o prazo de garantia desejado. Ex: 'Garantia on-site de 36 meses para todos os componentes de hardware'." },
	
	c3_10_2_garantia_mercado: { guidance: "Informe se o prazo de garantia exigido é o padrão de mercado for este tipo de solução. Uma pesquisa prévia de mercado é necessária para responder a esta pergunta com segurança." },
	
	c3_10_2_1_justificativa_garantia: { guidance: "Se a garantia exigida for superior à padrão de mercado, justifique tecnicamente a necessidade, demonstrando a essencialidade e a economicidade da exigência." },
	
	c3_11_tem_assistencia: { guidance: "Informe se o contrato preverá a prestação de assistência técnica. Para soluções de TIC e equipamentos, a assistência técnica é geralmente indispensável para garantir a continuidade e o bom funcionamento do objeto." },
	
	c3_11_1_prazo_assistencia: { guidance: "Defina o prazo e as condições da assistência técnica. Ex: 'Assistência técnica remota, em regime 8x5, durante toda a vigência contratual.'" },
	
	c3_11_2_assistencia_mercado: { guidance: "Informe se o nível de assistência técnica exigido é compatível com o que o mercado usualmente oferece para a solução. A pesquisa de mercado deve abranger também os níveis de serviço (SLA)." },
	
	c3_11_2_1_justificativa_assistencia: { guidance: "Se o nível de assistência exigido for superior ao padrão de mercado (ex: suporte 24x7 em vez de 8x5), justifique a necessidade com base na criticidade do serviço ou na ausência de equipe interna para suporte." },
	
	c3_12_tem_normas_legais: { guidance: "Informe se existem leis, decretos, resoluções ou portarias específicas que regulamentam o objeto da contratação. A LGPD, por exemplo, é uma norma legal aplicável a quase todas as contratações que envolvem dados." },
	
	c3_12_1_quais_normas_legais: { guidance: "Liste as normas legais específicas que se aplicam. Ex: 'Resoluções do CNJ sobre segurança da informação, Lei Geral de Proteção de Dados (LGPD).'" },
	
	c3_13_tem_normas_tecnicas: { guidance: "Informe se existem normas técnicas (ABNT, ISO, etc.) que o objeto ou serviço deve seguir para garantir qualidade e interoperabilidade. Ex: Normas de segurança da informação, de acessibilidade, etc." },
	
	c3_13_1_quais_normas_tecnicas: { guidance: "Liste as normas técnicas aplicáveis. Ex: 'Norma ABNT NBR ISO/IEC 27001 para gestão de segurança da informação.'" },
	
	c3_14_tem_necessidade_experiencia: { guidance: "Informe se a equipe da contratada precisará ter formação ou experiência profissional específica. Essa exigência deve ser relevante e indispensável para a execução do contrato." },
	
	c3_14_1_cursos_experiencias_necessarios: { guidance: "Detalhe as qualificações exigidas da equipe que executará o serviço (ex: certificações, tempo de experiência). As exigências devem ser pertinentes e não podem restringir indevidamente a competição." },
	
	c3_15_tem_transicao_contratual: { guidance: "Informe se, ao final do contrato, a empresa deverá realizar uma transição do serviço para uma nova contratada ou para a equipe interna do TSE. Isso é crucial para serviços de natureza contínua para evitar interrupções." },
	
	c3_15_1_justificativa_transicao: { guidance: "Justifique a necessidade da transição contratual, detalhando as atividades a serem realizadas para garantir a continuidade do serviço sem interrupções. Ex: 'Transferência de documentação, bases de dados e configurações.'" },
	
	c3_16_tem_transferencia_conhecimento: { guidance: "Informe se a contratada deverá transferir conhecimento (tecnologia, técnicas) para a equipe do TSE ao longo ou ao final do contrato. Isso é importante para reduzir a dependência do fornecedor." },
	
	c3_16_1_procedimentos_transferencia: { guidance: "Descreva como a transferência de conhecimento ocorrerá. Ex: 'Por meio de workshops, elaboração de documentação técnica detalhada e sessões de treinamento para a equipe interna.'" },
	
	c3_17_tem_capacitacao_servidores: { guidance: "Informe se será necessário capacitar servidores do TSE para utilizar a nova solução. A capacitação é fundamental para garantir a correta utilização e o máximo aproveitamento do objeto contratado." },
	
	c3_17_1_responsavel_capacitacao: { guidance: "Indique se o treinamento será de responsabilidade do próprio TSE (com instrutores internos) ou se deverá ser fornecido pela empresa contratada como parte do objeto." },

	c3_18_tem_deslocamento_reembolso: { guidance: "Informe se a execução do contrato pode exigir deslocamentos de pessoal da contratada (viagens) que gerarão custos de passagens e diárias a serem reembolsados pelo TSE. Se não houver, o edital deve prever que os custos de deslocamento correm por conta da contratada." },
	
	c3_18_1_estimativa_passagens: { guidance: "Apresente uma estimativa da quantidade de passagens (aéreas e/ou terrestres) necessárias durante a vigência do contrato. Esta estimativa deve ser justificada." },
	
	c3_18_2_estimativa_diarias: { guidance: "Apresente uma estimativa da quantidade de diárias necessárias para cobrir despesas de hospedagem, alimentação e locomoção. A estimativa deve ser justificada." },
	
	c3_19_tem_ordem_servico_inicial: { guidance: "Informe se o início da execução do objeto depende de uma Ordem de Serviço (OS) formal emitida após a assinatura do contrato. Isso dá flexibilidade à Administração para iniciar o serviço no momento mais oportuno." },
	
	c3_19_1_prazo_emissao_os: { guidance: "Defina o prazo máximo que o TSE terá para emitir a primeira Ordem de Serviço após o início da vigência do contrato. Ex: 'Até 10 dias úteis'." },
	
	c3_20_tem_contratacao_adicional: { guidance: "Informe se a implementação desta solução exigirá, no futuro, a contratação de outros serviços ou materiais que não estão incluídos neste ETP. Isso ajuda a prever dependências e planejar futuras aquisições." },
	
	c3_20_1_descricao_servicos_materiais: { guidance: "Liste as futuras contratações necessárias. Ex: 'Será necessário contratar um serviço de armazenamento em nuvem para os vídeos gravados pela nova plataforma.'" },
	
	c3_21_tem_ajuste_contratacoes: { guidance: "Informe se a nova solução exigirá aditivos ou alterações em outros contratos que o TSE já possui. Ex: um novo software que demanda mais banda de internet." },
	
	c3_21_1_indicacao_contratos_ajuste: { guidance: "Indique quais contratos vigentes precisarão ser ajustados e por quê. Ex: 'O Contrato nº XX/2022, de link de internet, precisará ter sua banda ampliada para suportar o tráfego da nova solução.'" },
	
	c3_22_tem_requisitos_tic_nao_contemplados: { guidance: "Informe se existem necessidades de TIC (hardware, software, rede) que são pré-requisitos para esta contratação, mas que não fazem parte dela. Isso garante que a infraestrutura estará pronta para receber a nova solução." },
	
	c3_22_1_requisitos_tic_necessarios: { guidance: "Descreva os pré-requisitos de TIC. Ex: 'Para a instalação do novo sistema, é necessário que os servidores de aplicação já estejam atualizados com o sistema operacional XYZ, o que será providenciado pela equipe interna.'" },
	
	c3_23_tem_adequacoes_infra: { guidance: "Informe se a contratação exigirá reformas, adaptações elétricas, de refrigeração ou qualquer outra mudança na infraestrutura física do TSE." },
	
	c3_23_1_descricao_adequacoes: { guidance: "Descreva as adequações necessárias. Ex: 'Será preciso instalar um novo ponto de rede e um circuito elétrico dedicado na sala X do anexo Y.'" },
	
	c3_24_impacto_acessibilidade: { guidance: "Avalie se a solução terá impacto (positivo ou negativo) na acessibilidade para pessoas com deficiência ou mobilidade reduzida, conforme Resolução CNJ nº 401/2021." },
	
	c3_24_1_acoes_acessibilidade: { guidance: "Se houver impacto, descreva as ações para garantir a acessibilidade. Ex: 'A solução deverá seguir as diretrizes do Modelo de Acessibilidade em Governo Eletrônico (eMAG); os vídeos deverão ter opção de legendas automáticas; a instalação física respeitará as normas de circulação.'" },
	
	c3_25_envolve_software: { guidance: "Informe se o objeto da contratação inclui a aquisição ou o licenciamento de software. Esta resposta afeta a forma como a contratação será classificada e gerenciada." },
	
	c3_25_1_tipo_contratacao_software: { guidance: "Se a contratação envolve software, especifique se será uma 'Aquisição' (licença perpétua) ou 'Locação' (licença por assinatura, SaaS)." },
	
	c3_25_1_1_vida_util_software: { guidance: "No caso de aquisição, estime a vida útil do software (o período em que ele se manterá funcional e relevante), ou indique se é indeterminado." },
	
	c3_25_2_componente_hardware: { guidance: "Informe se o software é parte integrante de um equipamento (embarcado) que também está sendo adquirido. Se sim, o tratamento contábil e de garantia pode ser unificado." },
	
	// Capítulo 4: Valor Estimado
	
	c4_1_metodologia_estimativa: { guidance: "Descreva os métodos e as fontes utilizadas para estimar o valor da contratação, conforme IN 65/2021. Ex: 'A estimativa foi baseada em pesquisa no Painel de Preços do Governo Federal, em contratações similares de outros órgãos (TRF1, STJ) e em propostas de potenciais fornecedores.'" },
	
	c4_2_detalhamento_cesta_precos: { guidance: "Apresente de forma detalhada os preços coletados. Ex: 'Fonte 1 (Painel de Preços): R$ 110,00/licença. Fonte 2 (Contrato STJ): R$ 125,00/licença. Fonte 3 (Fornecedor A): R$ 115,00/licença. A metodologia de cálculo para o preço de referência foi a média dos valores coletados, desconsiderando os inexequíveis e os excessivamente elevados.'" },
	
	c4_3_valor_total_estimado: { guidance: "Informe o valor final estimado para a contratação, em reais (R$). Este valor deve ser o resultado da metodologia e detalhamento apresentados nos itens anteriores. Ex: '150.000,00'." },
	
	// Capítulo 5: Contratações Anteriores
	
	c5_X_diferencas_contratacao_atual: { guidance: "Indique e justifique as diferenças na especificação, quantidades ou modelo de execução em relação às contratações anteriores. Ex: 'A presente contratação prevê um aumento de 20% no quantitativo de licenças para atender à nova política de teletrabalho. Além disso, está sendo incluída uma cláusula de Acordo de Nível de Serviço mais rigorosa, em virtude dos constantes atrasos no suporte técnico verificados no contrato anterior.'" },

	c5_Y_necessidade_transicao_inicio: { guidance: "Considerando os contratos anteriores, avalie se será necessária uma fase de transição entre a antiga e a nova contratada para garantir a continuidade dos serviços. Se sim, isso deve ser previsto como uma obrigação no edital." },
	
	// Capítulo 7: Divisibilidade
	
	c7_1_forma_parcelamento: { guidance: "Selecione a estratégia de parcelamento. A regra é dividir o objeto em 'Itens Separados' para ampliar a competição. Agrupar em 'Grupos Separados' ou 'Grupo Único' é uma exceção e exige justificativa técnica e econômica." },

	c7_1_1_justificativa_grupo_unico: { guidance: "Se a decisão for pelo não parcelamento (grupo único), a justificativa deve ser robusta, demonstrando a inviabilidade técnica ou econômica da divisão. Ex: 'Apesar de a regra ser o parcelamento do objeto (Art. 40, V, 'b', da Lei 14.133/2021), opta-se pela adjudicação por preço global, pois a solução de backup exige total integração e compatibilidade entre o hardware, o software e os serviços. O parcelamento desses itens apresentaria risco técnico de incompatibilidade e dificultaria a responsabilização em caso de falhas.'" },

	c7_1_2_descricao_grupos_separados: { guidance: "Descreva os diferentes grupos (lotes) e os itens que compõem cada um deles. A lógica do agrupamento deve ser clara e coerente. Ex: 'Grupo 1 - Hardware: Contempla a aquisição de 200 notebooks e 50 impressoras. Grupo 2 - Software: Contempla a aquisição de 250 licenças de suíte de escritório.'" },

	c7_1_3_justificativa_grupos_separados: { guidance: "Justifique por que a divisão em grupos é técnica e economicamente vantajosa. Geralmente, o argumento é que essa abordagem permite a participação de empresas com diferentes especialidades (ex: uma empresa especializada em hardware e outra em serviços), ampliando a competitividade, ao mesmo tempo em que se obtém alguma economia de escala." },
	
	// Capítulo 8: Aspectos Administrativos
	
	c8_1_modalidade_contratacao: { guidance: "Indique a forma da futura contratação: 'Licitação' (regra geral), 'Dispensa de Licitação' (casos previstos no art. 75 da Lei 14.133), 'Inexigibilidade' (quando há inviabilidade de competição, art. 74) ou 'Leilão'." },
	
	c8_1_1_hipotese_dispensa: { guidance: "Se for dispensa, selecione a hipótese legal correspondente do art. 75 da Lei 14.133/2021. A escolha deve ser precisa para a correta instrução do processo de contratação direta." },
	
	c8_1_1_1_especifique_hipotese: { guidance: "Se a hipótese de dispensa for 'Outra', especifique aqui o inciso e a justificativa legal." },
	
	c8_1_1_hipotese_inexigibilidade: { guidance: "Se for inexigibilidade, selecione a hipótese legal correspondente do art. 74 da Lei 14.133/2021. A inviabilidade de competição deve ser comprovada nos autos." },
	
	c8_1_2_justificativa_inexigibilidade: { guidance: "Para inexigibilidade, fundamente os motivos que tornam a competição inviável. Ex: Apresentação de atestado de exclusividade para um fornecedor único." },
	
	c8_2_procedimentos_auxiliares: { guidance: "Selecione se será utilizado algum procedimento auxiliar previsto no art. 78 da Lei 14.133/2021. A escolha de 'Sistema de Registro de Preços' habilitará o Capítulo 9 e é indicada para compras frequentes." },
	
	c8_3_criterio_julgamento: { guidance: "Selecione o critério que será usado para julgar as propostas. 'Menor preço' é o mais comum para objetos simples e bem definidos. 'Técnica e preço' é usado para objetos complexos onde a qualidade técnica é tão importante quanto o custo." },
	
	c8_4_tem_qualificacao_tecnica: { guidance: "Informe se será exigida qualificação técnica (atestados, certificações) dos licitantes. A exigência deve ser pertinente e justificada para não restringir a competição." },
	
	c8_4_1_detalhamento_qualificacao: { guidance: "Detalhe as exigências de qualificação que serão feitas à empresa licitante. Ex: 'Apresentação de atestados de capacidade técnica, emitidos por pessoa jurídica de direito público ou privado, que comprovem a execução de serviço similar ao objeto da licitação.'" },
	
	c8_4_2_justificativa_qualificacao: { guidance: "Justifique por que as exigências detalhadas são indispensáveis para garantir a execução do objeto e não restringem indevidamente a competição. Ex: 'A exigência é necessária para assegurar que a contratada possua a expertise mínima para lidar com a complexidade do ambiente tecnológico do TSE.'" },
	
	c8_5_tem_amostras: { guidance: "Informe se será exigida a apresentação de amostras ou a realização de prova de conceito durante a licitação para avaliar a qualidade do produto/serviço. É útil para objetos em que a especificação no papel não é suficiente." },
	
	c8_5_1_justificativa_amostras: { guidance: "Justifique a necessidade da amostra/prova de conceito e defina critérios objetivos de avaliação que serão usados para aprová-las ou reprová-las." },
	
	c8_6_tem_vistoria: { guidance: "Informe se os licitantes deverão realizar uma vistoria prévia no local de execução dos serviços. A regra é que seja facultativa, e a obrigatoriedade deve ser muito bem fundamentada." },
	
	c8_6_1_justificativa_vistoria: { guidance: "Justifique a necessidade da vistoria. A regra é que ela seja facultativa. A obrigatoriedade deve ser muito bem fundamentada." },
	
	c8_7_tem_confidencialidade: { guidance: "Informe se, devido à natureza do objeto, será exigida a assinatura de termos de confidencialidade pela contratada e seus empregados. É essencial para contratos que envolvem acesso a informações sensíveis ou estratégicas." },
	
	c8_7_1_justificativa_confidencialidade: { guidance: "Justifique a necessidade dos termos, considerando o tipo de informação que será acessada pela contratada (dados sigilosos, estratégicos, etc.)." },
	
	c8_8_permite_subcontratacao: { guidance: "Informe se será permitida a subcontratação de parte do objeto. A subcontratação da totalidade ou da parcela principal é vedada. Permitir pode ampliar a competitividade." },
	
	c8_8_1_justificativa_subcontratacao: { guidance: "Se permitida, justifique e defina qual parte do objeto poderá ser subcontratada e quais os limites." },
	
	c8_9_permite_consorcio: { guidance: "Informe se será permitida a participação de empresas em consórcio. A regra é permitir, pois amplia a competição. A vedação deve ser justificada." },
	
	c8_9_1_justificativa_proibicao_consorcio: { guidance: "Se a formação de consórcio for proibida, apresente uma justificativa técnica robusta para essa restrição." },
	
	c8_9_2_tem_limite_consorcio: { guidance: "Se consórcios forem permitidos, informe se haverá um limite no número de empresas consorciadas. A imposição de limite também deve ser justificada." },
	
	c8_9_2_1_quantidade_maxima: { guidance: "Defina o número máximo de empresas que podem compor um consórcio." },
	
	c8_9_2_2_justificativa_limite: { guidance: "Justifique tecnicamente o motivo de impor um limite ao número de empresas consorciadas." },
	
	c8_10_permite_cooperativas: { guidance: "Informe se será permitida a participação de cooperativas. A vedação só é possível em casos específicos, como quando o serviço a ser prestado gera uma relação de subordinação, o que deve ser justificado." },
	
	c8_10_1_justificativa_proibicao_cooperativas: { guidance: "Se for vedada a participação de cooperativas, justifique com base no art. 16 da Lei 14.133/2021 e na jurisprudência do TCU." },
	
	c8_11_permite_estrangeiras: { guidance: "Informe se empresas estrangeiras poderão participar da licitação. A regra geral é permitir, salvo em casos que afetem a segurança nacional ou haja legislação específica." },
	
	c8_11_1_justificativa_proibicao_estrangeiras: { guidance: "Se a participação de estrangeiras for vedada, justifique os motivos (ex: segurança nacional, objeto restrito a empresas nacionais por lei)." },
	
	c8_11_2_tem_margem_preferencia: { guidance: "Se estrangeiras puderem participar, informe se será aplicada a margem de preferência para produtos e serviços nacionais, conforme previsto no art. 26 da Lei 14.133/2021." },
	
	c8_11_2_1_detalhe_margem: { guidance: "Detalhe como a margem de preferência será calculada e aplicada, seguindo os decretos regulamentadores." },
	
	c8_12_permite_pessoa_fisica: { guidance: "Informe se será permitida a participação de pessoas físicas (autônomos) na licitação. Isso depende da compatibilidade com o objeto e da necessidade de estrutura empresarial." },
	
	c8_12_1_justificativa_proibicao_pessoa_fisica: { guidance: "Se for vedada, justifique por que o objeto exige a estrutura de uma pessoa jurídica (ex: necessidade de emissão de nota fiscal de serviço, complexidade, etc.)." },
	
	// Capítulo 9: Registro de Preços
	
	c9_1_permite_quantitativo_inferior: { guidance: "Informe se o licitante poderá ofertar uma quantidade menor do que a máxima prevista no edital. Isso pode aumentar a competitividade, permitindo que empresas menores participem do certame." },
	
	c9_1_1_justificativa_quantitativo_inferior: { guidance: "Justifique por que permitir a oferta de quantitativo inferior é vantajoso para a Administração." },
	
	c9_2_permite_precos_diferentes: { guidance: "Informe se será permitido registrar preços diferentes para o mesmo item. Isso é útil quando há custos variáveis, como frete para diferentes locais de entrega." },
	
	c9_2_1_justificativa_precos_diferentes: { guidance: "Justifique a necessidade de preços diferentes, demonstrando que há variação de custo para o fornecedor (ex: frete para diferentes regiões)." },
	
	c9_3_permite_mais_de_um_fornecedor: { guidance: "Informe se será possível registrar mais de um fornecedor para o mesmo item, formando um cadastro de reserva. Isso é útil para evitar desabastecimento caso o primeiro colocado falhe." },
	
	c9_3_1_justificativa_mais_de_um_fornecedor: { guidance: "Justifique por que ter múltiplos fornecedores é vantajoso (ex: evitar desabastecimento, garantir entregas rápidas)." },
	
	c9_4_permite_adesao_futura: { guidance: "Informe se outros órgãos (não participantes da licitação, os 'caronas') poderão aderir à Ata de Registro de Preços. A permissão deve ser justificada e quantificada." },
	
	c9_4_1_justificativa_adesao_futura: { guidance: "Justifique a permissão de adesão e estime a quantidade que poderá ser utilizada pelos 'caronas', respeitando os limites do Decreto nº 11.462/2023." },
	
	c9_5_permite_prorrogacao: { guidance: "Informe se a Ata de Registro de Preços poderá ser prorrogada por mais um ano (vigência total de 2 anos), desde que a pesquisa de preços demonstre que continua vantajosa." },
	
	c9_5_1_renova_quantidades: { guidance: "Informe se, em caso de prorrogação da Ata, os quantitativos totais serão renovados (restaurados ao valor original). Isso é comum para serviços de natureza contínua registrados em Ata." },
	
	c9_5_1_1_justificativa_renovacao: { guidance: "Justifique a necessidade de renovar as quantidades registradas, demonstrando a vantajosidade da medida (ex: para serviços de natureza contínua cuja demanda se mantém)." },
	
	// Padrão
	
	default: { guidance: "Não foi encontrada uma orientação específica para este campo. Por favor, preencha-o com base no título do campo e nos normativos aplicáveis." }
};

// Orientação específica para campos dinâmicos
const dynamicFieldPrompts = {
    
	// Capítulo 2: Soluções de Mercado
    
	solucao_a_descricao_sucinta: { guidance: "Dê um título claro e objetivo para a solução de mercado que está sendo analisada. Ex: 'Plataforma de Videoconferência Corporativa', 'Aquisição de Notebooks Padrão', 'Serviço de Limpeza e Conservação Predial'." },
    
	solucao_b_indicacao_servicos_materiais: { guidance: "Descreva de forma resumida o que compõe esta solução. Ex: 'Licenças de software para 500 usuários, suporte técnico 8x5, serviço de instalação e configuração inicial.'" },
    
	solucao_c_potenciais_fornecedores: { guidance: "Indique nomes de empresas, fabricantes ou fornecedores conhecidos que oferecem esta solução no mercado." },
    
	solucao_d_orgaos_similares: { guidance: "Liste outros órgãos públicos (se conhecidos) que já contrataram uma solução similar. Isso é útil para a pesquisa de preços. Ex: 'STJ, CNJ, TRF-1.'" },
    
	solucao_e_analise_contratos: { guidance: "Se você encontrou contratos de órgãos similares, analise-os brevemente. O que pode ser aproveitado? Quais os pontos de atenção? Ex: 'O contrato do STJ prevê um SLA de 4 horas para incidentes críticos, o que parece adequado.'" },
    
	solucao_f_servicos_materiais_complementares: { guidance: "Identifique o que esta solução NÃO inclui e que pode ser necessário contratar separadamente. Ex: 'A solução não inclui o serviço de migração de dados da plataforma antiga.'" },
    
	solucao_g_infra_recursos_ti: { guidance: "Descreva os pré-requisitos de infraestrutura de TI para que esta solução funcione. Ex: 'Requer links de internet com no mínimo 100Mbps e estações de trabalho com 8GB de RAM.'" },
    
	solucao_h_custos_estimados: { guidance: "Apresente uma estimativa de custo para esta solução, mesmo que preliminar. Ex: 'Custo estimado de R$ 200 por licença/mês, com base em cotações informais.'" },
    
	solucao_i_vantagens: { guidance: "Liste os pontos fortes desta solução em comparação com as outras. Ex: 'Interface amigável, forte integração com outras ferramentas já utilizadas pelo TSE, boa reputação no mercado.'" },
    
	solucao_j_desvantagens: { guidance: "Liste os pontos fracos ou os riscos associados a esta solução. Ex: 'Custo mais elevado que as concorrentes, dependência de um único fornecedor, suporte técnico apenas em inglês.'" },

    // Capítulo 5: Contratações Anteriores
    
	contratacao_contrato_ne: { guidance: "Informe o número do contrato ou da nota de empenho da contratação anterior que atendia a esta mesma necessidade." },
    
	contratacao_processo_sei: { guidance: "Insira o número do processo SEI da contratação anterior." },
    
	contratacao_fase_planejamento: { guidance: "Descreva lições aprendidas durante o planejamento da contratação anterior. Houve recomendações importantes da área técnica, jurídica ou de controle que devem ser consideradas agora?" },
    
	contratacao_fase_externa: { guidance: "Descreva o que aconteceu na fase de licitação da contratação anterior. Houve muitos questionamentos, impugnações ou recursos? Isso pode indicar que o edital precisa ser mais claro desta vez." },
    
	contratacao_dificuldades_execucao: { guidance: "Relate os problemas ocorridos durante a execução do contrato anterior. A empresa entregou no prazo? A qualidade foi a esperada? Houve problemas de comunicação? Essas informações são valiosas para mitigar riscos no novo contrato." },

    // Capítulo 6: Análise dos Riscos
    
	risco_identificacao: { guidance: "Descreva o risco de forma clara. Um risco é um evento futuro e incerto que, caso ocorra, pode impactar negativamente os objetivos da contratação. Ex: 'Atraso na entrega dos equipamentos pela contratada.'" },
    
	risco_danos_possiveis: { guidance: "Detalhe as consequências negativas caso o risco se concretize. O que de ruim acontece? Ex: 'Paralisação de serviços essenciais da unidade, prejuízo à imagem do Tribunal, necessidade de compra emergencial mais cara.'" },
    
	risco_probabilidade: { guidance: "Classifique a chance de o risco ocorrer como 'Baixa', 'Média' ou 'Alta', com base em experiências passadas, complexidade do objeto e condições de mercado." },
    
	risco_impacto: { guidance: "Classifique o tamanho do prejuízo caso o risco ocorra como 'Baixo', 'Médio' ou 'Alto'. Leve em conta os danos financeiros, operacionais e de imagem." },
    
	risco_acoes_preventivas: { guidance: "Descreva as medidas que serão tomadas ANTES que o risco ocorra para reduzir sua probabilidade. Ex: 'Exigir um cronograma detalhado de entregas no edital e realizar reuniões de acompanhamento quinzenais.'" },
    
	risco_acoes_contingencia: { guidance: "Descreva o 'plano B'. Se o risco se materializar, o que será feito para mitigar os danos? Ex: 'Notificar formalmente a empresa para aplicação de multa contratual e acionar o segundo colocado do certame, se houver.'" },

    // Anexos
    
	anexo_titulo: { guidance: "Dê um título claro e descritivo para o documento que será anexado ao processo SEI. Ex: 'Pesquisa de Preços - Fornecedor A', 'Estudo de Viabilidade Técnica'." },
    
	anexo_capitulo_relacionado: { guidance: "Selecione o capítulo do ETP que este anexo ajuda a fundamentar. Por exemplo, uma pesquisa de preços se relaciona com o Capítulo 4." },
    
	anexo_itens_relacionados_container: { guidance: "Selecione os itens específicos dentro do capítulo que são diretamente suportados por este anexo." },
    
	anexo_numero_sei: { guidance: "Informe o número do documento gerado no SEI que corresponde a este anexo. Isso cria um vínculo formal entre o ETP e seus documentos de suporte." }
};