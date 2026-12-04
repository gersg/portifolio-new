export interface KpiItem {
  value: string;
  label: string;
  detail: string;
}

export interface RadarAxis {
  id: string;
  label: string;
  shortLabel: string;
  evidenceByScenario: Record<string, string>;
}

export interface RadarScenario {
  id: string;
  name: string;
  shortName: string;
  subtitle: string;
  scores: number[];
}

export interface EcosystemCase {
  id: string;
  title: string;
  category: string;
  period: string;
  tagline: string;
  description: string;
  stack: string[];
  accent: 'gold' | 'cyan';
  architecture: {
    problem: string;
    solution: string;
    impact: string;
    layers: {
      stage: string;
      component: string;
      detail: string;
    }[];
  };
}

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  summary: string;
  highlights: string[];
  accent?: 'gold' | 'cyan';
}

export interface StackColumn {
  title: string;
  subtitle: string;
  items: { name: string; note: string }[];
}

export const WHATSAPP_NAV_URL =
  'https://wa.me/5591991836918?text=Ol%C3%A1%20Gerson%2C%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20estrat%C3%A9gia%20e%20solu%C3%A7%C3%B5es%20digitais.';

export const WHATSAPP_FOOTER_URL =
  'https://wa.me/5591992461459?text=Ol%C3%A1%20Gerson%2C%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20estrat%C3%A9gia%20e%20solu%C3%A7%C3%B5es%20digitais.';

export const HERO_KPIS: KpiItem[] = [
  {
    value: '20+ Anos',
    label: 'Liderança Comercial, B2B, B2G & Licitações',
    detail: 'Lei 14.133/21 · Contratos Públicos & Corporativos',
  },
  {
    value: 'Global Finalist',
    label: 'NASA Space Apps · 2º ENAP · 2º IMD code81',
    detail: 'Reconhecimento Nacional e Internacional 2024',
  },
  {
    value: 'Brasil & NZ',
    label: 'Vivência Internacional & Operações N/NE',
    detail: 'Nova Zelândia (2019–2022) · Expansão Regional',
  },
  {
    value: 'End-to-End',
    label: 'Da Modelagem Financeira ao Deploy Full-Stack + IA',
    detail: 'Arquitetura de Produto, Receita e Produção',
  },
];

export const RADAR_AXES: RadarAxis[] = [
  {
    id: 'comercial',
    label: 'Comercial B2B / B2G',
    shortLabel: 'Comercial B2B/B2G',
    evidenceByScenario: {
      executive:
        'Mais de 20 anos conduzindo negociações complexas, licitações (Lei 14.133/21), expansão regional Norte/Nordeste e estruturação de máquinas de receita em Telecom e Saúde/OPME.',
      lexramon:
        'Posicionamento comercial high-ticket para escritórios criminais, estruturando proposta de valor orientada à redução de risco processual e ganho de escala pericial.',
      b2g: 'Governança completa de editais de Telecom (PA, AP, MA), habilitação técnica, composição de margens, gestão de comissionamento e fechamento com entes públicos.',
    },
  },
  {
    id: 'fullstack',
    label: 'Arquitetura Full-Stack',
    shortLabel: 'Full-Stack',
    evidenceByScenario: {
      executive:
        'Construção ponta a ponta em TypeScript, Next.js, React, Node/NestJS, Python e PostgreSQL/Prisma — transformando teses de negócio em plataformas SaaS resilientes.',
      lexramon:
        'Interface War Room em 3 colunas com painel estratégico Orbis, persistência relacional e vetorial em PostgreSQL e pipeline Next.js tipado de ponta a ponta.',
      b2g: 'Motores de cálculo de comissão, parseamento geoespacial KML/KMZ e painéis executivos de telemetria com D3.js, Three.js e pipelines em Python/AWS.',
    },
  },
  {
    id: 'ia',
    label: 'IA Aplicada & Agentes',
    shortLabel: 'IA & Agentes',
    evidenceByScenario: {
      executive:
        'Orquestração de múltiplos agentes com Gemini AI, RAG sobre bases vetoriais especializadas e motores documentais determinísticos auditáveis.',
      lexramon:
        'Arquitetura Multi-Agent AI combinada à base vetorial Kompazo para análise probatória, detecção de nulidades e síntese tática em tempo real.',
      b2g: 'Automação inteligente de leitura de termos de referência, matrizes de conformidade regulatória e cruzamento de variáveis ambientais no SIMAA.',
    },
  },
  {
    id: 'govtech',
    label: 'GovTech & MROSC',
    shortLabel: 'GovTech & MROSC',
    evidenceByScenario: {
      executive:
        'Domínio prático de Transferegov.br, Lei 13.019/14 (MROSC), Lei 14.133/21, Rouanet e PNAB traduzido em engines de geração de planos de trabalho e orçamentos.',
      lexramon:
        'Conformidade rigorosa com códigos processuais, rastreabilidade de fontes e governança de dados sensíveis para operação jurídica auditável.',
      b2g: 'Alinhamento total entre exigências legais de editais, prestação de contas MROSC, documentação de habilitação e indicadores geográficos de cobertura.',
    },
  },
  {
    id: 'growth',
    label: 'Growth & Produto',
    shortLabel: 'Growth & Produto',
    evidenceByScenario: {
      executive:
        'Engenharia guiada por margem, CAC/LTV e conversão: fábrica de micro-SaaS Método F.L.O.W. e automação omnichannel integrada a WhatsApp API.',
      lexramon:
        'UX desenhada para decisão rápida sob pressão (War Room), elevando adoção diária dos operadores jurídicos e retenção de assinatura.',
      b2g: 'Estruturação de funis B2G/B2B, inteligência de cobertura territorial e dashboards de viabilidade comercial por município e edital.',
    },
  },
  {
    id: 'operacao',
    label: 'Operação & Liderança',
    shortLabel: 'Operação',
    evidenceByScenario: {
      executive:
        'Experiência internacional na Nova Zelândia (2019–2022), co-fundação de instituto e liderança de equipes multidisciplinares entre vendas, campo e tecnologia.',
      lexramon:
        'Coordenação direta entre especialistas de domínio jurídico, design de produto e engenharia de IA para entregas contínuas em produção.',
      b2g: 'Sincronização operacional entre engenharia de campo, logística de ativos, compliance documental e metas comerciais em múltiplos estados.',
    },
  },
];

export const RADAR_SCENARIOS: RadarScenario[] = [
  {
    id: 'executive',
    name: 'Visão Executiva Integrada',
    shortName: 'Visão Executiva',
    subtitle: 'Síntese das competências comerciais, estratégicas e de engenharia em produção.',
    scores: [98, 90, 94, 95, 92, 96],
  },
  {
    id: 'lexramon',
    name: 'Case: LexRamon / Libertas360',
    shortName: 'LexRamon / Libertas360',
    subtitle: 'Arquitetura multiagente, RAG vetorial e interface War Room para advocacia criminal.',
    scores: [88, 95, 98, 75, 92, 90],
  },
  {
    id: 'b2g',
    name: 'Case: Governança B2G & Telecom',
    shortName: 'Governança B2G & Telecom',
    subtitle: 'Editais públicos, inteligência territorial KML/KMZ, margens e escala Norte/Nordeste.',
    scores: [99, 88, 90, 96, 94, 95],
  },
];

export const ECOSYSTEM_CASES: EcosystemCase[] = [
  {
    id: 'lexramon',
    title: 'LexRamon / Libertas360',
    category: 'LegalTech & Multi-Agent AI',
    period: '2025–2026',
    tagline: 'Inteligência estratégica e orquestração multiagente para advocacia criminal de alta complexidade.',
    description:
      'Plataforma de IA para advocacia criminal de alta performance com painel estratégico Orbis, base vetorial Kompazo e War Room em 3 colunas para análise probatória e tática processual.',
    stack: ['Next.js', 'TypeScript', 'Gemini AI', 'PostgreSQL'],
    accent: 'gold',
    architecture: {
      problem:
        'Autos criminais extensos com milhares de páginas fragmentadas dificultam a identificação rápida de nulidades, contradições em depoimentos e teses defensivas consistentes sob prazos curtos.',
      solution:
        'Arquitetura em 3 colunas (War Room) unindo ingestão documental, busca semântica na base vetorial Kompazo e agentes especializados via Gemini AI coordenados pelo painel estratégico Orbis.',
      impact:
        'Redução drástica no tempo de triagem probatória, rastreabilidade integral de citações nos autos e padronização tática de alto nível para o corpo jurídico.',
      layers: [
        {
          stage: '01. Ingestão & Vetorização',
          component: 'Base Vetorial Kompazo',
          detail: 'Chunking semântico de peças processuais, indexação em PostgreSQL e metadados de página.',
        },
        {
          stage: '02. Orquestração Multiagente',
          component: 'Pipeline Gemini AI',
          detail: 'Agentes paralelos de análise fática, checagem de nulidades e jurisprudência aplicada.',
        },
        {
          stage: '03. Decisão Executiva',
          component: 'Painel Orbis & War Room',
          detail: 'Workspace em 3 colunas com linha do tempo probatória e geração assistida de teses.',
        },
      ],
    },
  },
  {
    id: 'konnekti',
    title: 'Konnekti / Jarvis',
    category: 'GovTech & Captação MROSC',
    period: '2026',
    tagline: 'Hub inteligente para editais públicos, Transferegov.br e leis de incentivo.',
    description:
      'Hub inteligente para editais públicos, Transferegov.br, MROSC (Lei 13.019/14) e leis de incentivo (Rouanet, PNAB), gerando planos de trabalho e matrizes orçamentárias auditáveis.',
    stack: ['AI Agents', 'Google GenAI', 'Prisma', 'Doc Engine'],
    accent: 'cyan',
    architecture: {
      problem:
        'Organizações e proponentes perdem editais de alto valor por gargalos técnicos na leitura de normativas complexas, inconsistências no Transferegov.br e erros na matriz orçamentária.',
      solution:
        'Motor de agentes com regras do MROSC (Lei 13.019/14), Rouanet e PNAB integrado a um Doc Engine estruturado via Prisma para gerar planos de trabalho, cronogramas físicos e rubricas aderentes.',
      impact:
        'Aceleração de ponta a ponta da captação institucional, eliminando retrabalho técnico e elevando o índice de aprovação documental em chamamentos públicos.',
      layers: [
        {
          stage: '01. Leitura Normativa',
          component: 'Parser de Editais & MROSC',
          detail: 'Extração de critérios de elegibilidade, tetos de rubrica e exigências da Lei 13.019/14.',
        },
        {
          stage: '02. Síntese Técnica',
          component: 'Agentes Google GenAI',
          detail: 'Estruturação de justificativas, metas mensuráveis, indicadores e plano de aplicação.',
        },
        {
          stage: '03. Saída Auditável',
          component: 'Prisma + Doc Engine',
          detail: 'Exportação padronizada de planos de trabalho e matrizes orçamentárias prontas para submissão.',
        },
      ],
    },
  },
  {
    id: 'tatui',
    title: 'Tatuí Tech — Método F.L.O.W.',
    category: 'Fábrica de Micro-SaaS',
    period: '2025–2026',
    tagline: 'Ecossistema verticalizado de micro-SaaS para automação de atendimento e conversão.',
    description:
      'Ecossistema de micro-SaaS verticalizados (Health Flow, Juris Flow e Broker Flow) desenhado para qualificação automatizada de demanda, triagem inteligente e conversão comercial.',
    stack: ['React', 'NestJS', 'Tailwind CSS', 'WhatsApp API'],
    accent: 'gold',
    architecture: {
      problem:
        'Operações de saúde, escritórios jurídicos e corretagem perdem receita diariamente por resposta lenta no WhatsApp, triagem manual despadronizada e falta de follow-up estruturado.',
      solution:
        'Núcleo modular em NestJS + React replicado em verticais dedicadas (Health Flow, Juris Flow, Broker Flow) com playbooks comerciais embarcados diretamente na WhatsApp API.',
      impact:
        'Atendimento imediato 24/7, aumento de taxa de agendamento qualificado e redução de custo operacional por lead convertido.',
      layers: [
        {
          stage: '01. Canal & Captura',
          component: 'Gateway WhatsApp API',
          detail: 'Recepção assíncrona de mensagens, áudio e mídia com roteamento por contexto vertical.',
        },
        {
          stage: '02. Motor F.L.O.W.',
          component: 'Core NestJS Modular',
          detail: 'Máquina de estados de qualificação, regras de negócio por nicho e CRM integrado.',
        },
        {
          stage: '03. Painel de Conversão',
          component: 'Console React + Tailwind',
          detail: 'Visão em tempo real de funil, transbordo humano assistido e métricas de margem.',
        },
      ],
    },
  },
  {
    id: 'simaa',
    title: 'SIMAA & Inteligência B2G',
    category: 'Data, Geo & Telecom',
    period: '2025–2026',
    tagline: 'Monitoramento ambiental amazônico, editais B2G de Telecom e inteligência geoespacial.',
    description:
      'Monitoramento ambiental da Amazônia (SIMAA), governança de editais de Telecom (PA, AP, MA), motores de comissão e mapas geoespaciais KML/KMZ para decisão executiva.',
    stack: ['Python', 'D3.js', 'Three.js', 'AWS'],
    accent: 'cyan',
    architecture: {
      problem:
        'Decisões em infraestrutura de Telecom B2G e monitoramento territorial na Amazônia exigem cruzar camadas geográficas KML/KMZ, regras de edital e rentabilidade financeira em tempo real.',
      solution:
        'Pipelines geoespaciais em Python na AWS combinados a visualizações interativas D3.js/Three.js e motores determinísticos de cálculo de comissão e viabilidade por localidade.',
      impact:
        'Visibilidade territorial precisa nos estados PA, AP e MA, segurança na precificação de propostas B2G e rastreabilidade ambiental contínua.',
      layers: [
        {
          stage: '01. Geoprocessamento',
          component: 'Pipelines Python & KML/KMZ',
          detail: 'Ingestão e normalização de polígonos territoriais, cobertura e variáveis ambientais.',
        },
        {
          stage: '02. Motor Financeiro B2G',
          component: 'Regras de Edital & Comissão',
          detail: 'Simulação de margem líquida, CAPEX/OPEX regional e comissionamento por contrato.',
        },
        {
          stage: '03. Visualização Espacial',
          component: 'D3.js + Three.js + AWS',
          detail: 'Mapas analíticos interativos e telemetria executiva para tomada de decisão.',
        },
      ],
    },
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    period: '2025 — 2026',
    role: 'Arquiteto de Soluções IA & Estrategista de Produto',
    organization: 'LexRamon · Konnekti/Jarvis · Tatuí Tech · Levit – Natureza Ancestral',
    summary:
      'Construção ponta a ponta de plataformas SaaS, ecossistemas multiagentes com Gemini AI e soluções de automação orientadas a receita, margem e governança.',
    highlights: [
      'Arquitetura de plataformas LegalTech, GovTech (MROSC / Transferegov) e fábrica de Micro-SaaS Método F.L.O.W.',
      'Integração completa entre estratégia comercial B2B/B2G, modelagem financeira e deploy em produção.',
    ],
    accent: 'gold',
  },
  {
    period: '2024',
    role: 'Premiações & Reconhecimento em Inovação Tecnológica',
    organization: 'NASA Space Apps Challenge · ENAP Amazônia Legal · IMD code81',
    summary:
      'Validação técnica e estratégica em desafios nacionais e globais de alta pressão envolvendo dados espaciais, políticas públicas e engenharia de software.',
    highlights: [
      'Global Finalist — NASA Space Apps Challenge',
      '2º Lugar — Hackathon ENAP (Amazônia Legal)',
      '2º Lugar — Hackathon IMD code81',
    ],
    accent: 'cyan',
  },
  {
    period: '2019 — 2022',
    role: 'Operações Internacionais & Liderança de Equipes',
    organization: 'Queenstown, Nova Zelândia · Arizona Tilling · PinkFit · Hotel Heritage',
    summary:
      'Vivência executiva e operacional em ambiente multicultural de alta exigência, consolidando fluência em inglês, gestão de equipes e padrão internacional de entrega.',
    highlights: [
      'Liderança de frentes operacionais, controle de qualidade e coordenação de equipes multiculturais.',
      'Adaptação rápida a métricas de produtividade e padrões globais de serviço.',
    ],
  },
  {
    period: '2016 — 2024',
    role: 'Co-fundador & Articulação Institucional',
    organization: 'InstitutoAncestral',
    summary:
      'Estruturação institucional, desenho de projetos de impacto socioambiental e articulação de parcerias estratégicas e captação de recursos.',
    highlights: [
      'Modelagem de projetos orientados ao Marco Regulatório das Organizações da Sociedade Civil (MROSC).',
      'Conexão entre território amazônico, bioeconomia e inovação aplicada.',
    ],
  },
  {
    period: '2005 — 2019',
    role: '14+ Anos em Liderança Comercial B2B / B2G',
    organization: 'Kompazo Saúde · Medkon · Ortolife · Hospital Shop',
    summary:
      'Trajetória consolidada na linha de frente comercial no setor médico-hospitalar e OPME, liderando negociações complexas, licitações e expansão regional.',
    highlights: [
      'Gestão de contas estratégicas hospitalares, processos licitatórios e conformidade regulatória.',
      'Desenvolvimento de canais comerciais e engenharia de margem em ciclos de venda de alta complexidade.',
    ],
  },
];

export const STACK_COLUMNS: StackColumn[] = [
  {
    title: 'Frontend & 3D Motion',
    subtitle: 'Interfaces de alta precisão e visualização executiva',
    items: [
      { name: 'TypeScript & React / Next.js', note: 'Arquitetura tipada App Router & SPA' },
      { name: 'Tailwind CSS & Framer Motion', note: 'Sistemas visuais e coreografia 60 FPS' },
      { name: 'Three.js & WebGL Procedural', note: 'Cenas espaciais sem dependências externas' },
      { name: 'D3.js & SVG Telemetry', note: 'Gráficos polares, geoespaciais e analíticos' },
    ],
  },
  {
    title: 'Backend & Dados',
    subtitle: 'Persistência transacional, vetorial e APIs escaláveis',
    items: [
      { name: 'Node.js & NestJS', note: 'Serviços modulares e motores de negócio' },
      { name: 'Python', note: 'Pipelines de dados, Geo KML/KMZ e automação' },
      { name: 'PostgreSQL & Prisma ORM', note: 'Modelagem relacional e busca vetorial' },
      { name: 'WhatsApp API & Webhooks', note: 'Automação conversacional e mensageria' },
    ],
  },
  {
    title: 'IA Aplicada & Cloud',
    subtitle: 'Orquestração multiagente e infraestrutura em produção',
    items: [
      { name: 'Google Gemini AI / GenAI SDK', note: 'Raciocínio estruturado e tool calling' },
      { name: 'Sistemas Multi-Agentes & RAG', note: 'Bases vetoriais auditáveis (Kompazo)' },
      { name: 'Doc Engine Determinístico', note: 'Geração de planos e matrizes orçamentárias' },
      { name: 'AWS & Cloud Run / Vercel', note: 'Deploy contínuo e alta disponibilidade' },
    ],
  },
  {
    title: 'Growth & Governança B2G',
    subtitle: 'Estratégia de receita, licitações e compliance público',
    items: [
      { name: 'Lei 14.133/21 & Editais B2G', note: 'Telecom (PA, AP, MA) e Saúde/OPME' },
      { name: 'MROSC (Lei 13.019/14) & Transferegov', note: 'Captação, Rouanet e PNAB' },
      { name: 'Unit Economics & Pitch', note: 'Modelagem de margem, CAC/LTV e expansão' },
      { name: 'Liderança Comercial B2B', note: '20+ anos de negociação de alta complexidade' },
    ],
  },
];
