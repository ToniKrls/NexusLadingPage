export interface LegalListItem {
  label?: string
  text: string
}

export type LegalBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: LegalListItem[] }

export interface LegalSubsection {
  id: string
  number: string
  title: string
  blocks: LegalBlock[]
}

export interface LegalSection {
  id: string
  number: string
  title: string
  blocks?: LegalBlock[]
  subsections?: LegalSubsection[]
}

export interface LegalDocument {
  brandLabel: string
  title: string
  version: string
  elaboratedAt: string
  effectiveDate: string
  sections: LegalSection[]
}

export const TERMS_DOCUMENT: LegalDocument = {
  brandLabel: 'NEXUS COMERCIAL',
  title: 'Termos de Uso e Contratação',
  version: 'Minuta para revisão — versão 1.0',
  elaboratedAt: 'Elaborada em 18 de dezembro de 2026.',
  effectiveDate: 'Vigência: 18/12/2026',
  sections: [
    {
      id: 'secao-1',
      number: '1',
      title: 'IDENTIFICAÇÃO E OBJETO',
      blocks: [
        {
          type: 'paragraph',
          text: 'O Nexus Comercial é uma plataforma de gestão comercial destinada a lojas de eletrônicos, estabelecimentos que comercializam aparelhos novos ou seminovos e assistências técnicas.',
        },
        {
          type: 'paragraph',
          text: 'A plataforma é disponibilizada sob a identificação comercial AGR.',
        },
        {
          type: 'paragraph',
          text: 'Contato comercial: busines.agr.s@gmail.com.',
        },
        {
          type: 'paragraph',
          text: 'Suporte: WhatsApp acessível pelo botão “Falar com o suporte” no sistema.',
        },
        {
          type: 'paragraph',
          text: 'Estes Termos disciplinam o cadastro, acesso, utilização e contratação dos serviços do Nexus Comercial. A Política de Privacidade complementa este documento quanto ao tratamento de dados pessoais.',
        },
      ],
    },
    {
      id: 'secao-2',
      number: '2',
      title: 'CADASTRO E ACEITAÇÃO',
      blocks: [
        {
          type: 'paragraph',
          text: 'A contratação deve ser feita por pessoa capaz e autorizada a representar o estabelecimento. O contratante deve fornecer informações corretas e atualizadas e indicar os usuários que poderão acessar sua conta.',
        },
        {
          type: 'paragraph',
          text: 'Antes da contratação, o contratante deverá ter acesso às condições do plano, aos preços e a estes Termos. Ao manifestar expressamente sua concordância e confirmar a contratação, aceita as condições aplicáveis. O recebimento da aceitação deverá ser confirmado e os Termos disponibilizados em formato que permita sua conservação.',
        },
        {
          type: 'paragraph',
          text: 'Cada usuário deve proteger suas credenciais, evitando compartilhamento indevido, e comunicar ao suporte perda, suspeita de comprometimento ou acesso não autorizado. O contratante é responsável pela administração das permissões de seus colaboradores e pela retirada de acessos que deixarem de ser necessários.',
        },
      ],
    },
    {
      id: 'secao-3',
      number: '3',
      title: 'SERVIÇOS E PLANOS',
      blocks: [
        {
          type: 'paragraph',
          text: 'Conforme os módulos habilitados, o Nexus Comercial oferece recursos de avaliação de aparelhos, gestão comercial, estoque por IMEI, ponto de venda, controle financeiro, ordens de serviço, relatórios, cadastro e gestão de lojas e usuários, entre outras funções informadas na oferta.',
        },
        {
          type: 'paragraph',
          text: 'Os planos mensais de tabela são:',
        },
        {
          type: 'list',
          items: [
            { text: 'Individual (1 módulo): R$ 49,90.' },
            { text: 'Duplo (2 módulos): R$ 79,90.' },
            { text: 'Completo (3 módulos): R$ 99,90.' },
          ],
        },
        {
          type: 'paragraph',
          text: 'Os módulos efetivamente disponibilizados, as condições especiais e o preço contratado são os apresentados ao cliente na proposta ou no momento da contratação. Não há taxa de instalação ou de adesão.',
        },
        {
          type: 'paragraph',
          text: 'Para lojas adicionais vinculadas ao mesmo CNPJ, a primeira loja adicional é isenta de cobrança adicional. A partir da segunda loja adicional, o valor de tabela é R$ 30,00 mensais por loja, salvo condição comercial negociada.',
        },
        {
          type: 'paragraph',
          text: 'A troca de plano pode ser realizada no checkout antes do primeiro pagamento. Após a contratação, mudanças de plano devem ser solicitadas ao suporte, sujeitas à confirmação das novas condições.',
        },
        {
          type: 'paragraph',
          text: 'A modalidade anual somente será aplicável quando efetivamente disponibilizada e aceita pelo contratante, mediante condições específicas informadas previamente.',
        },
      ],
    },
    {
      id: 'secao-4',
      number: '4',
      title: 'PERÍODO DE TESTE GRATUITO',
      blocks: [
        {
          type: 'paragraph',
          text: 'Novas lojas podem usufruir de 7 dias de teste gratuito, com os módulos definidos na criação da conta. O Nexus Comercial poderá estender o teste por período específico entre 1 e 90 dias, mediante comunicação ao cliente.',
        },
        {
          type: 'paragraph',
          text: 'Ao término do teste, se não houver contratação, o acesso aos módulos será bloqueado. O teste não implica cobrança automática sem a contratação e a manifestação de vontade do cliente.',
        },
      ],
    },
    {
      id: 'secao-5',
      number: '5',
      title: 'COBRANÇA E PAGAMENTO',
      blocks: [
        {
          type: 'paragraph',
          text: 'A assinatura mensal é renovada automaticamente, mediante geração de uma nova fatura recorrente pelo Asaas. Os vencimentos são definidos para o dia 10 ou 20, conforme informado ao contratante. A geração automática de faturas não significa, por si só, débito automático.',
        },
        {
          type: 'paragraph',
          text: 'As formas de pagamento disponibilizadas na fatura são Pix, cartão de crédito ou boleto bancário, conforme a disponibilidade do processador de pagamentos.',
        },
        {
          type: 'paragraph',
          text: 'Após a contratação ao término do teste, a primeira cobrança será proporcional ao período até o primeiro vencimento (pró-rata), observado o valor mínimo de R$ 5,00. As cobranças posteriores seguem o valor mensal contratado.',
        },
        {
          type: 'paragraph',
          text: 'Os valores poderão ser reajustados anualmente, mediante comunicação prévia das novas condições, respeitados o contrato, a legislação aplicável e o direito de cancelamento.',
        },
      ],
    },
    {
      id: 'secao-6',
      number: '6',
      title: 'ATRASO E SUSPENSÃO',
      blocks: [
        {
          type: 'paragraph',
          text: 'O acesso aos módulos será mantido durante o período de tolerância por inadimplência. Ao atingir 7 dias de atraso, os módulos poderão ser bloqueados até a regularização do pagamento.',
        },
        {
          type: 'paragraph',
          text: 'O bloqueio por atraso não equivale ao cancelamento da assinatura nem à eliminação imediata de dados. A regularização de assinatura apenas suspensa por atraso permite o restabelecimento do acesso após a confirmação do pagamento. Se a assinatura já tiver sido cancelada, a reativação depende de contato com o suporte.',
        },
      ],
    },
    {
      id: 'secao-7',
      number: '7',
      title: 'CANCELAMENTO',
      blocks: [
        {
          type: 'paragraph',
          text: 'O contratante pode solicitar o cancelamento ao suporte pelo WhatsApp ou pelo e-mail comercial, inclusive quando não conseguir acessar o sistema.',
        },
        {
          type: 'paragraph',
          text: 'Na solicitação, serão identificados o plano, a data efetiva de encerramento e os valores eventualmente devidos, de acordo com o período de uso. As modalidades de encerramento previstas são:',
        },
        {
          type: 'list',
          items: [
            {
              text: 'Manutenção do acesso até o final do período mensal já contratado, sem renovação posterior.',
            },
            {
              text: 'Encerramento antecipado, com cobrança proporcional ao período efetivamente utilizado, conforme apuração e acerto financeiro das partes.',
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'O cancelamento deve impedir a geração de novas cobranças relativas a períodos posteriores ao encerramento. Uma assinatura cancelada não é reativada automaticamente por novo pagamento.',
        },
      ],
    },
    {
      id: 'secao-8',
      number: '8',
      title: 'REEMBOLSOS E COBRANÇAS INDEVIDAS',
      blocks: [
        {
          type: 'paragraph',
          text: 'O Nexus Comercial disponibiliza período gratuito para avaliação do sistema. Como regra comercial, não oferece devolução por mera desistência fora das hipóteses legais ou contratuais aplicáveis, sem prejuízo do acerto proporcional previsto na seção de cancelamento.',
        },
        {
          type: 'paragraph',
          text: 'Quando aplicável o direito de arrependimento previsto no Código de Defesa do Consumidor, o consumidor poderá exercê-lo no prazo legal de 7 dias da contratação a distância, observados os requisitos legais, com restituição dos valores devidos. O teste gratuito não substitui esse direito.',
        },
        {
          type: 'paragraph',
          text: 'Em caso de pagamento duplicado comprovado, a plataforma poderá oferecer crédito equivalente ao valor pago em excesso para compensar cobrança subsequente, mediante concordância do contratante. Isso não afasta o direito à restituição quando cabível, inclusive nas situações previstas em lei.',
        },
        {
          type: 'paragraph',
          text: 'Em caso de indisponibilidade ou falha em funcionalidade contratada, o contratante poderá solicitar análise e correção ao suporte. Serão preservados os direitos de abatimento, restituição ou demais medidas quando legalmente cabíveis.',
        },
        {
          type: 'paragraph',
          text: 'Os pedidos de cancelamento e reembolso poderão ser encaminhados pelo WhatsApp de suporte ou pelo e-mail busines.agr.s@gmail.com.',
        },
      ],
    },
    {
      id: 'secao-9',
      number: '9',
      title: 'USO AUTORIZADO E RESPONSABILIDADES DO CONTRATANTE',
      blocks: [
        {
          type: 'paragraph',
          text: 'O contratante recebe uma autorização limitada, não exclusiva e não transferível para utilizar os módulos durante a vigência da assinatura, de acordo com os usuários, lojas e condições contratados.',
        },
        {
          type: 'paragraph',
          text: 'É proibido utilizar o sistema para atividades ilícitas, fraudes, registro intencional de informações falsas, comercialização de aparelhos de origem ilícita, violação de direitos de terceiros, acesso a contas de outras lojas, comprometimento da segurança ou distribuição não autorizada do software.',
        },
        {
          type: 'paragraph',
          text: 'O estabelecimento é responsável pelas decisões comerciais, avaliação e procedência dos aparelhos, conferência de valores e documentos, registros fiscais, autorizações de uso de dados pessoais, gestão de colaboradores e obrigações legais próprias. O Nexus fornece ferramentas de apoio e não substitui a verificação de informações pelo lojista nem a orientação contábil, jurídica ou técnica especializada.',
        },
        {
          type: 'paragraph',
          text: 'Na utilização de recursos fiscais, o estabelecimento deverá fornecer informações corretas e manter válidos seus certificados, credenciais e demais autorizações necessárias. A emissão depende da disponibilidade e das regras dos serviços fiscais aplicáveis.',
        },
      ],
    },
    {
      id: 'secao-10',
      number: '10',
      title: 'DISPONIBILIDADE, ATUALIZAÇÕES E SUPORTE',
      blocks: [
        {
          type: 'paragraph',
          text: 'A plataforma poderá receber ajustes, melhorias, correções e manutenções. Interrupções podem ocorrer por manutenção, problemas de conectividade ou indisponibilidade de serviços externos. O Nexus deverá atuar para corrigir falhas sob sua responsabilidade e preservar as funções essenciais contratadas, sem afastar obrigações legais.',
        },
        {
          type: 'paragraph',
          text: 'Não é estabelecida neste documento garantia específica de disponibilidade percentual (SLA).',
        },
        {
          type: 'paragraph',
          text: 'O suporte humano é oferecido de segunda a sexta-feira, das 9h às 19h [CONFIRMAR FUSO HORÁRIO E FERIADOS], pelo botão “Falar com o suporte” que direciona ao WhatsApp. Demandas também podem ser encaminhadas ao e-mail comercial. Serão observados os prazos legais aplicáveis para atendimento e resposta, inclusive os relativos à contratação eletrônica.',
        },
      ],
    },
    {
      id: 'secao-11',
      number: '11',
      title: 'DADOS, SEGURANÇA E ENCERRAMENTO',
      blocks: [
        {
          type: 'paragraph',
          text: 'Os dados cadastrados pelo estabelecimento serão tratados conforme a Política de Privacidade, as instruções lícitas do contratante e as obrigações legais aplicáveis. Não se transfere ao Nexus a titularidade sobre os registros comerciais do estabelecimento.',
        },
        {
          type: 'paragraph',
          text: 'O contratante deverá controlar o acesso a informações pessoais e solicitar ao suporte, quando necessário, orientação sobre cópia, devolução ou exclusão de seus dados, especialmente antes do encerramento da assinatura.',
        },
      ],
    },
    {
      id: 'secao-12',
      number: '12',
      title: 'PROPRIEDADE INTELECTUAL',
      blocks: [
        {
          type: 'paragraph',
          text: 'O nome, marca, software, interfaces e demais elementos próprios do Nexus Comercial são protegidos pela legislação aplicável. A contratação não transfere direitos de propriedade intelectual sobre a plataforma. O contratante mantém seus direitos sobre suas marcas, documentos e informações inseridas, autorizando apenas o tratamento necessário à prestação do serviço e às obrigações legais.',
        },
      ],
    },
    {
      id: 'secao-13',
      number: '13',
      title: 'RESPONSABILIDADE E ALTERAÇÕES',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cada parte responderá por suas próprias condutas e pelo descumprimento de obrigações que lhe competem, nos limites permitidos pela legislação. Nenhuma disposição destes Termos exclui responsabilidade que a lei considere obrigatória.',
        },
        {
          type: 'paragraph',
          text: 'Alterações relevantes nestes Termos ou nas condições comerciais deverão ser informadas previamente, e terão aplicação prospectiva, respeitados direitos já adquiridos e a legislação aplicável. Quando necessário, será solicitado novo aceite.',
        },
      ],
    },
    {
      id: 'secao-14',
      number: '14',
      title: 'LEGISLAÇÃO E CONTATO',
      blocks: [
        {
          type: 'paragraph',
          text: 'Aplica-se a legislação brasileira, inclusive a Lei Geral de Proteção de Dados Pessoais e, quando caracterizada relação de consumo, o Código de Defesa do Consumidor.',
        },
        {
          type: 'paragraph',
          text: 'As partes poderão buscar solução amigável pelo suporte, sem limitar o acesso aos órgãos de proteção competentes ou ao Poder Judiciário. Será observado o foro legalmente competente.',
        },
        {
          type: 'paragraph',
          text: 'E-mail: busines.agr.s@gmail.com.',
        },
        {
          type: 'paragraph',
          text: 'WhatsApp: botão “Falar com o suporte” no sistema.',
        },
      ],
    },
  ],
}

export const PRIVACY_DOCUMENT: LegalDocument = {
  brandLabel: 'NEXUS COMERCIAL',
  title: 'Política de Privacidade e Proteção de Dados',
  version: 'Minuta para revisão — versão 1.0',
  elaboratedAt: 'Elaborada em 18 de dezembro de 2026.',
  effectiveDate: 'Vigência: 18/12/2026',
  sections: [
    {
      id: 'secao-1',
      number: '1',
      title: 'ESCOPO E IDENTIFICAÇÃO',
      blocks: [
        {
          type: 'paragraph',
          text: 'Esta Política explica como os dados pessoais são tratados no contexto do site, da contratação, do atendimento e do uso da plataforma Nexus Comercial, em conformidade com a Lei nº 13.709/2018 (Lei Geral de Proteção de Dados Pessoais — LGPD).',
        },
        {
          type: 'paragraph',
          text: 'A plataforma é disponibilizada sob a identificação comercial AGR.',
        },
        {
          type: 'paragraph',
          text: 'Canal para dúvidas de privacidade e exercício de direitos: busines.agr.s@gmail.com.',
        },
      ],
    },
    {
      id: 'secao-2',
      number: '2',
      title: 'PAPÉIS NO TRATAMENTO DOS DADOS',
      blocks: [
        {
          type: 'paragraph',
          text: 'O Nexus Comercial atua como controlador quando define a finalidade e os meios do tratamento de dados necessários à administração do próprio serviço, como contratação, faturamento, criação e administração de contas, segurança e atendimento.',
        },
        {
          type: 'paragraph',
          text: 'Em regra, a loja contratante atua como controladora dos dados de seus clientes, fornecedores, colaboradores e demais pessoas cadastradas para a gestão do seu negócio. Nessa situação, o Nexus atua como operador, tratando os dados em nome da loja conforme suas instruções lícitas, o contrato e a legislação.',
        },
        {
          type: 'paragraph',
          text: 'A classificação dos papéis depende da finalidade de cada operação. A loja deve prestar às pessoas cadastradas as informações sobre seu próprio tratamento e garantir que possui base legal adequada. O Nexus prestará assistência à loja no atendimento a solicitações relativas aos dados tratados por sua conta, na medida aplicável.',
        },
      ],
    },
    {
      id: 'secao-3',
      number: '3',
      title: 'DADOS TRATADOS E FINALIDADES',
      subsections: [
        {
          id: 'secao-3-1',
          number: '3.1',
          title: 'Clientes das lojas',
          blocks: [
            {
              type: 'list',
              items: [
                {
                  label: 'Nome, CPF, RG, telefone e endereço',
                  text: 'identificação, cadastro, histórico de operações, elaboração de termos de compra e declarações de procedência de aparelhos seminovos.',
                },
                {
                  label: 'Telefone normalizado',
                  text: 'pesquisa, prevenção de cadastros duplicados e abertura de conversas por WhatsApp.',
                },
                {
                  label: 'E-mail, CEP, rua, número, cidade e código IBGE',
                  text: 'cadastro e emissão de documentos fiscais, conforme as exigências aplicáveis à operação.',
                },
                {
                  label: 'IMEI e número de série',
                  text: 'identificação do aparelho, controle de estoque, consulta de restrições quando disponível e apoio à prevenção de fraudes. Quando ligados a uma pessoa identificada ou identificável, esses identificadores são tratados como dados pessoais.',
                },
                {
                  label: 'Registro de autorização para ofertas por WhatsApp',
                  text: 'canal, finalidade, manifestação, versão do texto e identificação de quem registrou o aceite, para comprovar e administrar a autorização.',
                },
              ],
            },
          ],
        },
        {
          id: 'secao-3-2',
          number: '3.2',
          title: 'Funcionários e usuários',
          blocks: [
            {
              type: 'list',
              items: [
                {
                  label: 'Nome, e-mail e login',
                  text: 'cadastro, autenticação, administração da conta e identificação das ações realizadas.',
                },
                {
                  label: 'Senha',
                  text: 'armazenada em formato de hash bcrypt, sem armazenamento da senha original em texto.',
                },
                {
                  label: 'Registros de auditoria',
                  text: 'identificação dos responsáveis por abertura e fechamento de caixa, vendas, avaliações, alteração de senha e outras ações, incluindo usuário, perfil, rota e horário. O registro interno descrito não armazena o IP.',
                },
                {
                  label: 'Token de sessão',
                  text: 'autenticação com validade de 7 dias, conforme a configuração informada da plataforma.',
                },
              ],
            },
          ],
        },
        {
          id: 'secao-3-3',
          number: '3.3',
          title: 'Lojas e fornecedores',
          blocks: [
            {
              type: 'list',
              items: [
                {
                  label: 'Razão social, CNPJ, telefone, endereço e e-mail',
                  text: 'administração cadastral, contato, gestão comercial, faturamento e emissão de documentos fiscais. Dados de empresas que identifiquem pessoas naturais também podem ser dados pessoais.',
                },
                {
                  label: 'Certificado digital A1, senha vinculada ao certificado e CSC',
                  text: 'utilização para emissão de documentos fiscais, quando configurada pela loja. Essas credenciais são armazenadas de forma cifrada (AES-256-GCM), conforme a implementação informada.',
                },
              ],
            },
          ],
        },
        {
          id: 'secao-3-4',
          number: '3.4',
          title: 'Contatos comerciais, pagamentos e suporte',
          blocks: [
            {
              type: 'list',
              items: [
                {
                  label: 'Nome, e-mail e informações voluntariamente fornecidas no contato ou formulário de feedback',
                  text: 'resposta a solicitações, apresentação de planos, suporte e melhoria do atendimento.',
                },
                {
                  label: 'Informações relacionadas à contratação e cobrança',
                  text: 'identificação do contratante, plano, faturas, pagamentos e situação da assinatura, para prestação do serviço e administração financeira.',
                },
                {
                  text: 'Em pagamentos realizados pela fatura, o Asaas realiza o processamento da transação, de acordo com suas condições e política de privacidade. [CONFIRMAR quais dados de pagamento são efetivamente enviados, recebidos e armazenados pelo Nexus, inclusive se há acesso a dados de cartão.]',
                },
              ],
            },
          ],
        },
        {
          id: 'secao-3-5',
          number: '3.5',
          title: 'Informações técnicas',
          blocks: [
            {
              type: 'paragraph',
              text: 'Conforme a implementação informada, o Nexus utiliza temporariamente o endereço IP, em memória, para limitar tentativas de login; esse controle não grava o IP no banco de dados da aplicação. Prestadores de infraestrutura podem tratar registros técnicos de conexão, conforme suas configurações e finalidades.',
            },
          ],
        },
      ],
    },
    {
      id: 'secao-4',
      number: '4',
      title: 'BASES LEGAIS',
      blocks: [
        {
          type: 'paragraph',
          text: 'O tratamento será realizado mediante base legal adequada a cada finalidade, nos termos da LGPD. Para as atividades próprias do Nexus, podem ser aplicáveis a execução de contrato ou de procedimentos solicitados pelo titular, o cumprimento de obrigação legal ou regulatória, o exercício regular de direitos, o legítimo interesse devidamente avaliado para segurança e prevenção de abusos e, quando necessário, o consentimento.',
        },
        {
          type: 'paragraph',
          text: 'No tratamento efetuado em nome da loja, cabe à controladora definir e documentar a base legal apropriada para seus cadastros, operações comerciais, documentos fiscais, registros de trabalhadores e demais atividades.',
        },
        {
          type: 'paragraph',
          text: 'O registro de autorização para ofertas comerciais por WhatsApp permite à loja administrar o consentimento quando utilizado como base legal. A retirada dessa autorização deve ser respeitada e não impede o tratamento necessário a outras finalidades legítimas.',
        },
      ],
    },
    {
      id: 'secao-5',
      number: '5',
      title: 'COMPARTILHAMENTO E PRESTADORES',
      blocks: [
        {
          type: 'paragraph',
          text: 'O compartilhamento de dados deve ser restrito ao necessário à prestação do serviço, à execução das instruções lícitas do estabelecimento e ao cumprimento de obrigações legais. Conforme a infraestrutura informada, os prestadores incluem:',
        },
        {
          type: 'list',
          items: [
            { label: 'Vercel', text: 'hospedagem e disponibilização do front-end.' },
            { label: 'Render', text: 'hospedagem e execução do backend.' },
            { label: 'Neon', text: 'infraestrutura do banco de dados PostgreSQL.' },
            { label: 'Asaas', text: 'emissão de faturas, processamento de pagamentos e informações necessárias à cobrança.' },
            {
              label: 'WhatsApp',
              text: 'canal externo utilizado no atendimento e no contato iniciado por usuários e lojas, sujeito às condições e à política do respectivo serviço.',
            },
            {
              label: 'Serviços fiscais e autoridades competentes',
              text: 'quando necessário à emissão de documentos fiscais, ao cumprimento de exigência legal ou ao exercício regular de direitos.',
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'Quando o usuário seleciona um link para o WhatsApp, ele utiliza um serviço externo, que pode tratar os dados pertinentes à comunicação conforme suas próprias regras.',
        },
      ],
    },
    {
      id: 'secao-6',
      number: '6',
      title: 'TRANSFERÊNCIA INTERNACIONAL',
      blocks: [
        {
          type: 'paragraph',
          text: 'A infraestrutura utilizada pode envolver armazenamento, acesso ou processamento de dados pessoais em outros países. O Render, em particular, disponibiliza regiões de execução fora do Brasil. Não se presume que todos os dados sejam processados exclusivamente em território brasileiro.',
        },
        {
          type: 'paragraph',
          text: 'As transferências internacionais devem observar as hipóteses e salvaguardas previstas na LGPD e na regulamentação da ANPD, conforme a operação e os prestadores envolvidos.',
        },
      ],
    },
    {
      id: 'secao-7',
      number: '7',
      title: 'COOKIES, ARMAZENAMENTO LOCAL E MONITORAMENTO',
      blocks: [
        {
          type: 'paragraph',
          text: 'Conforme a implementação informada do sistema, não são utilizados cookies próprios, ferramentas de publicidade, Google Analytics, Meta Pixel, gerenciadores de tags ou ferramentas de monitoramento de cliques e erros.',
        },
        {
          type: 'paragraph',
          text: 'O sistema utiliza localStorage e sessionStorage do navegador para manter a sessão de acesso, guardar preferências de interface e permitir funcionalidades offline. O armazenamento offline contém uma cópia de informações da loja e, conforme informado, é apagado ao efetuar a saída pelo sistema.',
        },
        {
          type: 'paragraph',
          text: 'Recomenda-se utilizar dispositivos confiáveis, bloquear a tela quando ausente e sair da conta em dispositivos compartilhados. A limpeza manual dos dados do navegador pode interferir na sessão e nas funcionalidades locais.',
        },
      ],
    },
    {
      id: 'secao-8',
      number: '8',
      title: 'SEGURANÇA DA INFORMAÇÃO',
      blocks: [
        {
          type: 'paragraph',
          text: 'A plataforma informou adotar autenticação própria por login e senha, hash bcrypt de senhas, controle de acesso por usuários e permissões, registros de auditoria, limitação de tentativas de autenticação e cifragem de credenciais fiscais.',
        },
        {
          type: 'paragraph',
          text: 'O procedimento de backup informado prevê cópias diárias às 3h (horário de Brasília), com teste de restauração, criptografia AES-256 e conservação por 14 dias. Cópias anteriores a migrações de produção são criptografadas e conservadas por 30 dias.',
        },
        {
          type: 'paragraph',
          text: 'Essas medidas buscam reduzir os riscos de perda, alteração, acesso ou divulgação não autorizada. Nenhuma solução tecnológica garante segurança absoluta. Em caso de incidente envolvendo dados pessoais, o Nexus deverá adotar medidas de contenção e avaliação e cumprir as obrigações de comunicação, conforme seu papel e a legislação aplicável. Quando atuar como operador, deverá informar a loja controladora sem demora injustificada para permitir a adoção das providências necessárias.',
        },
      ],
    },
    {
      id: 'secao-9',
      number: '9',
      title: 'RETENÇÃO, DEVOLUÇÃO E EXCLUSÃO',
      blocks: [
        {
          type: 'paragraph',
          text: 'Os dados devem ser conservados somente enquanto necessários às finalidades de tratamento, à prestação do serviço e ao cumprimento de obrigações legais, regulatórias ou de exercício regular de direitos.',
        },
        {
          type: 'paragraph',
          text: 'A desativação de uma conta, a suspensão por atraso e o cancelamento de uma assinatura não significam necessariamente a eliminação imediata dos dados. A loja poderá solicitar informações ao suporte sobre devolução, exportação ou exclusão de suas informações, observadas as obrigações legais e a natureza do tratamento.',
        },
        {
          type: 'paragraph',
          text: 'Os dados remanescentes em backups serão tratados de acordo com os prazos de retenção informados na seção anterior, com acesso restrito e sem reutilização para finalidades incompatíveis. Eventuais restaurações devem respeitar solicitações de exclusão já efetivadas, quando aplicável.',
        },
      ],
    },
    {
      id: 'secao-10',
      number: '10',
      title: 'DIREITOS DOS TITULARES',
      blocks: [
        {
          type: 'paragraph',
          text: 'Nos termos da LGPD, os titulares podem solicitar ao controlador, conforme a situação:',
        },
        {
          type: 'list',
          items: [
            { text: 'confirmação de tratamento e acesso a seus dados;' },
            { text: 'correção de informações inexatas ou desatualizadas;' },
            { text: 'anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados irregularmente;' },
            { text: 'portabilidade, conforme a regulamentação aplicável;' },
            { text: 'eliminação de dados tratados com consentimento, ressalvadas as hipóteses legais de retenção;' },
            { text: 'informações sobre compartilhamento, possibilidade de negar consentimento e consequências dessa negativa;' },
            { text: 'revogação do consentimento e oposição a tratamento realizado em desconformidade com a lei;' },
            { text: 'revisão de decisões exclusivamente automatizadas que afetem seus interesses, quando aplicável.' },
          ],
        },
        {
          type: 'paragraph',
          text: 'Para dados controlados pelo Nexus, o pedido poderá ser enviado a busines.agr.s@gmail.com. Poderá ser necessária verificação proporcional da identidade e da representação do titular para evitar acesso ou alteração indevidos.',
        },
        {
          type: 'paragraph',
          text: 'Para dados tratados em nome de uma loja, a solicitação deverá ser analisada pela loja controladora. O Nexus poderá orientar o titular e prestar assistência à loja, sem prejudicar os direitos aplicáveis.',
        },
        {
          type: 'paragraph',
          text: 'O titular também poderá recorrer à Autoridade Nacional de Proteção de Dados (ANPD) ou aos demais órgãos competentes, conforme a legislação.',
        },
      ],
    },
    {
      id: 'secao-11',
      number: '11',
      title: 'ALTERAÇÕES E CONTATO',
      blocks: [
        {
          type: 'paragraph',
          text: 'Esta Política poderá ser atualizada para refletir mudanças no sistema, nos prestadores, nas finalidades de tratamento ou nas exigências legais. A versão vigente deverá indicar sua data e alterações relevantes deverão ser comunicadas de forma adequada.',
        },
        {
          type: 'paragraph',
          text: 'O aceite dos Termos de Uso e a ciência desta Política não equivalem a consentimento genérico para todas as finalidades de tratamento. Quando o consentimento for necessário, deverá ser obtido de forma específica e passível de revogação.',
        },
        {
          type: 'paragraph',
          text: 'Dúvidas, solicitações e comunicações de privacidade:\nbusines.agr.s@gmail.com',
        },
      ],
    },
  ],
}
