
import React from 'react';
import { Settings, Construction, Home, Users, Zap } from 'lucide-react';
import { Service } from './types';

export const COLORS = {
  primary: '#1E3A8A', // Blue 900
  secondary: '#3B82F6', // Blue 500
  accent: '#F59E0B', // Amber 500
};

export const SERVICES: Service[] = [
  {
    id: 'industrial',
    title: 'Manutenção Técnica Industrial',
    subTitle: 'Refrigeração, Geradores e Máquinas Pesadas',
    description: 'Manutenção preventiva e corretiva, reparações especializadas e apoio técnico contínuo para grandes indústrias.',
    icon: <Settings className="w-6 h-6" />,
    category: 'Industrial',
    imageUrl: 'https://res.cloudinary.com/dcneslqwc/image/upload/v1769816486/1769816411178_hpejmb.webp',
    subServices: [
      'Refrigeração Industrial',
      'Manutenção de Geradores',
      'Suporte Técnico em Máquinas',
      'Manutenção Correctiva e de Emergência',
      'Contractos de Manutenção'
    ]
  },
  {
    id: 'construction',
    title: 'Construção Civil & Obras Públicas',
    subTitle: 'Engenharia, Acabamentos e Pintura',
    description: 'Engenharia, arquitetura, pintura, acabamentos, gesso e construção de raiz com materiais de primeira.',
    icon: <Construction className="w-6 h-6" />,
    category: 'Construção',
    imageUrl: 'https://res.cloudinary.com/dcneslqwc/image/upload/v1769735719/599513051_122155295954906867_4530878156118859967_n_qpghsc.jpg',
    subServices: [
      'Construção de Raiz',
      'Pintura Industrial',
      'Gesso e Acabamentos',
      'Sistemas de Canalização',
      'Projectos de Arquitetura'
    ]
  },
  {
    id: 'domestic',
    title: 'Gestão Doméstica Profissional',
    subTitle: 'Limpeza, Condomínios e Manutenção',
    description: 'Limpeza profissional, manutenção residencial e gestão eficiente de condomínios e residências particulares.',
    icon: <Home className="w-6 h-6" />,
    category: 'Doméstico',
    imageUrl: 'https://res.cloudinary.com/dcneslqwc/image/upload/v1769816486/1769816411178_1_s4wxr5.webp',
    subServices: [
      'Limpeza de Condomínios',
      'Manutenção de Jardins',
      'Limpeza Pós-Obra',
      'Gestão de Resíduos',
      'Pintura Residencial'
    ]
  },
  {
    id: 'hr',
    title: 'Recursos Humanos & Outsourcing',
    subTitle: 'Gestão de Pessoal e Mão de Obra',
    description: 'Fornecimento de mão de obra qualificada e gestão flexível de pessoal para projetos de curta e longa duração.',
    icon: <Users className="w-6 h-6" />,
    category: 'Gestão',
    imageUrl: 'https://res.cloudinary.com/dcneslqwc/image/upload/v1769735719/597111382_122153451668906867_2840386911149012797_n_lpxtv5.jpg',
    subServices: [
      'Mão de Obra Qualificada',
      'Recrutamento e Seleção',
      'Gestão de Folha de Pagamento',
      'Segurança do Trabalho',
      'Formação Profissional'
    ]
  },
  {
    id: 'generators',
    title: 'Venda & Aluguer de Geradores',
    subTitle: 'Energia Ininterrupta para o seu Negócio',
    description: 'Venda, manutenção preventiva e reparação profissional de geradores com suporte técnico rápido.',
    icon: <Zap className="w-6 h-6" />,
    category: 'Energia',
    imageUrl: 'https://res.cloudinary.com/dcneslqwc/image/upload/v1769816486/1769816411178_hpejmb.webp',
    subServices: [
      'Aluguer Mensal',
      'Manutenção Preventiva',
      'Instalação Elétrica',
      'Reparação de Motores',
      'Venda de Peças'
    ]
  }
];
