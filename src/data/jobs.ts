export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string; // CLT, PJ, etc.
  description: string;
  requirements: string[];
}

export const mockJobs: Job[] = [
  {
    id: 'node-sr',
    title: 'Desenvolvedor Node.js Senior',
    department: 'Engenharia',
    location: 'Remoto',
    type: 'CLT',
    description: 'Buscamos um desenvolvedor Node.js experiente para liderar o desenvolvimento de nossas APIs escaláveis de alta performance.',
    requirements: ['Node.js', 'TypeScript', 'PostgreSQL', 'Docker', 'AWS', 'Arquitetura de Microsserviços']
  },
  {
    id: 'react-mid',
    title: 'Desenvolvedor React Frontend',
    department: 'Engenharia',
    location: 'Híbrido (São Paulo)',
    type: 'CLT',
    description: 'Procuramos um desenvolvedor React apaixonado por criar interfaces modernas, fluidas e acessíveis.',
    requirements: ['React', 'TypeScript', 'CSS Modules / Vanilla CSS', 'Zustand / Redux', 'Consumo de APIs RESTful', 'Testes Unitários']
  },
  {
    id: 'pm-mid',
    title: 'Product Manager (PM)',
    department: 'Produto',
    location: 'Remoto',
    type: 'CLT',
    description: 'Buscamos uma pessoa Product Manager para guiar o ciclo de vida do nosso produto de recrutamento inteligente.',
    requirements: ['Metodologias Ágeis', 'Product Discovery', 'Análise de Métricas (SQL/Amplitude)', 'Definição de Roadmap', 'Excelente Comunicação']
  },
  {
    id: 'uiux-jr',
    title: 'Designer UI/UX Pleno',
    department: 'Design',
    location: 'Remoto',
    type: 'PJ',
    description: 'Procuramos um designer para criar experiências engajadoras e interfaces encantadoras para nossa plataforma B2B.',
    requirements: ['Figma', 'Prototipagem', 'Design Systems', 'Pesquisa com Usuários (User Research)', 'Testes de Usabilidade']
  },
  {
    id: 'devops-sr',
    title: 'Engenheiro DevOps Senior',
    department: 'Infraestrutura',
    location: 'Remoto',
    type: 'CLT',
    description: 'Buscamos um especialista em DevOps para automatizar nossos pipelines de CI/CD e gerenciar infraestrutura em nuvem segura.',
    requirements: ['Kubernetes', 'Terraform', 'AWS', 'GitHub Actions', 'Segurança de Infraestrutura', 'Monitoramento (Prometheus/Grafana)']
  }
];
