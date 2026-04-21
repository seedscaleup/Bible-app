// Contenu de sensibilisation pour le module citoyen.

export type Tip = {
  id: string;
  title: string;
  excerpt: string;
  category: 'Campagne' | 'Astuce' | 'Tri' | 'Recyclage';
  body: string;
  bgColor: string;
};

export const TIPS: Tip[] = [
  {
    id: 't1',
    title: 'Campagne de sensibilisation ECO RESPONSABLE du 17 au 24',
    excerpt: 'Rejoignez la campagne de quartier pour un Douala propre.',
    category: 'Campagne',
    body:
      "Du 17 au 24, des équipes passeront dans votre quartier pour des actions de nettoyage et de sensibilisation. Participez, signalez les zones d'accumulation et partagez l'information autour de vous.",
    bgColor: '#2E7D32',
  },
  {
    id: 't2',
    title: 'COMMENT TRIER SES DÉCHETS au quotidien',
    excerpt: 'Organiques, plastiques, papier : les bons gestes.',
    category: 'Tri',
    body:
      "Séparez les déchets organiques (restes alimentaires), les plastiques (bouteilles, sachets), le papier/carton, et le verre. Utilisez des sacs distincts et déposez-les dans les bacs dédiés.",
    bgColor: '#C89F2A',
  },
  {
    id: 't3',
    title: 'Réduire ses déchets : astuces simples',
    excerpt: 'Moins de sachets plastiques, plus de réutilisable.',
    category: 'Astuce',
    body:
      "Apportez votre sac réutilisable au marché, refusez les sachets superflus, compostez les épluchures et donnez une seconde vie aux objets que vous ne voulez plus.",
    bgColor: '#5D4037',
  },
  {
    id: 't4',
    title: 'Le recyclage du plastique à Douala',
    excerpt: 'Ce qui peut être récupéré et valorisé.',
    category: 'Recyclage',
    body:
      "Les bouteilles PET, sachets propres et bidons peuvent être déposés aux points de collecte. Ils sont ensuite triés et transformés en granulats pour de nouveaux produits.",
    bgColor: '#1B5E20',
  },
];
