export interface Project {
  title: string;
  category: string;
  description: string;
  cover: string;
  screenshot?: string;
}
export const projects: readonly Project[] = [
  {
    title: 'Rita Lopes Transfer & Tour',
    category: 'Comercial',
    description:
      'Aplicação web que desenvolvi para uma empresa portuguesa de turismo e transporte privado.',
    cover: 'art/rita.jpg',
  },
  {
    title: 'Registro de Imóveis com Blockchain',
    category: 'Acadêmico',
    description:
      'Projeto de Sistemas Distribuídos sobre o uso de blockchain no registro de imóveis.',
    cover: 'art/registro.jpg',
  },
];
