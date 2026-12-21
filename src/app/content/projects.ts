export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: readonly string[];
  cover?: {
    src: string;
    alt: string;
    kind: 'illustration' | 'logo' | 'screenshot';
    lightBackground?: boolean;
    caption?: string;
  };
  placeholder?: string;
  url?: string;
}

export const projects: readonly Project[] = [
  {
    id: 'rita-lopes',
    title: 'Rita Lopes Transfer & Tour',
    category: 'Comercial',
    description:
      'Plataforma para cotar serviços, solicitar reservas e administrar operações de turismo e transporte privado em Portugal.',
    technologies: ['Angular', 'Java 21', 'Spring Boot', 'PostgreSQL'],
    cover: {
      src: 'art/rita-lopes-logo.webp',
      alt: 'Logotipo Rita Lopes Transfer & Tour',
      kind: 'logo',
    },
    url: 'https://ritalopestransfertour.pt',
  },
  {
    id: 'gestao-investimentos',
    title: 'Sistema de Gestão de Investimentos — Dimensa',
    category: 'Corporativo',
    description:
      'Sistema corporativo do setor financeiro voltado à gestão de investimentos e carteiras de ativos. Atuei por meio da Galdinos Consultoria em Tecnologia, prestando serviços terceirizados para a Dimensa.',
    technologies: ['Java 17', 'JSF', 'RichFaces', 'Oracle'],
    cover: {
      src: 'art/gestao-investimentos.jpg',
      alt: 'Ilustração de um distrito financeiro com trilhas de dados e registros contábeis',
      kind: 'illustration',
      caption: 'Ilustração',
    },
  },
  {
    id: 'ccli',
    title: 'CCLI — Portal do Aluno (V1)',
    category: 'Institucional',
    description: 'Portal para alunos acessarem e gerenciarem serviços acadêmicos.',
    technologies: ['Angular', 'Angular Material', 'Java', 'Spring Boot', 'PostgreSQL'],
    cover: {
      src: 'art/ccli-logo.png',
      alt: 'Logotipo CCLI Consultoria Linguística',
      kind: 'logo',
      lightBackground: true,
    },
  },
  {
    id: 'intranet-2',
    title: 'Intranet 2 — IFCE',
    category: 'Institucional',
    description:
      'Evolução do ERP do IFCE Campus Maracanaú para integrar serviços acadêmicos e permitir a expansão a outros campi.',
    technologies: ['Angular'],
    cover: {
      src: 'art/intranet2.png',
      alt: 'Tela de login da Intranet 2 do IFCE Campus Maracanaú',
      kind: 'screenshot',
    },
  },
];
