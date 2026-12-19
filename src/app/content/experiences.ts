interface Month {
  iso: string;
  label: string;
}

interface Period {
  start: Month;
  end?: Month;
}

interface ProfessionalExperience {
  id: string;
  organization?: string;
  role: string;
  engagement: 'Voluntariado' | 'Estágio' | 'Freelance';
  period: Period;
  project: { name: string; period?: Period };
  modality?: 'Remoto';
  paragraphs: readonly string[];
}

export const experiences: readonly ProfessionalExperience[] = [
  {
    id: 'nds',
    organization: 'Núcleo de Desenvolvimento de Software (NDS)',
    role: 'Desenvolvedor Front-end',
    engagement: 'Voluntariado',
    period: {
      start: { iso: '2025-08', label: 'agosto de 2025' },
      end: { iso: '2026-01', label: 'janeiro de 2026' },
    },
    project: { name: 'Intranet 2 — IFCE' },
    paragraphs: [
      'No NDS, tive minha primeira experiência desenvolvendo software em equipe. Trabalhei nas interfaces da Intranet 2 com Angular e participei da modernização do ERP do IFCE Campus Maracanaú.',
      'A experiência me deu prática na construção de aplicações web e foi uma oportunidade de aplicar o que vinha aprendendo na graduação.',
    ],
  },
  {
    id: 'labvicia',
    organization: 'LabVicia',
    role: 'Desenvolvedor Full Stack',
    engagement: 'Voluntariado',
    period: { start: { iso: '2026-03', label: 'março de 2026' } },
    project: {
      name: 'CCLI — Portal do Aluno',
      period: {
        start: { iso: '2026-03', label: 'março de 2026' },
        end: { iso: '2026-09', label: 'setembro de 2026' },
      },
    },
    paragraphs: [
      'Comecei no CCLI implementando o suporte a quatro idiomas no front-end. Usei CSS Grid e Angular Material para reorganizar interfaces e trabalhei na navegação por perfil de acesso. Também investiguei e corrigi bugs no portal.',
      'Com o tempo, passei a atuar também no back-end. Implementei regras de negócio em Java e Spring Boot, fiz integrações com PostgreSQL e escrevi testes de integração. Foi nesse projeto que comecei a desenvolver funcionalidades da interface aos serviços.',
    ],
  },
  {
    id: 'galdinos',
    organization: 'Galdinos Consultoria em Tecnologia',
    role: 'Desenvolvedor de Software',
    engagement: 'Estágio',
    period: {
      start: { iso: '2026-04', label: 'abril de 2026' },
      end: { iso: '2026-09', label: 'setembro de 2026' },
    },
    project: { name: 'Sistema de Gestão de Investimentos' },
    paragraphs: [
      'Atuei pela Galdinos Consultoria em Tecnologia, prestando serviços terceirizados para uma empresa do setor financeiro, com foco na manutenção corretiva de um sistema corporativo legado.',
      'Minhas atividades envolveram a investigação, diagnóstico e correção de bugs, análise e manutenção de código existente no back-end em Java 17 e nas interfaces web com JSF e RichFaces. Também realizei consultas e análises de dados em banco Oracle utilizando SQL, além do versionamento de código com Git e GitLab.',
      'Essa experiência contribuiu para o desenvolvimento da minha capacidade de compreender sistemas existentes, investigar problemas e implementar correções em aplicações corporativas.',
    ],
  },
  {
    id: 'freelance',
    role: 'Desenvolvedor Full Stack Freelancer',
    engagement: 'Freelance',
    period: { start: { iso: '2026-10', label: 'outubro de 2026' } },
    project: { name: 'Rita Lopes Transfer & Tour' },
    modality: 'Remoto',
    paragraphs: [
      'Desenvolvi para um cliente em Portugal as interfaces de cotação e solicitação de reservas, além do painel administrativo. No back-end, implementei as APIs REST, as regras de negócio e as validações. Também modelei o banco de dados e gerenciei as migrações.',
      'Integrei o Google Maps e o envio de e-mails, escrevi testes automatizados e cuidei da implantação em produção. Após a publicação, segui responsável pela manutenção da aplicação.',
    ],
  },
];
