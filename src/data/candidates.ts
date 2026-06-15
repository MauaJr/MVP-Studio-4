export interface JobEvaluation {
  matchPercentage: number;
  fitSummary: string;
  strengths: string[];
  improvements: string[];
  interviewQuestions: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  currentRole: string;
  linkedin: string;
  github: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
  evaluations: Record<string, JobEvaluation>; // Mapeia o ID da vaga (jobId) para a avaliação da IA
}

export const mockCandidates: Candidate[] = [
  {
    id: 'cand-1',
    name: 'Thiago Silva',
    email: 'thiago.silva@email.com',
    phone: '(11) 98765-4321',
    location: 'São Paulo, SP (Disponível para Remoto)',
    currentRole: 'Desenvolvedor Backend Senior',
    linkedin: 'linkedin.com/in/thiagosilva-dev',
    github: 'github.com/thiagosilva-backend',
    summary: 'Engenheiro de software com mais de 8 anos de experiência focados em arquitetura de backend de alta performance, microsserviços e computação em nuvem AWS. Entusiasta de Clean Architecture e testes automatizados.',
    skills: ['Node.js', 'TypeScript', 'PostgreSQL', 'Docker', 'AWS', 'Kubernetes', 'Redis', 'NestJS', 'GraphQL'],
    experience: [
      {
        company: 'CloudTech Solutions',
        role: 'Tech Lead Backend',
        period: '2022 - Presente',
        description: 'Liderança técnica de um time de 6 desenvolvedores backend. Migração de arquitetura monolítica para microsserviços em Node.js com TypeScript rodando em Kubernetes, reduzindo o tempo de latência de API em 40%.'
      },
      {
        company: 'Fintech Spark',
        role: 'Desenvolvedor Node.js Senior',
        period: '2019 - 2022',
        description: 'Desenvolvimento de APIs financeiras críticas e seguras utilizando NestJS e PostgreSQL. Implementação de filas de processamento assíncrono (RabbitMQ) e cache com Redis.'
      }
    ],
    education: [
      {
        institution: 'Universidade de São Paulo (USP)',
        degree: 'Bacharelado em Ciência da Computação',
        period: '2014 - 2018'
      }
    ],
    evaluations: {
      'node-sr': {
        matchPercentage: 94,
        fitSummary: 'Thiago possui um perfil técnico excepcional para a vaga de Node.js Senior. Ele demonstra domínio completo do ecossistema Node.js/TypeScript e tem experiência consolidada liderando equipes e escalando microsserviços na nuvem AWS. O fit cultural com a cultura ágil e orientada a resultados é altíssimo.',
        strengths: [
          'Domínio profundo de Node.js, TypeScript e arquitetura de microsserviços.',
          'Experiência consolidada em nuvem AWS e infraestrutura moderna (Docker/Kubernetes).',
          'Perfil de liderança e mentoria técnica provado como Tech Lead.'
        ],
        improvements: [
          'Pouca vivência direta com ferramentas de infraestrutura como código (Terraform), delegando isso para times de DevOps.',
          'Experiência limitada com bancos de dados NoSQL (embora domine PostgreSQL e Redis).'
        ],
        interviewQuestions: [
          'Como você estruturou a migração técnica na CloudTech para mitigar riscos de indisponibilidade?',
          'Em que cenários você escolheria um banco relacional versus NoSQL para um microsserviço de pagamentos?'
        ]
      },
      'react-mid': {
        matchPercentage: 65,
        fitSummary: 'Embora compreenda conceitos de frontend (React) para integrações, o foco de Thiago é estritamente backend e arquitetura de sistemas. Ele seria subutilizado e não atinge os requisitos de refatoração visual e gerenciamento de estado avançado no frontend.',
        strengths: [
          'Excelente lógica de programação e tipagem estruturada com TypeScript.',
          'Conhecimento em consumo e otimização de requisições HTTP.'
        ],
        improvements: [
          'Falta experiência prática no dia a dia com frameworks de CSS moderna, design systems e bibliotecas de gerenciamento de estado (Redux/Zustand).',
          'Perfil voltado para performance de dados e infraestrutura, desestimulado por tarefas puramente visuais.'
        ],
        interviewQuestions: [
          'Descreva sua experiência em projetos nos quais precisou colaborar diretamente na definição de contratos de API com os engenheiros de frontend.'
        ]
      },
      'devops-sr': {
        matchPercentage: 82,
        fitSummary: 'Thiago tem forte afinidade com práticas DevOps. Ele utiliza Docker, Kubernetes e monitora infraestruturas complexas diariamente. No entanto, não é um engenheiro de infraestrutura puro e carece de vivência avançada com provisionamento declarativo completo.',
        strengths: [
          'Experiência em produção com orquestradores como Kubernetes.',
          'Configuração constante de pipelines de CI/CD para deploy de microsserviços Node.js.',
          'Familiaridade sólida com serviços de nuvem AWS.'
        ],
        improvements: [
          'Menor profundidade em Provisionamento Declarativo puro usando Terraform comparado a um Engenheiro DevOps dedicado.',
          'Foco principal em software em vez de automação e segurança de rede de baixo nível.'
        ],
        interviewQuestions: [
          'Qual é o seu nível de autonomia ao criar do zero manifestos do Kubernetes e pipelines de deploy no GitHub Actions?'
        ]
      },
      'pm-mid': {
        matchPercentage: 45,
        fitSummary: 'Thiago é altamente técnico e analítico, com foco na arquitetura e entrega de código. Ele não possui experiência em técnicas de descoberta de produto (Discovery), roadmap comercial ou facilitação de alinhamento com stakeholders não técnicos.',
        strengths: [
          'Entendimento técnico profundo que ajuda na estimativa realista de esforço.',
          'Mentalidade pragmática focada em resolver problemas técnicos complexos.'
        ],
        improvements: [
          'Falta de experiência com técnicas de Product Management (User Story Mapping, entrevistas com usuários).',
          'Pouco contato com análise de métricas de negócio ou growth do produto.'
        ],
        interviewQuestions: [
          'Como você lidaria com uma decisão de roadmap vinda de cima que você, tecnicamente, acha sub-ótima?'
        ]
      },
      'uiux-jr': {
        matchPercentage: 10,
        fitSummary: 'Candidato com perfil inteiramente técnico de backend, sem portfólio, afinidade ou conhecimento em design de interfaces, UI, UX ou ferramentas de prototipagem como Figma.',
        strengths: [],
        improvements: ['Não aplicável à vaga.'],
        interviewQuestions: []
      }
    }
  },
  {
    id: 'cand-2',
    name: 'Amanda Rodrigues',
    email: 'amanda.rodrigues@email.com',
    phone: '(11) 97654-3210',
    location: 'Rio de Janeiro, RJ (Remoto)',
    currentRole: 'Designer UI/UX Pleno',
    linkedin: 'linkedin.com/in/amandarodrigues-ux',
    github: 'github.com/amandarodrigues-design',
    summary: 'Designer UI/UX com 4 anos de experiência focada em SaaS complexos e plataformas B2B. Especialista em Figma, design systems escaláveis, pesquisa com usuários (User Research) e validação de protótipos de alta fidelidade.',
    skills: ['Figma', 'Adobe XD', 'Design Systems', 'User Research', 'Prototipagem', 'Wireframing', 'Jornada do Usuário', 'HTML/CSS', 'Metodologias Ágeis'],
    experience: [
      {
        company: 'LogiTech Brasil',
        role: 'Designer UI/UX Pleno',
        period: '2021 - Presente',
        description: 'Responsável pelo redesenho da plataforma de gestão logística. Criação e documentação do Design System corporativo no Figma, melhorando a consistência visual em 3 produtos e acelerando o desenvolvimento do frontend em 30%.'
      },
      {
        company: 'Creative Labs',
        role: 'Designer UI/UX Junior',
        period: '2019 - 2021',
        description: 'Execução de pesquisas com usuários, testes de usabilidade remotos e criação de fluxos de telas para aplicativos mobile (iOS/Android) e web responsivo.'
      }
    ],
    education: [
      {
        institution: 'Pontifícia Universidade Católica (PUC-Rio)',
        degree: 'Bacharelado em Design Digital',
        period: '2015 - 2019'
      }
    ],
    evaluations: {
      'uiux-jr': {
        matchPercentage: 92,
        fitSummary: 'Amanda excede os requisitos para uma vaga de Designer UI/UX. Sua experiência criando sistemas de design coesos e estruturando pesquisas qualitativas trará grande maturidade ao produto. Ela possui perfil muito colaborativo, comunicativo e orientado a dados de comportamento do usuário.',
        strengths: [
          'Domínio profundo do Figma com foco em componentes reutilizáveis, auto-layout e variáveis.',
          'Experiência ativa em pesquisa de campo e testes de usabilidade focados em B2B.',
          'Sólido entendimento visual, grid, tipografia e consistência estética.'
        ],
        improvements: [
          'Apesar de compreender código básico (HTML/CSS), ela não programa nem implementa em React, necessitando de boa sintonia com os devs frontend.',
          'Menor experiência com ferramentas de análise quantitativa complexas (ex: Amplitude, Mixpanel).'
        ],
        interviewQuestions: [
          'Como você lidou com discordâncias de usabilidade entre o time de engenharia e sua proposta de design em seu último emprego?',
          'Mostre o seu processo de desenvolvimento e documentação de um componente complexo do Design System (como tabelas interativas).'
        ]
      },
      'pm-mid': {
        matchPercentage: 78,
        fitSummary: 'Amanda tem um excelente fit para migrar ou atuar como Product Manager focada em UX (Product PM). Ela domina técnicas de Discovery, mapeamento de jornada de usuário e alinhamento de problemas de clientes, porém carece de forte vivência em priorização técnica de backlogs de engenharia complexos.',
        strengths: [
          'Habilidade formidável de empatia com o usuário e mapeamento de dores de produto.',
          'Familiaridade com facilitação de workshops de ideação (Design Sprints) e metodologias ágeis.',
          'Visão holística do ciclo de vida de uso do produto.'
        ],
        improvements: [
          'Falta experiência de escrita de requisitos técnicos de backend (User Stories complexas, documentação de APIs).',
          'Necessita expandir o foco comercial de pricing, Go-to-Market e estratégia macro de negócios.'
        ],
        interviewQuestions: [
          'Qual seria sua abordagem para priorizar uma funcionalidade que o usuário pede muito, mas o time de engenharia diz que custará 3 meses de débito técnico?'
        ]
      },
      'react-mid': {
        matchPercentage: 40,
        fitSummary: 'Amanda tem excelente comunicação com times de desenvolvimento e conhece o básico de código visual (HTML/CSS), mas não tem a capacidade de escrever código de lógica React, TypeScript, integração de estados complexos ou consumo de APIs estruturadas.',
        strengths: [
          'Conhecimento conceitual do modelo de caixas (Box Model) e propriedades CSS, o que facilita a inspeção de design.',
          'Boa comunicação técnica.'
        ],
        improvements: [
          'Não é programadora React. Não possui conhecimentos de Javascript moderno, ciclos de vida de componentes ou manipulação de estados.',
          'Não atende à necessidade prática de codificação da vaga.'
        ],
        interviewQuestions: [
          'De que maneira você inspeciona e valida o código visual que os programadores sobem para garantir que a experiência final corresponde ao design?'
        ]
      },
      'node-sr': {
        matchPercentage: 5,
        fitSummary: 'Perfil puramente artístico e de experiência do usuário, sem conhecimento de codificação lógica backend, estruturas de dados ou infraestrutura de servidores.',
        strengths: [],
        improvements: ['Não aplicável à vaga.'],
        interviewQuestions: []
      },
      'devops-sr': {
        matchPercentage: 5,
        fitSummary: 'Perfil de design digital, sem qualquer relação técnica com infraestrutura, automação de deploys, segurança de nuvem ou redes.',
        strengths: [],
        improvements: ['Não aplicável à vaga.'],
        interviewQuestions: []
      }
    }
  },
  {
    id: 'cand-3',
    name: 'Lucas Santos',
    email: 'lucas.santos@email.com',
    phone: '(11) 96543-2109',
    location: 'São Paulo, SP',
    currentRole: 'Desenvolvedor Frontend Pleno',
    linkedin: 'linkedin.com/in/lucassantos-react',
    github: 'github.com/lucassantos-fe',
    summary: 'Desenvolvedor Frontend com 3 anos de experiência em aplicações SPA com React, TypeScript e Next.js. Foco em interfaces limpas, componentização reaproveitável, otimização de performance Web Vitals e design responsivo refinado.',
    skills: ['React', 'TypeScript', 'Next.js', 'Redux Toolkit', 'Zustand', 'CSS Modules', 'Styled Components', 'Jest', 'Git', 'Webpack'],
    experience: [
      {
        company: 'EduCorp',
        role: 'Desenvolvedor Frontend Pleno',
        period: '2022 - Presente',
        description: 'Desenvolvimento do portal do aluno e painel administrativo usando React e CSS Modules. Otimização de pacotes Javascript e carregamento de fontes, reduzindo o tempo de carregamento inicial (LCP) em 25%.'
      },
      {
        company: 'Agência Digital Click',
        role: 'Desenvolvedor Frontend Junior',
        period: '2020 - 2022',
        description: 'Criação de websites corporativos e landing pages responsivas com foco em animações fluidas e otimização para SEO.'
      }
    ],
    education: [
      {
        institution: 'FIAP',
        degree: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
        period: '2019 - 2021'
      }
    ],
    evaluations: {
      'react-mid': {
        matchPercentage: 88,
        fitSummary: 'Lucas possui o perfil ideal para Desenvolvedor React Pleno. Ele domina TypeScript, técnicas modernas de estilização CSS e tem sólida experiência com gerenciamento de estado global (Zustand/Redux). Ele demonstra paixão por entregar código visual de alta fidelidade técnica e trabalhar integrado com designers.',
        strengths: [
          'Forte conhecimento em React moderno (Hooks customizados, performance, memoization).',
          'Excelência na implementação de layouts responsivos fiéis aos protótipos de design.',
          'Experiência com testes unitários em frontend usando Jest e React Testing Library.'
        ],
        improvements: [
          'Pouca experiência com integrações complexas em arquiteturas BFF (Backend for Frontend).',
          'Sua experiência é mais focada em SPAs internas do que em e-commerce de alto tráfego com Server Side Rendering avançado.'
        ],
        interviewQuestions: [
          'Como você lida com renderizações desnecessárias em componentes React com muitos estados?',
          'Nos conte sobre um desafio de acessibilidade (WCAG) que você teve que resolver em seus projetos.'
        ]
      },
      'uiux-jr': {
        matchPercentage: 70,
        fitSummary: 'Lucas apresenta bom olho estético e entende os princípios básicos de usabilidade e fluxos de telas. Ele consegue colaborar na tradução rápida de ideias para código e prototipar telas simples no Figma, contudo sua formação é puramente de desenvolvimento de software e carece de pesquisa científica de usuário.',
        strengths: [
          'Conhecimento prático da ferramenta Figma para extrair recursos visuais.',
          'Sensibilidade para espaçamentos, tipografia e micro-interações na UI.'
        ],
        improvements: [
          'Falta bagagem teórica e prática de User Research, testes qualitativos de usabilidade e arquitetura de informação complexa.',
          'Foco central é codificar soluções em vez de conceituá-las graficamente.'
        ],
        interviewQuestions: [
          'Como você traduz o conceito de consistência de design na hora de criar componentes reutilizáveis em código?'
        ]
      },
      'node-sr': {
        matchPercentage: 55,
        fitSummary: 'Lucas sabe configurar rotas e bancos simples usando Node.js e Express em seus projetos pessoais, mas carece da robustez técnica, experiência com concorrência, arquitetura de filas ou liderança que um cargo Senior de backend exige.',
        strengths: [
          'Bom raciocínio lógico em TypeScript compartilhado no ecossistema.',
          'Entende conceitos de APIs RESTful e requisições assíncronas.'
        ],
        improvements: [
          'Falta conhecimento prático em bancos de dados relacionais e otimização de queries sob alta concorrência.',
          'Sem vivência com microsserviços, cache distribuído (Redis) ou infraestrutura em nuvem avançada.'
        ],
        interviewQuestions: [
          'Descreva algum script ou microsserviço simples de backend que você construiu para dar suporte a suas aplicações de frontend.'
        ]
      },
      'devops-sr': {
        matchPercentage: 35,
        fitSummary: 'Perfil focado no cliente final e na camada de visualização. Lucas interage com pipelines CI/CD básicos, mas não domina provisionamento, segurança de nuvem ou configuração de orquestradores.',
        strengths: [
          'Uso básico de Docker em ambiente local de desenvolvimento.',
          'Criação de automações de deploy simples (Vercel, GitHub Actions).'
        ],
        improvements: [
          'Não conhece Kubernetes, Terraform ou arquitetura de redes virtuais privadas (VPCs).',
          'Infraestrutura não faz parte de suas aspirações de carreira atuais.'
        ],
        interviewQuestions: [
          'Qual foi seu contato mais próximo com a automação de compilação ou deploy de uma aplicação front-end?'
        ]
      },
      'pm-mid': {
        matchPercentage: 50,
        fitSummary: 'Lucas tem boa desenvoltura de comunicação, trabalha bem em equipes ágeis, porém seu foco é a engenharia do código do lado do cliente. Não possui maturidade em análise de negócios, roadmapping ou viabilidade financeira de produtos.',
        strengths: [
          'Preocupação constante com a qualidade de entrega do produto e velocidade de interface.',
          'Boa comunicação técnica interpessoal.'
        ],
        improvements: [
          'Falta experiência com gestão direta de stakeholders não-técnicos.',
          'Falta de competências estruturadas de product discovery e liderança de produto.'
        ],
        interviewQuestions: [
          'Como desenvolvedor, como você avalia o impacto de um bug visual versus um bug lógico sob a perspectiva do usuário final?'
        ]
      }
    }
  },
  {
    id: 'cand-4',
    name: 'Carolina Lima',
    email: 'carolina.lima@email.com',
    phone: '(21) 98888-7777',
    location: 'Rio de Janeiro, RJ (Disponível para Trabalho Híbrido)',
    currentRole: 'Senior Product Manager',
    linkedin: 'linkedin.com/in/carolinalima-pm',
    github: 'github.com/carolinalima-pm',
    summary: 'Gerente de Produto com 5 anos de experiência liderando squads ágeis multifuncionais em startups SaaS e Fintechs. Especialista em Product Discovery baseado em dados, mapeamento de jornadas, definição de OKRs de produto e alinhamento com C-level.',
    skills: ['Metodologias Ágeis', 'Product Discovery', 'Amplitude', 'SQL', 'Roadmapping', 'User Journey Mapping', 'Jira', 'OKRs', 'A/B Testing', 'Stakeholder Management'],
    experience: [
      {
        company: 'Fintech CreditMais',
        role: 'Senior Product Manager',
        period: '2022 - Presente',
        description: 'Responsável pelo produto de crédito pessoal digital. Condução de testes A/B e pesquisas de discovery que resultaram em um aumento de 45% na conversão do funil de cadastro. Gestão do roadmap estratégico de 2 squads.'
      },
      {
        company: 'TechGrowth B2B',
        role: 'Product Manager',
        period: '2020 - 2022',
        description: 'Liderança do produto de CRM voltado a vendas internas. Definição de métricas de engajamento no Amplitude, reduzindo o churn de clientes em 15% após melhorias estruturais no onboarding.'
      }
    ],
    education: [
      {
        institution: 'Universidade Federal do Rio de Janeiro (UFRJ)',
        degree: 'Bacharelado em Engenharia de Produção',
        period: '2013 - 2018'
      }
    ],
    evaluations: {
      'pm-mid': {
        matchPercentage: 95,
        fitSummary: 'Carolina é uma Product Manager extremamente qualificada. Ela alia uma sólida formação analítica (Engenharia de Produção) com técnicas consolidadas de Product Discovery e facilitação de times ágeis. Ela se destaca por sua comunicação assertiva com stakeholders seniores e decisões embasadas em métricas quantitativas (Amplitude/SQL) e qualitativas.',
        strengths: [
          'Profundo conhecimento prático de frameworks de Discovery e testes rápidos de validação.',
          'Forte perfil analítico com capacidade de extrair dados via SQL e modelar funis de uso no Amplitude.',
          'Excelente habilidade de comunicação, articulação e liderança por influência.'
        ],
        improvements: [
          'Embora tenha base técnica, ela não escreve código produtivo e precisará contar com o time de engenharia para viabilizar estimativas complexas de arquitetura.',
          'Foco muito forte em SaaS web; menor experiência recente em estratégias de aplicativos mobile nativos de escala global.'
        ],
        interviewQuestions: [
          'Como você alinha as expectativas quando a diretoria pressiona por uma data específica de entrega para um item complexo de Roadmap ainda não validado?',
          'Nos dê um exemplo de uma hipótese de produto que você testou, descobriu estar errada, e como lidou com isso.'
        ]
      },
      'uiux-jr': {
        matchPercentage: 75,
        fitSummary: 'Como PM experiente em Discovery, Carolina possui forte sensibilidade estético-funcional e entende muito bem as dores de usabilidade dos clientes. Ela é ótima definindo o "porquê" e o "o quê" de um produto, mas não tem como foco principal a execução fina de layouts no Figma ou a criação visual de design systems complexos.',
        strengths: [
          'Excelente mapeamento de fluxos lógicos e jornadas complexas de usuários.',
          'Definição clara de personas e cenários de testes quantitativos/qualitativos.'
        ],
        improvements: [
          'Não executa layouts de alta fidelidade nem cria artes finais no Figma.',
          'Seu trabalho foca na estratégia de negócio e análise funcional em vez da estética visual detalhada.'
        ],
        interviewQuestions: [
          'Como você colabora com os designers no seu time? Onde termina o seu papel de Discovery e começa o papel deles de design final?'
        ]
      },
      'react-mid': {
        matchPercentage: 30,
        fitSummary: 'Carolina possui conhecimento teórico do ecossistema de software, mas não escreve código de frontend, tornando-a inadequada para atuar em tarefas de desenvolvimento prático.',
        strengths: [
          'Compreensão de lógica algorítmica básica e termos técnicos de web dev.'
        ],
        improvements: [
          'Falta total de habilidade para codificação profissional em linguagens de programação frontend.'
        ],
        interviewQuestions: [
          'Como você avalia se uma solicitação técnica do time de desenvolvimento é justificada sob o ponto de vista de valor de negócio?'
        ]
      },
      'node-sr': {
        matchPercentage: 15,
        fitSummary: 'Perfil focado em gestão, estratégia de negócios e produto, sem conhecimentos ou vivência profissional em codificação de APIs backend, banco de dados ou redes.',
        strengths: [],
        improvements: ['Não aplicável à vaga.'],
        interviewQuestions: []
      },
      'devops-sr': {
        matchPercentage: 20,
        fitSummary: 'Perfil focado no cliente final e produto comercial. Entende o conceito de deploys contínuos e infraestrutura na nuvem como centro de custo de produto, mas não possui nenhuma habilidade de configuração técnica de nuvens e containers.',
        strengths: [],
        improvements: ['Não aplicável à vaga.'],
        interviewQuestions: []
      }
    }
  },
  {
    id: 'cand-5',
    name: 'Rodrigo Souza',
    email: 'rodrigo.souza@email.com',
    phone: '(11) 95555-4444',
    location: 'Campinas, SP (Remoto)',
    currentRole: 'Engenheiro DevOps Senior',
    linkedin: 'linkedin.com/in/rodrigosouza-devops',
    github: 'github.com/rodrigosouza-infra',
    summary: 'Engenheiro de SRE e DevOps com 6 anos de experiência estruturando infraestruturas elásticas e seguras em nuvem (AWS e GCP). Especialista em Infraestrutura como Código (Terraform), orquestração de containers com Kubernetes, monitoramento distribuído e otimização de custos de nuvem.',
    skills: ['Kubernetes', 'Terraform', 'AWS', 'Docker', 'Jenkins', 'GitHub Actions', 'Prometheus', 'Grafana', 'Linux', 'Python', 'Bash', 'Security / IAM'],
    experience: [
      {
        company: 'MegaScale Cloud',
        role: 'Engenheiro DevOps Senior',
        period: '2021 - Presente',
        description: 'Responsável pelo provisionamento declarativo completo da infraestrutura usando Terraform. Liderança na migração de servidores EC2 legados para cluster EKS (Kubernetes), reduzindo custos de nuvem da empresa em 35% e garantindo alta disponibilidade.'
      },
      {
        company: 'SaaS Builder',
        role: 'DevOps & SysAdmin Pleno',
        period: '2019 - 2021',
        description: 'Configuração e manutenção de pipelines CI/CD via GitHub Actions e Jenkins. Implementação do ecossistema de observabilidade com Prometheus e Grafana, diminuindo o MTTR (tempo médio de resposta a incidentes) em 50%.'
      }
    ],
    education: [
      {
        institution: 'UNICAMP',
        degree: 'Bacharelado em Engenharia de Computação',
        period: '2013 - 2018'
      }
    ],
    evaluations: {
      'devops-sr': {
        matchPercentage: 96,
        fitSummary: 'Rodrigo tem um perfil técnico primoroso para a vaga de DevOps Senior. Demonstra maestria no uso de Terraform, Kubernetes e gerenciamento de ambientes elásticos e seguros na AWS. Além disso, traz uma mentalidade preventiva focada em observabilidade ativa e segurança (DevSecOps), com excelente comunicação para integração com times de desenvolvimento.',
        strengths: [
          'Domínio profundo de automação e provisionamento de infra com Terraform.',
          'Experiência massiva com orquestradores Kubernetes em escala de produção.',
          'Foco claro em monitoramento avançado e redução inteligente de custos de nuvem.'
        ],
        improvements: [
          'Experiência menor desenvolvendo APIs de larga escala em linguagens de backend puras (seu uso de Python/Go é focado em scripts e operadores de infraestrutura).',
          'Trabalhou menos com provedores de nuvem menores ou nichados fora do eixo AWS/GCP.'
        ],
        interviewQuestions: [
          'Como você lidou com um cenário de vazamento de credenciais ou brecha de segurança em infraestrutura cloud no passado?',
          'Como você estrutura um Terraform state de forma a garantir segurança e evitar concorrência em equipes grandes?'
        ]
      },
      'node-sr': {
        matchPercentage: 78,
        fitSummary: 'Rodrigo tem excelente lógica de programação e utiliza linguagens como Python, Go e Javascript para automatizar tarefas de infra e escrever ferramentas internas. Ele entende muito bem de Docker e AWS para deploys Node.js. No entanto, não é um desenvolvedor focado em regras complexas de negócio backend ou integrações com ORMs no cotidiano.',
        strengths: [
          'Excelente habilidade com arquitetura de servidores e microsserviços do ponto de vista de rede.',
          'Habilidade de scriptar integrações e consumir APIs de forma otimizada.'
        ],
        improvements: [
          'Pouca experiência no desenvolvimento diário de lógica de regras de negócio, modelagem de dados complexa ou refatoração de código monolítico em Node.js.',
          'Foco em arquitetura e runtime em vez do ciclo de desenvolvimento de software em si.'
        ],
        interviewQuestions: [
          'Em termos de runtime e consumo de memória, quais gargalos comuns você identifica ao monitorar um container rodando uma aplicação Node.js?'
        ]
      },
      'react-mid': {
        matchPercentage: 20,
        fitSummary: 'Rodrigo possui foco integral em infraestrutura e operações. Ele não desenvolve componentes visuais nem tem contato com layouts web responsivos ou gerenciamento de estado no navegador.',
        strengths: [],
        improvements: ['Não possui competências de desenvolvimento de front-end.'],
        interviewQuestions: []
      },
      'pm-mid': {
        matchPercentage: 60,
        fitSummary: 'Rodrigo tem ótima visão de processos e eficiência operacional (excelente para ser PM de plataformas ou ferramentas de desenvolvimento - Platform PM). Mas carece de experiência em liderança de produtos de consumo final, análise de métricas comerciais de retenção e validação UX.',
        strengths: [
          'Capacidade para liderar priorizações de melhorias de performance e robustez sistêmica.',
          'Entendimento claro sobre a viabilidade técnica de infraestrutura.'
        ],
        improvements: [
          'Necessita adquirir conhecimento prático em product marketing, growth e metodologias de design thinking para usuários finais.',
          'Tendência a focar excessivamente na qualidade interna do software em detrimento da velocidade de mercado.'
        ],
        interviewQuestions: [
          'Se você fosse atuar como Platform PM, qual seria sua estratégia para convencer times de produto internos a migrar para um novo cluster tecnológico?'
        ]
      },
      'uiux-jr': {
        matchPercentage: 10,
        fitSummary: 'Candidato focado em infraestrutura de servidores e terminal linux. Não tem conexão, interesse ou qualificação na área de design de interface gráfica ou pesquisa com usuários.',
        strengths: [],
        improvements: ['Não aplicável à vaga.'],
        interviewQuestions: []
      }
    }
  },
  {
    id: 'cand-6',
    name: 'Mariana Costa',
    email: 'mariana.costa@email.com',
    phone: '(11) 94444-3333',
    location: 'São Paulo, SP (Híbrido)',
    currentRole: 'Desenvolvedora Fullstack Plena',
    linkedin: 'linkedin.com/in/marianacosta-fullstack',
    github: 'github.com/marianacosta-dev',
    summary: 'Desenvolvedora Fullstack com 4 anos de experiência em engenharia de software web. Domínio balanceado de ecossistemas backend (Node.js/Express/PostgreSQL) e frontend (React/Next.js/TypeScript). Focada em boas práticas de programação e agilidade de entrega.',
    skills: ['React', 'Node.js', 'TypeScript', 'Next.js', 'PostgreSQL', 'MongoDB', 'Docker', 'Express', 'Jest', 'Tailwind CSS', 'Git'],
    experience: [
      {
        company: 'WebSolutions Co',
        role: 'Desenvolvedora Fullstack Plena',
        period: '2022 - Presente',
        description: 'Desenvolvimento ponta a ponta de novas features de um produto SaaS de comércio eletrônico. Implementação de APIs REST robustas em Node.js e consumo com interfaces reativas e rápidas em React/NextJS.'
      },
      {
        company: 'Startup Hub',
        role: 'Desenvolvedora Software Junior',
        period: '2020 - 2022',
        description: 'Manutenção de aplicações web fullstack. Integração de APIs de pagamento de terceiros e desenvolvimento de telas de relatórios administrativos responsivos.'
      }
    ],
    education: [
      {
        institution: 'FATEC',
        degree: 'Tecnólogo em Sistemas para Internet',
        period: '2017 - 2020'
      }
    ],
    evaluations: {
      'node-sr': {
        matchPercentage: 85,
        fitSummary: 'Mariana demonstra uma solidez técnica notável no backend com Node.js e TypeScript. Ela projeta APIs limpas e lida bem com bancos relacionais e não-relacionais. Seu match é alto, embora precise de mentoria para atingir a maturidade em arquitetura de escala de milhões de acessos simultâneos e liderança de times seniores que a vaga de Senior exige.',
        strengths: [
          'Excelente organização de código backend, seguindo padrões de Clean Code.',
          'Forte conhecimento prático de bancos de dados relacionais e SQL.',
          'Autonomia completa para construir APIs escaláveis de tamanho médio do zero.'
        ],
        improvements: [
          'Pouco contato com padrões avançados de mensageria assíncrona (como Kafka ou RabbitMQ).',
          'Falta experiência liderando equipes ou atuando como ponto focal técnico em decisões arquiteturais críticas.'
        ],
        interviewQuestions: [
          'Como você desenha uma estratégia de testes para garantir a segurança e confiabilidade de uma API de checkout?',
          'Como você lidaria com um cenário de lentidão em produção que não se repete no seu ambiente local?'
        ]
      },
      'react-mid': {
        matchPercentage: 90,
        fitSummary: 'Como desenvolvedora Fullstack com excelente veia de frontend, Mariana se enquadra perfeitamente no nível pleno/sênior de React. Ela domina Next.js, componentização e integração com endpoints de forma natural e rápida. Possui grande adaptabilidade e excelente comunicação interpessoal.',
        strengths: [
          'Fluência no uso de frameworks modernos (Next.js, Tailwind CSS).',
          'Grande agilidade para construir fluxos de telas complexos integrados a APIs de backend.',
          'Preocupação com otimizações de performance e SEO no carregamento de páginas.'
        ],
        improvements: [
          'Falta detalhamento em animações customizadas complexas e WebGL no frontend, preferindo componentes funcionais padrão.',
          'Experiência mais concentrada em bibliotecas utilitárias de estilo do que em desenvolvimento de Design Systems autorais do zero.'
        ],
        interviewQuestions: [
          'Quais são os principais fatores que você analisa ao decidir entre utilizar Server-Side Rendering (SSR) e Client-Side Rendering (CSR) no Next.js?'
        ]
      },
      'devops-sr': {
        matchPercentage: 60,
        fitSummary: 'Mariana entende as engrenagens de infraestrutura como usuária (Docker, deploys em PaaS, configuração de ambientes locais). Ela consegue configurar pipelines básicos de CI/CD, mas não é uma especialista em infraestruturas elásticas declarativas ou redes virtuais de segurança avançada.',
        strengths: [
          'Uso constante de containers Docker no dia a dia.',
          'Conhecimento prático de automação de testes integrados nos fluxos de pull request.'
        ],
        improvements: [
          'Sem experiência com provisionamento usando Terraform.',
          'Falta de domínio profundo sobre orquestradores de clusters de contêineres Kubernetes.'
        ],
        interviewQuestions: [
          'Como você configurou seus ambientes locais usando Docker Compose no seu último projeto fullstack?'
        ]
      },
      'pm-mid': {
        matchPercentage: 65,
        fitSummary: 'Mariana é muito pragmática e orientada a produto, com boa comunicação com designers e gerentes. Contudo, seu principal canal de valor está na codificação e na engenharia técnica de software.',
        strengths: [
          'Excelente entendimento das dores reais e prioridades do cliente no negócio.',
          'Visão balanceada de viabilidade técnica para novos recursos.'
        ],
        improvements: [
          'Não possui vivência na condução de pesquisas de product discovery independentes.',
          'Falta de experiência na gerência de roadmaps corporativos frente a investidores ou executivos.'
        ],
        interviewQuestions: [
          'Como desenvolvedora fullstack, como você avalia o equilíbrio entre velocidade de entrega de uma nova feature e a qualidade técnica (evitando débito técnico)?'
        ]
      },
      'uiux-jr': {
        matchPercentage: 50,
        fitSummary: 'Por programar muito frontend reativo e estilizar com Tailwind, Mariana tem boa capacidade de tradução e senso visual, mas não é designer e não atua criando peças de raiz ou formulando fluxos complexos fora do desenvolvimento direto.',
        strengths: [
          'Ótima execução visual e fidelidade aos protótipos fornecidos pelo time de design.'
        ],
        improvements: [
          'Não é designer, não cria mockups ou fluxos de prototipagem visual.'
        ],
        interviewQuestions: []
      }
    }
  },
  {
    id: 'cand-7',
    name: 'Gabriel Mendes',
    email: 'gabriel.mendes@email.com',
    phone: '(11) 93333-2222',
    location: 'São Bernardo do Campo, SP (Híbrido)',
    currentRole: 'Desenvolvedor Backend Junior',
    linkedin: 'linkedin.com/in/gabrielmendes-dev',
    github: 'github.com/gabrielmendes-dev',
    summary: 'Desenvolvedor Backend em início de carreira, com 3 anos de experiência em projetos web focados no ecossistema Node.js. Interesse contínuo por arquitetura de software, Clean Code e integração com bancos de dados relacionais.',
    skills: ['Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'Sequelize', 'MongoDB', 'Git', 'REST APIs', 'Docker'],
    experience: [
      {
        company: 'CodeFlow Studios',
        role: 'Desenvolvedor Backend Junior',
        period: '2023 - Presente',
        description: 'Desenvolvimento e manutenção de APIs REST baseadas em Express e Sequelize. Otimização de consultas SQL e correção de bugs em microsserviços internos.'
      },
      {
        company: 'SoftHouse Junior',
        role: 'Estagiário de Backend',
        period: '2021 - 2023',
        description: 'Suporte na criação de documentação Swagger, refatoração de rotas antigas e execução de testes de integração simples.'
      }
    ],
    education: [
      {
        institution: 'Universidade Metodista',
        degree: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
        period: '2021 - 2023'
      }
    ],
    evaluations: {
      'node-sr': {
        matchPercentage: 72,
        fitSummary: 'Gabriel demonstra um potencial incrível. Ele é organizado, entende TypeScript e Express de maneira muito sólida para um nível pleno inicial. No entanto, a vaga é para cargo Senior com liderança e decisões arquiteturais robustas. Ele seria muito bem aproveitado em nível Pleno, mas ainda carece de bagagem de alta concorrência e autonomia técnica.',
        strengths: [
          'Conhecimento prático da stack de APIs Node/TypeScript.',
          'Organização de código exemplar e interesse em aprender arquiteturas mais maduras.',
          'Habilidade comprovada de trabalho em equipe estruturada.'
        ],
        improvements: [
          'Falta experiência com microsserviços em produção, sistemas de filas e arquiteturas orientadas a eventos.',
          'Nenhuma experiência prévia com liderança técnica direta ou mentoria de desenvolvedores.'
        ],
        interviewQuestions: [
          'Como você aborda o desenvolvimento de uma rota que precisa lidar com upload e processamento de arquivos sem comprometer a performance geral do servidor?'
        ]
      },
      'react-mid': {
        matchPercentage: 60,
        fitSummary: 'Gabriel consegue fazer manutenções pontuais no frontend para dar suporte a tarefas fullstack básicas, mas seu desempenho e interesse são baixos no lado do navegador, preferindo lógica pura no servidor e modelagem de banco de dados.',
        strengths: [
          'Familiaridade básica com a sintaxe do React e consumo de APIs.'
        ],
        improvements: [
          'Conhecimento rudimentar de CSS modular, CSS in JS e Design Systems.',
          'Dificuldade no gerenciamento de fluxos de estados complexos de componentes React.'
        ],
        interviewQuestions: []
      },
      'devops-sr': {
        matchPercentage: 50,
        fitSummary: 'Gabriel sabe rodar imagens Docker locais para depuração do banco de dados e backend, mas não possui experiência alguma com provisionamento declarativo em nuvem (Terraform) ou administração de infraestruturas centralizadas.',
        strengths: [
          'Uso básico de Docker Compose no ambiente de desenvolvimento local.'
        ],
        improvements: [
          'Falta total de experiência com AWS/GCP, Kubernetes, pipelines de CI/CD complexos ou redes.'
        ],
        interviewQuestions: []
      },
      'pm-mid': {
        matchPercentage: 40,
        fitSummary: ' Gabriel possui perfil focado na parte técnica de execução, estando no início da sua curva de maturidade como desenvolvedor. Não demonstra habilidades ou intenções voltadas à liderança estratégica de produtos.',
        strengths: [],
        improvements: ['Falta de maturidade técnica e de negócios para guiar roadmaps e descobrir problemas de usuários.'],
        interviewQuestions: []
      },
      'uiux-jr': {
        matchPercentage: 15,
        fitSummary: 'Perfil puramente backend com foco técnico focado no terminal de banco de dados e endpoints. Sem qualquer competência ou aptidão ligada a design.',
        strengths: [],
        improvements: ['Não aplicável à vaga.'],
        interviewQuestions: []
      }
    }
  },
  {
    id: 'cand-8',
    name: 'Beatriz Nunes',
    email: 'beatriz.nunes@email.com',
    phone: '(11) 92222-1111',
    location: 'São Paulo, SP (Disponível para Híbrido)',
    currentRole: 'Product Owner / Associate PM',
    linkedin: 'linkedin.com/in/beatriznunes-po',
    github: 'github.com/beatriznunes-po',
    summary: 'Profissional de produto com 2 anos de experiência atuando como Product Owner e Product Manager Associada. Experiência na escrita de especificações funcionais, facilitação de ritos ágeis (Scrum/Kanban) e alinhamento de requisitos entre negócio e desenvolvimento.',
    skills: ['Metodologias Ágeis', 'Scrum', 'Kanban', 'User Stories', 'Jira', 'Mapeamento de Requisitos', 'Comunicação Interpessoal', 'Trello', 'Figma (Visualização)'],
    experience: [
      {
        company: 'LogiTech Solutions',
        role: 'Product Owner',
        period: '2023 - Presente',
        description: 'Gestão e refinamento do backlog do produto principal de faturamento. Condução das cerimônias de Planning, Review e Daily com o time de engenheiros. Escrita detalhada de histórias de usuários.'
      },
      {
        company: 'Consultoria Eficiência',
        role: 'Analista de Negócios / PO Júnior',
        period: '2022 - 2023',
        description: 'Mapeamento de processos operacionais dos clientes corporativos e tradução em requisitos para a equipe de desenvolvimento de software.'
      }
    ],
    education: [
      {
        institution: 'Faculdade de Tecnologia de São Paulo (FATEC)',
        degree: 'Tecnologia em Gestão de TI',
        period: '2019 - 2022'
      }
    ],
    evaluations: {
      'pm-mid': {
        matchPercentage: 80,
        fitSummary: 'Beatriz demonstra ótimo potencial para atuar como Product Manager Pleno. Ela possui execução exemplar nos ritos ágeis e escrita de histórias de usuários no Jira. Ela tem excelente relacionamento com os desenvolvedores e bom nível de organização. Para atingir a senioridade na função de PM, ela precisará desenvolver mais autonomia na formulação de visões de produto de longo prazo baseadas em dados e testes de usabilidade independentes.',
        strengths: [
          'Excelente escrita de especificações de requisitos e histórias de usuários claras.',
          'Habilidade de comunicação com equipes de engenharia e facilitação de dinâmicas ágeis.',
          'Organização e foco na priorização pragmática do backlog tático.'
        ],
        improvements: [
          'Pouca experiência conduzindo processos de Product Discovery de raiz (User Research qualitativo e quantitativo avançado).',
          'Conhecimento limitado em análise de dados quantitativos profundos (SQL/Amplitude).'
        ],
        interviewQuestions: [
          'Como você lida com a pressão de prazos do cliente frente a impedimentos técnicos que aparecem no meio da Sprint?',
          'De que forma você mede o sucesso de uma funcionalidade que você acabou de colocar em produção?'
        ]
      },
      'uiux-jr': {
        matchPercentage: 65,
        fitSummary: 'Como PO, Beatriz tem bom senso visual e colabora na criação de wireframes e mapeamento de fluxos de telas de forma geral. Porém, ela não executa interfaces de alta fidelidade nem cria sistemas de design visuais.',
        strengths: [
          'Boa compreensão de fluxos de jornada e experiência do usuário nas histórias.'
        ],
        improvements: [
          'Falta domínio técnico de ferramentas de design como Figma e conhecimentos sobre teoria de design (estética, grid, tipografia).'
        ],
        interviewQuestions: []
      },
      'react-mid': {
        matchPercentage: 25,
        fitSummary: 'Beatriz possui perfil voltado a processos e documentação funcional de produto, sem nenhuma habilidade prática ou treinamento em programação frontend.',
        strengths: [],
        improvements: ['Não sabe codificar em Javascript ou React.'],
        interviewQuestions: []
      },
      'node-sr': {
        matchPercentage: 10,
        fitSummary: 'Perfil puramente administrativo e de produto, sem experiência prática no desenvolvimento backend, bancos de dados ou servidores.',
        strengths: [],
        improvements: ['Não aplicável à vaga.'],
        interviewQuestions: []
      },
      'devops-sr': {
        matchPercentage: 15,
        fitSummary: 'Perfil operacional focado em regras de negócio de alto nível. Sem relação técnica com automação de infraestrutura na nuvem.',
        strengths: [],
        improvements: ['Não aplicável à vaga.'],
        interviewQuestions: []
      }
    }
  }
];
