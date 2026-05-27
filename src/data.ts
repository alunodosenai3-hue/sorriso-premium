/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FAQItem, Testimonial, TechBenefit, Treatment, PortfolioItem } from './types';

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 1,
    question: "Os implantes dentários doem para ser colocados?",
    answer: "Não. Com o uso de anestesia de última geração combinada com a nossa técnica de Sedação VIP Consciente, o paciente entra em um estado de profundo relaxamento e não sente dor durante todo o procedimento. O pós-operatório é super tranquilo acompanhado por medicações preventivas."
  },
  {
    id: 2,
    question: "O que é a Cirurgia Guiada por Computador e por que ela é mais rápida?",
    answer: "Trata-se de uma tecnologia revolucionária. Planejamos a posição exata do seu implante em um software 3D a partir da sua tomografia computadorizada. No dia do procedimento, usamos uma guia cirúrgica sob medida. Não há necessidade de cortes de bisturi amplos para expor o osso e nem de pontos tradicionais pesados. Por isso a cicatrização é até 3x mais rápida!"
  },
  {
    id: 3,
    question: "Qual é o prazo de recuperação total de um implante de alta precisão?",
    answer: "Graças ao planejamento digital e técnica minimamente invasiva, a maioria dos nossos pacientes volta às atividades normais de escritório em até 24 a 48 horas. O dente definitivo (coroa) é acoplado assim que ocorre a osseointegração acelerada, que em nossos casos com titânio premium é reduzida para poucas semanas."
  },
  {
    id: 4,
    question: "As lentes de contato de porcelana desgastam meus dentes naturais?",
    answer: "Não. Nossas lentes de contato ultra-finas em porcelana premium exigem preparação mínima. Em muitos casos, fazemos a aplicação com absolutamente zero desgaste da sua estrutura dentária natural. Preservamos a saúde e o dente original ao máximo enquanto transformamos a cor e o formato."
  },
  {
    id: 5,
    question: "Como funciona o Aparelho Invisível Invisalign e qual a vantagem?",
    answer: "O Invisalign utiliza uma sequência de alinhadores plásticos transparentes, removíveis e feitos sob medida por escaneamento em 3D. Eles posicionam os dentes exercendo a força certa no lugar certo. A vantagem é ser 100% invisível no sorriso comercial, fácil de higienizar e tratar até 2x mais rápido que aparelhos de metal."
  },
  {
    id: 6,
    question: "Existe alguma garantia no resultado ou no tratamento e cirurgia?",
    answer: "Oferecemos tecnologia cirúrgica de ponta e materiais biocompatíveis das melhores fornecedoras globais (Suíça e Alemanha). Nossa taxa histórica de sucesso científico em implantações supera os 98.7%. Caso ocorra rejeição biológica rara do titânio, nossa garantia assegura a recolocação acompanhada de suporte total."
  },
  {
    id: 7,
    question: "Como consigo acessar as Condições Especiais de Lançamento?",
    answer: "Oferecemos pacotes diferenciados de escaneamento digital integral para quem tomar a atitude de iniciar o tratamento agora. Para acessar esses benefícios imperdíveis, clique nos botões de chamada WhatsApp instalados na página. A nossa equipe de consultoras guiará seus passos em tempo real."
  },
  {
    id: 8,
    question: "Tudo na consulta de avaliação é feito em até 24 horas?",
    answer: "Sim! Com a velocidade e flexibilidade do nosso fluxo digital integrado, você agenda sua visita e realizamos a Avaliação Digital Completa em até 24 horas. Já apresentamos no mesmo dia o seu planejamento cirúrgico tridimensional e de investimentos."
  },
  {
    id: 9,
    question: "A clínica aceita convênios ou financiamento estendido?",
    answer: "Trabalhamos com sistema de reembolso livre de convênios, fornecendo todos os laudos necessários para devolução bancária direta. Além disso, oferecemos condições exclusivas de parcelamento de lançamento em cartão de crédito, boletos estruturados e desconto especial para pagamentos à vista via Pix."
  },
  {
    id: 10,
    question: "A clínica possui registro médico de conformidade e segurança?",
    answer: "Sim, somos o Sorriso Premium Centro Odontológico credenciado, com equipe de cirurgiões-dentistas filiados e ativos aos Conselhos de Odontologia de São Paulo. Nosso espaço atende com rigor cirúrgico máximo as regulamentações hospitalares e laboratoriais de biossegurança vigentes no país."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Adriana Souza",
    role: "Empresária - São Paulo",
    text: "Eu tinha muito pavor de dentista por traumas passados. Fazer meus implantes com a sedação VIP e cirurgia guiada no Sorriso Premium mudou minha vida! Não senti literalmente nada de dor e no dia seguinte já estava trabalhando com dentes impecáveis.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    verified: true
  },
  {
    id: 2,
    name: "Roberto Camargo",
    role: "Engenheiro de Sistemas",
    text: "O escaneamento 3D salvou meu sorriso. O planejamento por computador foi tão perfeito que o implante se encaixou como uma engrenagem de precisão micrométrica. A recuperação rápida foi real, voltei a sorrir com dignidade em tempo recorde.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    verified: true
  },
  {
    id: 3,
    name: "Mariana Guimarães",
    role: "Designer Gráfica",
    text: "Coloquei as lentes de contato de porcelana premium e o resultado ficou inacreditável de bonito. O sorriso novo é extremamente natural, branco de forma elegante e a simetria está perfeita. Minha autoestima profissional disparou de vez!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    verified: true
  },
  {
    id: 4,
    name: "Dr. Carlos Mendes",
    role: "Advigator / Advogado Sênior",
    text: "Atendimento executivo de altíssimo padrão. Fiz toda a minha avaliação inicial digital estruturada e em menos de 24 horas já tinham montado meu cronograma de Invisalign combinado com implante guiado. Conforto cirúrgico formidável.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    verified: true
  },
  {
    id: 5,
    name: "Luciana Albuquerque",
    role: "Arquiteta e Urbanista",
    text: "A tecnologia deles é incrível. Não precisa de massa para moldagem, o scanner faz tudo em segundos na tela! As facetas encaixaram com precisão absurda. Fazer tratamento aqui é ter a certeza de investir na melhor clínica.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
    verified: true
  },
  {
    id: 6,
    name: "Fernando Cruz",
    role: "Diretor Comercial",
    text: "Estética dental e tecnologia de alta performance. Eu estava reticente sobre a dor do pino de titânio, mas a cirurgia guiada por tomografia foi indolor. No pós-operatório nem precisei tomar analgésicos fortes. Nota dez para a equipe premium.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150",
    verified: true
  }
];

export const TECH_BENEFITS: TechBenefit[] = [
  {
    id: 1,
    title: "Escaneamento 3D Digital",
    description: "Sem moldes de massa desconfortáveis. Mapeamos toda a sua boca digitalmente em menos de 3 minutos, projetando dentes perfeitos.",
    iconName: "ScanFace"
  },
  {
    id: 2,
    title: "Cirurgia Guiada por Computador",
    description: "Sem incisões desnecessárias. Planejamos a posição perfeita no computador de forma milimétrica, resultando em recuperação 3x mais célere.",
    iconName: "Cpu"
  },
  {
    id: 3,
    title: "Sedação VIP Consciente",
    description: "Esqueça o pânico e o barulho do motorzinho. Um protocolo médico humanizado garante relaxamento psicológico do começo ao fim do procedimento.",
    iconName: "Sparkle"
  }
];

export const TREATMENTS: Treatment[] = [
  {
    id: 1,
    title: "Implantes Dentários Premium",
    description: "Substituição dentária imediata com pinos de titânio de rápida osseointegração e coroas que imitam o dente natural perfeitamente.",
    iconName: "Activity"
  },
  {
    id: 2,
    title: "Lentes de Porcelana Ultra-Finas",
    description: "Correção rápida e sob medida de formato, alinhamento e tons de branco para um sorriso de celebridade extremamente durável.",
    iconName: "Sparkles"
  },
  {
    id: 3,
    title: "Invisalign Alinhadores Invisíveis",
    description: "Ortodontia estética 100% transparente e confortável para dentes milimetricamente alinhados sem o uso de brackets metálicos.",
    iconName: "Smile"
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 1,
    category: "Implantes Guiados",
    title: "Reabilitação Oral Completa",
    imgUrl: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600",
    caption: "Tecnologia cirúrgica guiada com carga imediata de coroa."
  },
  {
    id: 2,
    category: "Lentes de Contato",
    title: "Facetas Dental Premium",
    imgUrl: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=600",
    caption: "Lentes ultra-finas em porcelana com tonalidade natural brilhante."
  },
  {
    id: 3,
    category: "Consultórios Modernos",
    title: "Clínica Integrada Digital",
    imgUrl: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600",
    caption: "Sala clínica premium para diagnósticos computadorizados e exames 3D."
  },
  {
    id: 4,
    category: "Tecnologia Científica",
    title: "Sistemas Digitais Odontológicos",
    imgUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600",
    caption: "Planejamento com scanner e inteligência artificial de encaixes."
  },
  {
    id: 5,
    category: "Cirurgiado 3D",
    title: "Scanner Intraoral de Alta Definição",
    imgUrl: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=600",
    caption: "Estruturação virtual de ossos bucais para exatidão cirúrgica."
  },
  {
    id: 6,
    category: "Sorrisos Saudáveis",
    title: "Estética Transformadora",
    imgUrl: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600",
    caption: "Satisfação funcional e estética que devolveu a autoconfiança de sorrir."
  }
];
