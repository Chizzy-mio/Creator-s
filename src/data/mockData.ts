import type { Conversation, Creator, Project } from '@/types';

const img = (id: string, width = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;

export const DEFAULT_COVER = img('photo-1498050108023-c5249f4df085');
export const DEFAULT_AVATAR = img('photo-1527980965255-d3b416303d12', 600);
export const DEFAULT_BANNER = img('photo-1500530855697-b586d89ba3ee', 1600);

export const ME_ID = 'me';

export const seedCreators: Creator[] = [
  {
    id: ME_ID,
    name: 'Guerlin',
    handle: '@guerlin',
    role: 'user',
    bio: 'Ici pour découvrir des projets et trouver avec qui les construire.',
    location: 'Paris',
    avatar: DEFAULT_AVATAR,
    banner: DEFAULT_BANNER,
    followers: 128,
  },
  {
    id: 'maya',
    name: 'Maya Chen',
    handle: '@maya.chen',
    role: 'creator',
    bio: 'Céramiste. Je tourne des pièces lumineuses pour les intérieurs calmes.',
    location: 'Lyon',
    avatar: img('photo-1534528741775-53994a69daeb', 600),
    banner: img('photo-1610701596007-11502861dcfa', 1600),
    followers: 18400,
  },
  {
    id: 'jonas',
    name: 'Jonas Keller',
    handle: '@jonas',
    role: 'creator',
    bio: 'Je construis Northwind, le carnet de route des équipes qui avancent en public.',
    location: 'Berlin',
    avatar: img('photo-1506794778202-cad84cf45f1d', 600),
    banner: img('photo-1497366216548-37526070297c', 1600),
    followers: 9200,
  },
  {
    id: 'ines',
    name: 'Inès Diallo',
    handle: '@ines.dia',
    role: 'creator',
    bio: 'Direction artistique pour les maisons qui ont quelque chose à dire.',
    location: 'Dakar · Paris',
    avatar: img('photo-1524504388940-b1c1722653e1', 600),
    banner: img('photo-1524758631624-e2822e304c36', 1600),
    followers: 12600,
  },
  {
    id: 'helio',
    name: 'Camille Ortega',
    handle: '@helio',
    role: 'creator',
    bio: 'Helio Foods relie les champs du matin aux tables du quartier.',
    location: 'Nantes',
    avatar: img('photo-1544005313-94ddf0286df2', 600),
    banner: img('photo-1464226184884-fa280b87c399', 1600),
    followers: 6400,
  },
  {
    id: 'ariel',
    name: 'Ariel Costa',
    handle: '@arielcosta',
    role: 'creator',
    bio: 'Compositeur. Sessions live, partitions ouvertes, une communauté qui joue avec moi.',
    location: 'Lisbonne',
    avatar: img('photo-1507003211169-0a1dd7228f2d', 600),
    banner: img('photo-1511379938547-c1f69419868d', 1600),
    followers: 24100,
  },
];

export const seedProjects: Project[] = [
  {
    id: 'lumen',
    creatorId: 'maya',
    title: 'Atelier Lumen',
    summary: 'Des objets lumineux, tournés à la main, pour les intérieurs qui respirent.',
    body: `# Une lumière que l’on peut tenir
Chaque pièce part d’un bol d’argile et d’une intention simple : éclairer sans éblouir.

**Ce que je cherche**
• Un studio photo pour la prochaine collection
• Un partenaire retail à Paris ou Lyon
• Des retours francs sur les formes

La boutique ouvre ses précommandes le mois prochain. [Voir les pièces](https://images.unsplash.com/photo-1610701596007-11502861dcfa)`,
    type: 'Artiste',
    cover: img('photo-1610701596007-11502861dcfa'),
    gallery: [
      img('photo-1610701596007-11502861dcfa'),
      img('photo-1565193566173-7a0ee3dbe261'),
      img('photo-1493106641515-6b5631de4bb9'),
    ],
    likes: 2380,
    liked: false,
    comments: [
      {
        id: 'c1',
        authorId: 'ines',
        text: 'La dernière lampe a une ligne très juste. Je peux te proposer un shooting en lumière du nord.',
        time: '2 h',
      },
      {
        id: 'c2',
        authorId: 'helio',
        text: 'On aurait une table pour trois pièces dans notre épicerie le samedi. Je t’écris.',
        time: '5 h',
      },
    ],
    reposts: 186,
    reposted: false,
    tags: ['céramique', 'objet', 'collection'],
    website: 'atelierlumen.co',
    createdAt: 5,
  },
  {
    id: 'northwind',
    creatorId: 'jonas',
    title: 'Northwind',
    summary: 'Le carnet de route des équipes qui construisent en public, semaine après semaine.',
    body: `# Construire, et le montrer
Northwind est un journal d’équipe : décisions, doutes, et ce qui a vraiment avancé.

**La collaboration ouverte**
• Une rédactrice ou un rédacteur produit
• Un designer pour le mode lecture
• Des équipes prêtes à tenir leur journal pendant 30 jours

*On ne publie pas une performance. On publie le travail.*`,
    type: 'Startup',
    cover: img('photo-1522071820081-009f0129c71c'),
    gallery: [img('photo-1522071820081-009f0129c71c'), img('photo-1553877522-43269d4ea984')],
    likes: 5120,
    liked: true,
    comments: [
      {
        id: 'c3',
        authorId: 'ariel',
        text: 'Le mode lecture me parle. Je tiens déjà un journal de studio, je peux tester la beta.',
        time: '1 j',
      },
    ],
    reposts: 640,
    reposted: false,
    tags: ['produit', 'build in public'],
    website: 'northwind.app',
    createdAt: 4,
  },
  {
    id: 'maison-dia',
    creatorId: 'ines',
    title: 'Maison Dia',
    summary: 'Des identités visuelles pour les maisons qui ont une voix, pas seulement un logo.',
    body: `# Une maison, une voix
Maison Dia accompagne les marques qui veulent être reconnues au premier regard, et lues jusqu’au bout.

**Disponible ce trimestre**
• Identité complète pour une maison de produit
• Direction de ton pour une levée
• Une collaboration longue avec un studio photo

Écris-moi avec le nom du projet et ce que tu refuses de faire.`,
    type: 'Freelance',
    cover: img('photo-1561070791-2526d30994b5'),
    gallery: [img('photo-1561070791-2526d30994b5'), img('photo-1524758631624-e2822e304c36')],
    likes: 1740,
    liked: false,
    comments: [
      {
        id: 'c4',
        authorId: 'jonas',
        text: 'On a besoin de quelqu’un qui sait dire non à un moodboard. Je t’envoie le brief.',
        time: '3 h',
      },
    ],
    reposts: 210,
    reposted: true,
    tags: ['identité', 'direction artistique'],
    website: 'maisondia.com',
    createdAt: 3,
  },
  {
    id: 'helio-foods',
    creatorId: 'helio',
    title: 'Helio Foods',
    summary: 'Une épicerie de saison, du champ au quartier, sans liste d’attente opaque.',
    body: `# Le champ, le matin même
Helio relie huit fermes à une épicerie de quartier. Le menu change avec la météo, pas avec un entrepôt.

**On ouvre deux places**
• Un associé logistique pour les tournées du mardi
• Un illustrateur pour les étiquettes de la saison froide

Les prix restent ceux du producteur. On ajoute seulement le chemin.`,
    type: 'Société',
    cover: img('photo-1542838132-92c53300491e'),
    gallery: [img('photo-1542838132-92c53300491e'), img('photo-1488459716781-31db52582fe9')],
    likes: 980,
    liked: false,
    comments: [],
    reposts: 74,
    reposted: false,
    tags: ['alimentation', 'local'],
    website: 'heliofoods.fr',
    createdAt: 2,
  },
  {
    id: 'costa-club',
    creatorId: 'ariel',
    title: 'Costa Club',
    summary: 'Des sessions live et des partitions ouvertes, pour jouer avec la pièce plutôt que de la regarder.',
    body: `# Jouer avec, pas seulement écouter
Chaque vendredi, une pièce courte. La partition est publique. Les meilleures variations reviennent le mois suivant.

**Je cherche**
• Une violoncelliste pour la session de janvier
• Un monteur son pour les captations
• Une salle de 80 places à Lisbonne ou Paris

*La prochaine pièce s’appelle Marée basse.*`,
    type: 'Artiste',
    cover: img('photo-1511379938547-c1f69419868d'),
    gallery: [img('photo-1511379938547-c1f69419868d'), img('photo-1514320291840-2e0a9bf2a9ae')],
    likes: 8600,
    liked: false,
    comments: [
      {
        id: 'c5',
        authorId: 'maya',
        text: 'Marée basse, c’est un très beau titre. Je peux filmer une session si tu passes à Lyon.',
        time: '6 h',
      },
    ],
    reposts: 1204,
    reposted: false,
    tags: ['musique', 'live', 'partition'],
    createdAt: 1,
  },
];

export const seedConversations: Conversation[] = [
  {
    id: 'jonas',
    participantId: 'jonas',
    preview: 'On ouvre une place rédaction. Tu veux le brief ?',
    time: '12 min',
    unread: true,
    collab: true,
    messages: [
      {
        id: 'm1',
        from: 'them',
        text: 'Salut. On tient Northwind depuis quatre mois et il nous manque une voix claire.',
        time: 'Hier',
      },
      {
        id: 'm2',
        from: 'them',
        text: 'On ouvre une place rédaction. Tu veux le brief ?',
        time: '12 min',
        projectId: 'northwind',
      },
    ],
  },
  {
    id: 'ines',
    participantId: 'ines',
    preview: 'Je t’envoie trois directions, tu me dis celle qui sonne faux.',
    time: 'Hier',
    unread: false,
    collab: false,
    messages: [
      {
        id: 'm3',
        from: 'me',
        text: 'Maison Dia, la dernière série est très tenue. Tu prends des collaborations courtes ?',
        time: 'Hier',
      },
      {
        id: 'm4',
        from: 'them',
        text: 'Je t’envoie trois directions, tu me dis celle qui sonne faux.',
        time: 'Hier',
      },
    ],
  },
  {
    id: 'maya',
    participantId: 'maya',
    preview: 'La pièce verte est encore disponible.',
    time: 'Lun.',
    unread: true,
    collab: false,
    messages: [
      {
        id: 'm5',
        from: 'them',
        text: 'La pièce verte est encore disponible. Je peux la réserver jusqu’à vendredi.',
        time: 'Lun.',
        projectId: 'lumen',
      },
    ],
  },
];

export const INITIAL_SAVED = ['maison-dia'];
