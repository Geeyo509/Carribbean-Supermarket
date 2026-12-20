/* ==========================================================
   Choix proposés pour chaque article du catalogue
   Format :  'Nom de l'article': [ 'Produit', ['Produit', 'mots-clés de recherche'], … ]
   Les mots-clés (facultatifs) aident la recherche : ex. "shampoo" trouve "Shampooing".
   ========================================================== */
window.CS_OPTIONS = {

  /* ---------- PRODUITS COSMÉTIQUES ---------- */
  'Soins visage & corps': [
    'Crème visage',
    'Nettoyant visage',
    'Masque visage',
    'Lotion corporelle',
    'Crème pour le corps',
    'Huile de corps',
    ['Beurre de karité', 'karite shea'],
    ['Gel douche', 'gel bain douche'],
    'Savon',
    'Savon liquide',
    ['Shampooing', 'shampoo shampooing cheveux'],
    ['Après-shampooing', 'apres shampoo conditioner cheveux'],
    ['Soin capillaire', 'cheveux masque huile'],
    ['Crème solaire', 'soleil protection'],
    ['Déodorant', 'deo anti-transpirant'],
    'Baume à lèvres'
  ],

  'Maquillage': [
    'Fond de teint',
    'Poudre',
    'Rouge à lèvres',
    'Gloss',
    'Mascara',
    'Eye-liner',
    'Crayon à sourcils',
    'Fard à paupières',
    'Blush',
    'Vernis à ongles',
    'Dissolvant',
    'Faux cils',
    'Pinceaux de maquillage'
  ],

  'Parfums': [
    'Parfum femme',
    'Parfum homme',
    'Eau de toilette',
    'Eau de Cologne',
    'Brume corporelle',
    'Coffret parfum'
  ],

  'Bébé & hygiène': [
    'Couches',
    'Lingettes bébé',
    'Lait de toilette bébé',
    ['Shampooing bébé', 'shampoo'],
    'Savon bébé',
    'Crème pour le change',
    'Talc',
    'Dentifrice',
    'Brosse à dents',
    'Coton-tiges'
  ],

  /* ---------- PÂTISSERIE & BOULANGERIE ---------- */
  'Tartelettes aux fruits': [
    'Tartelette aux fraises',
    'Tartelette au citron',
    'Tartelette aux pommes',
    'Tartelette à la mangue',
    'Tartelette au chocolat'
  ],

  'Baguettes': [
    'Baguette nature',
    'Baguette complète',
    'Pain de mie',
    'Pain aux céréales',
    'Pain à hamburger'
  ],

  'Pâtes fraîches': [
    'Spaghetti frais',
    'Tagliatelles fraîches',
    'Raviolis frais',
    'Lasagnes fraîches',
    'Gnocchis'
  ],

  'Croissants & pains au chocolat': [
    'Croissant nature',
    'Croissant au beurre',
    'Pain au chocolat',
    'Pain aux raisins',
    'Chausson aux pommes'
  ],

  /* ---------- DESSERTS ---------- */
  'Gâteaux festifs': [
    ["Gâteau d'anniversaire", 'anniversaire'],
    'Gâteau de mariage',
    'Gâteau au chocolat',
    'Gâteau à la vanille',
    ['Gâteau personnalisé', 'sur commande']
  ],

  'Douceurs glacées': [
    'Glace vanille',
    'Glace chocolat',
    'Glace fraise',
    'Sorbet',
    'Coupe glacée',
    'Bâtonnets glacés'
  ],

  'Cupcakes & muffins': [
    'Cupcakes à la vanille',
    'Cupcakes au chocolat',
    'Muffins au chocolat',
    'Muffins aux myrtilles',
    'Brownies'
  ],

  'Douceurs haïtiennes': [
    'Pain patate',
    ['Dous makos', 'doux makos lait'],
    ['Dous kokoye', 'doux coco noix'],
    ['Tablèt pistach', 'tablet cacahuete arachide']
  ],

  /* ---------- VIANDES ---------- */
  'Viandes fraîches': [
    ['Bœuf haché', 'boeuf hache'],
    ['Steak de bœuf', 'boeuf'],
    'Poulet entier',
    'Cuisses de poulet',
    'Ailes de poulet',
    'Côtelettes de porc',
    'Porc pour griot',
    'Cabri'
  ],

  'Prêt à griller': [
    'Brochettes',
    'Poulet mariné',
    'Saucisses',
    'Steak mariné',
    'Côtes levées'
  ],

  'Plats pré-cuisinés': [
    'Poulet rôti',
    'Griot',
    'Lasagnes',
    'Pâtes préparées',
    'Plat du jour'
  ],

  'Poissons & fruits de mer': [
    'Poisson entier',
    'Filet de poisson',
    'Saumon',
    'Thon',
    'Crevettes',
    'Langouste'
  ],

  /* ---------- FRUITS & LÉGUMES ---------- */
  'Légumes': [
    'Tomates',
    'Carottes',
    'Oignons',
    'Poivrons',
    'Choux',
    'Concombres',
    'Aubergines',
    'Pommes de terre',
    'Piments'
  ],

  'Fruits tropicaux': [
    'Mangues',
    'Ananas',
    'Bananes',
    'Avocats',
    'Papayes',
    'Pastèques',
    'Noix de coco',
    'Oranges',
    'Citrons verts'
  ],

  'Herbes aromatiques': [
    'Persil',
    'Thym',
    'Basilic',
    'Coriandre',
    'Menthe',
    'Ciboulette'
  ],

  'Salades prêtes': [
    'Salade verte',
    'Salade de crudités',
    'Salade de fruits',
    'Salade de chou'
  ],

  /* ---------- BOISSONS ---------- */
  'Vins & spiritueux': [
    'Vin rouge',
    'Vin blanc',
    'Vin rosé',
    'Champagne',
    'Vodka',
    'Whisky',
    'Rhum',
    'Bière'
  ],

  'Sodas & boissons': [
    'Cola',
    'Soda orange',
    'Soda citron',
    'Eau minérale',
    'Eau pétillante',
    'Thé glacé',
    'Boisson sans sucre'
  ],

  'Jus naturels': [
    "Jus d'orange",
    'Jus de mangue',
    "Jus d'ananas",
    'Jus de citron',
    'Jus de goyave',
    'Jus de fruit de la passion'
  ],

  'Boissons énergétiques': [
    'Boisson énergétique',
    'Boisson énergétique sans sucre',
    'Boisson isotonique'
  ],

  /* ---------- ARTICLES DE MAISON ---------- */
  'Entretien': [
    'Détergent',
    'Eau de Javel',
    'Nettoyant multi-surfaces',
    'Liquide vaisselle',
    'Lessive',
    'Adoucissant',
    'Désinfectant',
    'Papier toilette',
    'Sacs poubelle',
    'Éponges',
    'Balai et serpillière'
  ],

  'Cuisine': [
    'Casseroles',
    'Poêles',
    'Couteaux de cuisine',
    'Assiettes',
    'Verres',
    'Couverts',
    'Ustensiles de cuisine',
    'Plats de cuisson',
    'Bouilloire'
  ],

  'Rangement': [
    'Boîtes de rangement',
    'Paniers',
    'Cintres',
    'Étagères',
    'Bacs en plastique',
    'Organisateurs'
  ],

  'Linge & déco': [
    'Draps',
    'Serviettes de bain',
    'Couvertures',
    'Rideaux',
    'Coussins',
    'Cadres photos',
    'Bougies'
  ],

  /* ---------- PRODUITS PHARMACEUTIQUES ---------- */
  'Premiers soins': [
    'Pansements',
    'Compresses',
    'Bandes',
    'Sparadrap',
    'Alcool à 70°',
    'Eau oxygénée',
    'Gants jetables',
    'Thermomètre'
  ],

  'Vitamines & compléments': [
    'Vitamine C',
    'Vitamine D',
    'Multivitamines',
    'Oméga-3',
    'Magnésium',
    'Zinc',
    'Fer',
    'Vitamines pour enfants'
  ],

  'Hygiène': [
    'Gel hydroalcoolique',
    'Masques de protection',
    'Mouchoirs',
    'Serviettes hygiéniques',
    'Tampons',
    'Coton',
    'Bain de bouche'
  ],

  'Protection contre les IST/prevention grossesse': [
    'Préservatifs',
    'Test de grossesse',
    'Gel lubrifiant'
  ],

  /* ---------- ARTICLES SCOLAIRES ---------- */
  'Fournitures': [
    'Stylos',
    'Crayons',
    'Gommes',
    'Règles',
    'Taille-crayons',
    'Ciseaux',
    'Colle',
    'Surligneurs',
    'Marqueurs'
  ],

  'Sacs & cartables': [
    'Sac à dos',
    'Cartable',
    'Trousse',
    'Sac à lunch',
    'Gourde'
  ],

  'Cahiers & livres': [
    'Cahiers',
    'Cahiers de brouillon',
    'Carnets',
    'Livres de lecture',
    'Dictionnaires'
  ],

  'Loisirs créatifs': [
    'Crayons de couleur',
    'Feutres',
    'Peinture',
    'Pâte à modeler',
    'Livres de coloriage',
    'Puzzles'
  ],

  /* ---------- NOËL & AUTRES FÊTES ---------- */
  'Décorations de Noël': [
    'Sapin de Noël',
    'Boules de Noël',
    'Guirlandes',
    'Lumières de Noël',
    'Couronne de Noël',
    'Étoile de sapin'
  ],

  'Cadeaux Saint-Valentin': [
    'Roses',
    'Chocolats',
    'Peluches',
    'Cartes',
    'Coffret cadeau',
    'Ballons en forme de cœur'
  ],

  'Halloween': [
    'Citrouilles décoratives',
    "Costumes d'Halloween",
    "Masques d'Halloween",
    'Bonbons',
    "Décorations d'Halloween",
    "Toiles d'araignée"
  ],

  'Cadeaux de Noel': [
    'Jouets',
    'Peluches de Noël',
    'Coffrets cadeaux',
    'Chocolats de Noël',
    'Papier cadeau',
    'Cartes de vœux'
  ],

  /* ---------- SPORT & FITNESS ---------- */
  'Protéines': [
    ['Whey', 'proteine whey lactoserum'],
    'Protéine végétale',
    'Barres protéinées',
    'Créatine',
    'BCAA',
    'Gainer'
  ],

  'Équipements sportifs': [
    'Haltères',
    'Tapis de yoga',
    'Corde à sauter',
    'Bandes élastiques',
    'Gants de sport',
    'Ballon de fitness'
  ],

  'Ballons & jeux': [
    'Ballon de football',
    'Ballon de basket',
    'Ballon de volley',
    'Raquettes',
    'Jeux de plage',
    'Frisbee'
  ],

  'Accessoires': [
    'Gourde de sport',
    'Sac de sport',
    'Serviette de sport',
    'Bandeaux',
    'Chaussettes de sport'
  ],

  /* ---------- NOURRITURE POUR ANIMAUX ---------- */
  'Chiens & chats': [
    'Croquettes pour chiens',
    'Croquettes pour chats',
    'Nourriture humide pour chiens',
    'Pâtée pour chats',
    'Nourriture pour chiots',
    'Nourriture pour chatons'
  ],

  'Friandises & accessoires': [
    'Friandises pour chiens',
    'Friandises pour chats',
    'Os à mâcher',
    'Laisses',
    'Colliers',
    'Gamelles',
    'Jouets pour animaux',
    'Litière pour chat'
  ],

  'Nourriture pour oiseaux': [
    'Graines pour oiseaux',
    'Mélange pour perruches',
    'Mélange pour canaris',
    'Millet'
  ],

  'Nourriture pour tortues': [
    'Granulés pour tortues',
    'Bâtonnets pour tortues',
    'Crevettes séchées'
  ]

};
   
  /* ---------- Autres catégories : même format, ajoutez-les ici ----------
  , 'Nom de l'article': [ 'Produit 1', 'Produit 2', … ]
  */