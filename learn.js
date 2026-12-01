// Onglet « Apprendre » : fiches pratiques pour la formation et l'évaluation pratique (catégorie 3).
// Types de blocs : p (paragraphe), list (termes + définitions), steps (étapes numérotées),
// check (checklist à cocher, sauvegardée), table, tip (encadré), qa (question / réponse à révéler), html.

const CHARIOT_SVG = `
<svg viewBox="0 0 380 250" class="diagram" role="img" aria-label="Schéma d'un chariot élévateur frontal vu de côté, avec les éléments numérotés">
  <line x1="10" y1="216" x2="370" y2="216" class="d-ground"/>
  <!-- contrepoids -->
  <path d="M38 118 Q30 118 30 130 L30 196 Q30 204 40 204 L92 204 L92 118 Z" class="d-cw"/>
  <!-- châssis -->
  <rect x="90" y="138" width="155" height="62" rx="8" class="d-body"/>
  <!-- protège-conducteur -->
  <path d="M104 138 L116 44 L212 44 L222 138" class="d-guard"/>
  <line x1="112" y1="44" x2="216" y2="44" class="d-guard-top"/>
  <!-- siège -->
  <path d="M128 138 L128 112 Q128 104 136 104 L140 104 L140 126 L162 126 L162 138 Z" class="d-seat"/>
  <!-- volant -->
  <line x1="196" y1="136" x2="186" y2="106" class="d-steer"/>
  <ellipse cx="185" cy="104" rx="13" ry="4" class="d-steer-wheel"/>
  <!-- vérin d'inclinaison -->
  <line x1="226" y1="160" x2="252" y2="150" class="d-tilt"/>
  <!-- mât -->
  <rect x="252" y="28" width="9" height="178" class="d-mast"/>
  <rect x="263" y="40" width="7" height="166" class="d-mast2"/>
  <!-- vérin de levage -->
  <rect x="246" y="70" width="5" height="134" class="d-cyl"/>
  <!-- chaîne -->
  <line x1="273" y1="40" x2="273" y2="150" class="d-chain"/>
  <!-- dosseret -->
  <rect x="274" y="92" width="10" height="56" class="d-backrest"/>
  <line x1="274" y1="106" x2="284" y2="106" class="d-thin"/><line x1="274" y1="120" x2="284" y2="120" class="d-thin"/><line x1="274" y1="134" x2="284" y2="134" class="d-thin"/>
  <!-- tablier -->
  <rect x="274" y="148" width="10" height="44" class="d-carriage"/>
  <!-- fourche -->
  <path d="M284 152 L291 152 L291 202 L362 202 L362 208 L284 208 Z" class="d-fork"/>
  <!-- roues -->
  <circle cx="226" cy="190" r="26" class="d-wheel"/><circle cx="226" cy="190" r="9" class="d-hub"/>
  <circle cx="78" cy="196" r="20" class="d-wheel"/><circle cx="78" cy="196" r="7" class="d-hub"/>

  <!-- repères -->
  <g class="d-tags">
    <line x1="256" y1="28" x2="256" y2="16"/><circle cx="256" cy="12" r="9"/><text x="256" y="16">1</text>
    <line x1="246" y1="84" x2="232" y2="78"/><circle cx="226" cy="76" r="9"/><text x="226" y="80">2</text>
    <line x1="273" y1="62" x2="296" y2="54"/><circle cx="304" cy="52" r="9"/><text x="304" y="56">3</text>
    <line x1="284" y1="170" x2="312" y2="170"/><circle cx="320" cy="170" r="9"/><text x="320" y="174">4</text>
    <line x1="284" y1="108" x2="312" y2="96"/><circle cx="320" cy="94" r="9"/><text x="320" y="98">5</text>
    <line x1="330" y1="205" x2="338" y2="228"/><circle cx="340" cy="236" r="9"/><text x="340" y="240">6</text>
    <line x1="164" y1="44" x2="164" y2="28"/><circle cx="164" cy="20" r="9"/><text x="164" y="24">7</text>
    <line x1="40" y1="140" x2="24" y2="106"/><circle cx="22" cy="98" r="9"/><text x="22" y="102">8</text>
    <line x1="78" y1="216" x2="78" y2="226"/><circle cx="78" cy="236" r="9"/><text x="78" y="240">9</text>
    <line x1="226" y1="216" x2="226" y2="226"/><circle cx="226" cy="236" r="9"/><text x="226" y="240">10</text>
    <line x1="240" y1="155" x2="236" y2="128"/><circle cx="236" cy="120" r="9"/><text x="236" y="124">11</text>
  </g>
</svg>`;

const LEARN = {
  title: "Fiches pratiques · Catégorie 3",
  intro: "L'essentiel à connaître avant la formation et l'évaluation pratique : les éléments du chariot, les commandes, la prise de poste, la conduite et la fin de poste.",
  sections: [
    {
      id: "bref", icon: "🚜", title: "Le chariot cat. 3 en bref", sub: "Ce qui change par rapport au 1B",
      blocks: [
        { type: "p", text: "La catégorie 3 concerne les <b>chariots élévateurs frontaux en porte-à-faux</b>, d'une capacité jusqu'à <b>6 tonnes</b>." },
        { type: "list", items: [
          ["Assis", "Contrairement au 1B où l'on est debout ou de côté, on conduit assis, ceinture bouclée."],
          ["Plus lourd et plus large", "Le contrepoids à l'arrière équilibre la charge portée à l'avant."],
          ["Tourne par l'arrière", "Les roues directrices sont à l'arrière : en virage, l'arrière balaie fortement vers l'extérieur."],
        ] },
        { type: "tip", text: "Si tu as déjà le 1B, la logique de sécurité, les vérifications et la rigueur attendue par l'examinateur sont les mêmes." },
      ],
    },
    {
      id: "anatomie", icon: "🔩", title: "Anatomie du chariot", sub: "Le vocabulaire à connaître",
      blocks: [
        { type: "p", text: "Si l'examinateur te demande de montrer un élément, voici comment il s'appelle." },
        { type: "html", html: CHARIOT_SVG },
        { type: "list", numbered: true, items: [
          ["Le mât", "La structure verticale à l'avant. Duplex (2 éléments) ou triplex (3 éléments, pour lever plus haut)."],
          ["Les vérins de levage", "Verticaux, le long du mât : ils font monter et descendre les fourches."],
          ["Les chaînes de levage", "Sur le mât, elles entraînent le tablier. À vérifier visuellement : tension et graissage."],
          ["Le tablier porte-fourches", "La pièce qui monte et descend le long du mât, sur laquelle sont accrochées les fourches."],
          ["Le dosseret d'appui de charge", "La grille fixée sur le tablier, qui empêche une charge haute de basculer vers toi."],
          ["Les bras de fourche", "Le talon (l'angle à 90°), la partie verticale avec les crochets et le doigt de verrouillage, et la partie horizontale."],
          ["Le protège-conducteur", "Le toit de protection, la cage métallique au-dessus de ta tête."],
          ["Le contrepoids", "Le gros bloc de fonte à l'arrière, qui équilibre le poids de la charge à l'avant."],
          ["L'essieu directeur", "À l'arrière : ce sont les roues qui tournent."],
          ["L'essieu moteur", "À l'avant : ce sont les roues qui entraînent le chariot."],
          ["Les vérins d'inclinaison", "À la base du mât, sous le plancher : ils penchent le mât en avant ou en arrière."],
        ] },
      ],
    },
    {
      id: "poste", icon: "🕹️", title: "Le poste de conduite", sub: "Pédales, volant et manettes",
      blocks: [
        { type: "tip", text: "La disposition varie selon les modèles : repère toujours les pictogrammes sur les commandes avant de démarrer." },
        { type: "h", text: "Aux pieds (de gauche à droite)" },
        { type: "html", html: `<div class="pedals">
          <div class="pedal"><span class="pedal-shape"></span><b>Approche lente</b><small>à gauche</small></div>
          <div class="pedal wide"><span class="pedal-shape"></span><b>Frein</b><small>au milieu</small></div>
          <div class="pedal"><span class="pedal-shape"></span><b>Accélérateur</b><small>à droite</small></div>
        </div>` },
        { type: "list", items: [
          ["Pédale d'approche lente", "Sur un thermique ou un hydrostatique : elle permet de monter le régime moteur pour lever vite, tout en faisant avancer le chariot très doucement."],
          ["Pédale de frein", "Large, au milieu."],
          ["Accélérateur", "À droite."],
        ] },
        { type: "tip", text: "Sur certains chariots électriques récents, il n'y a que deux pédales : frein à gauche, accélérateur à droite." },
        { type: "h", text: "Au volant" },
        { type: "list", items: [
          ["Volant avec boule", "Tiens la boule de la main gauche : la main droite reste libre pour les manettes hydrauliques."],
          ["Inverseur de marche", "Marche avant / neutre / marche arrière. Souvent un petit levier à gauche sous le volant, parfois un bouton sur la première manette."],
          ["Frein de parking", "À gauche du siège ou sur le tableau de bord."],
        ] },
        { type: "h", text: "À droite du siège : les manettes hydrauliques" },
        { type: "table", head: ["Manette", "Tirer vers soi", "Pousser"], rows: [
          ["1 · Levage", "Monter les fourches", "Descendre les fourches"],
          ["2 · Inclinaison", "Mât en arrière (charge sécurisée)", "Mât en avant (dépose)"],
          ["3 · TDL (tablier à déplacement latéral)", "Décaler les fourches à gauche ou à droite, selon le modèle", ""],
        ] },
        { type: "list", items: [
          ["Le TDL", "Il décale les fourches sans bouger le chariot. Indispensable pour viser les entrées de palette."],
          ["Arrêt d'urgence", "Le « coup de poing » rouge, toujours à portée de la main droite, près des manettes."],
        ] },
      ],
    },
    {
      id: "prise", icon: "✅", title: "La prise de poste", sub: "Notée dès la première minute",
      blocks: [
        { type: "tip", text: "Fais le tour du chariot en parlant à voix haute, ou en montrant clairement que tu regardes chaque élément." },
        { type: "check", id: "prise-docs", title: "Documents", items: [
          "Carnet de maintenance présent, à jour, sans anomalie bloquante",
          "Notice d'utilisation présente",
          "Rapport de VGP valide (vérification tous les 6 mois)",
          "Plaque de charge repérée (près du poste de conduite) : capacité selon la hauteur et le centre de gravité",
        ] },
        { type: "check", id: "prise-tour", title: "Tour du chariot, à l'arrêt", items: [
          "Fourches et tablier : pas de fissure ni de déformation",
          "Doigts de verrouillage des fourches présents et en bon état",
          "Mât et vérins : pas de fuite d'huile (au sol, sur les tiges de vérins)",
          "Chaînes bien tendues et graissées",
          "Flexibles hydrauliques ni pincés, ni craquelés",
          "Roues : pas d'arrachement, pas de corps étranger (film plastique enroulé…), écrous en place",
          "Protège-conducteur non déformé",
          "Rétroviseur, gyrophare et feux en état (si équipé)",
        ] },
        { type: "check", id: "prise-energie", title: "Énergie (selon le chariot)", items: [
          "Électrique : niveau de charge, propreté, cosses non oxydées, batterie bien branchée",
          "GPL : bouteille bien arrimée, tuyau en bon état, robinet de gaz ouvert",
          "Diesel : niveaux d'huile moteur, de liquide de refroidissement et de carburant",
        ] },
        { type: "check", id: "prise-install", title: "Installation au poste", items: [
          "Monter avec 3 points d'appui (deux mains sur les poignées, un pied sur le marchepied, jamais en tirant sur le volant)",
          "Régler le siège (et le poids si siège suspendu) et le volant",
          "Boucler la ceinture, même pour avancer de 2 mètres",
        ] },
        { type: "check", id: "prise-essais", title: "Essais à vide avant de partir", items: [
          "Mettre le contact et vérifier les voyants du tableau de bord",
          "Tester l'avertisseur sonore (klaxon)",
          "Tester les mouvements à vide : lever un peu, incliner avant/arrière, déplacement latéral",
          "Démarrer doucement et tester le frein de service et le frein de parking sur 1 mètre",
        ] },
        { type: "tip", warn: true, text: "Oublier la ceinture est une faute grave à l'évaluation, même pour un déplacement très court." },
      ],
    },
    {
      id: "conduite", icon: "🛣️", title: "Les réflexes de conduite", sub: "Pour éviter les fautes éliminatoires",
      blocks: [
        { type: "list", items: [
          ["Position de transport", "Fourches à 15–20 cm du sol, mât incliné en arrière (en butée). Jamais fourches hautes, ni mât droit ou penché en avant."],
          ["Le balayage arrière", "Quand tu tournes le volant à droite, l'arrière part fort à gauche. Regarde le contrepoids avant de braquer dans une allée étroite ou près d'un rack."],
          ["Charge qui masque la vue", "Roule en marche arrière, en regardant directement par-dessus ton épaule dans le sens de la marche, pas seulement dans le rétroviseur."],
          ["Intersection, porte, zone sans visibilité", "Ralentir, klaxonner, regarder."],
        ] },
      ],
    },
    {
      id: "palette", icon: "📦", title: "Prendre et déposer une palette", sub: "Le geste propre, étape par étape",
      blocks: [
        { type: "h", text: "Prendre une palette" },
        { type: "steps", items: [
          "S'arrêter face à l'emplacement, pied sur le frein (ou frein de parking).",
          "Mettre le mât à la verticale.",
          "Lever les fourches à la hauteur des entrées de la palette.",
          "Avancer doucement jusqu'à ce que la palette touche le talon des fourches.",
          "Lever légèrement pour décoller la palette (10–15 cm si elle est au sol).",
          "Incliner le mât vers l'arrière.",
          "Regarder derrière soi et reculer doucement pour dégager la palette.",
          "S'arrêter, puis redescendre la charge à 15–20 cm du sol avant de repartir.",
        ] },
        { type: "h", text: "Déposer une palette" },
        { type: "steps", items: [
          "S'arrêter face à l'emplacement, charge basse.",
          "Lever la charge un peu au-dessus de la hauteur de dépose.",
          "Avancer doucement jusqu'à l'aplomb de l'emplacement.",
          "Remettre le mât à la verticale, puis descendre pour poser la palette.",
          "Regarder derrière soi et reculer pour dégager les fourches.",
          "S'arrêter, puis redescendre les fourches en position de transport.",
        ] },
        { type: "tip", text: "On ne lève et on ne descend jamais une charge en roulant : toujours chariot à l'arrêt." },
      ],
    },
    {
      id: "fin", icon: "🅿️", title: "La fin de poste", sub: "Toujours évaluée à la fin du parcours",
      blocks: [
        { type: "tip", text: "Ne relâche pas ton attention : c'est souvent là qu'on perd des points bêtement." },
        { type: "check", id: "fin-poste", title: "Dans l'ordre", items: [
          "Stationner sur l'aire prévue (jamais devant une issue de secours, un extincteur, une armoire électrique, ni sur une voie de circulation)",
          "Mettre les roues droites",
          "Mettre l'inverseur au neutre",
          "Serrer le frein de parking",
          "Descendre les fourches à plat au sol et incliner légèrement le mât en avant pour que les pointes touchent le sol",
          "Couper le contact et retirer la clé (et fermer le robinet de gaz si chariot GPL)",
          "Détacher la ceinture et descendre face au chariot avec 3 points d'appui (ne jamais sauter)",
          "Faire un tour visuel (pas de fuite) et signaler toute anomalie",
        ] },
      ],
    },
    {
      id: "situations", icon: "🎯", title: "Mises en situation", sub: "Réfléchis, puis révèle la réponse",
      blocks: [
        { type: "qa", items: [
          ["Prise de poste : tu repères une petite flaque d'huile claire sous le mât, près de la roue avant. Que fais-tu ?",
           "Tu ne démarres pas. Tu cherches d'où vient la fuite (vérin, flexible…), tu la signales à l'examinateur ou à ton responsable, et tu la notes. Une fuite hydraulique peut annoncer une défaillance du levage, et rend le sol glissant : le chariot n'est pas utilisé tant qu'il n'a pas été vérifié."],
          ["Tu veux incliner le mât en arrière pour sécuriser une palette, puis utiliser le TDL pour aligner tes fourches. Comment agis-tu sur les manettes ?",
           "Inclinaison : tu <b>tires vers toi</b> la 2ᵉ manette. TDL : tu actionnes la 3ᵉ manette dans le sens où tu veux décaler les fourches (vérifie le pictogramme, le sens varie selon les modèles)."],
          ["Tu dois déplacer sur 15 m une palette haute, qui dépasse au-dessus du dosseret. Quelle est la règle pour le sens de marche et la hauteur des fourches ?",
           "La charge masque la vue : tu roules en <b>marche arrière</b>, en regardant par-dessus ton épaule dans le sens de la marche. Fourches à 15–20 cm du sol et mât incliné en arrière. Tu ralentis et klaxonnes aux intersections."],
          ["Fin de poste : chariot garé sur l'aire prévue, neutre mis, frein à main serré. Quelles sont les dernières étapes ?",
           "1) Fourches à plat au sol, pointes au sol (mât légèrement incliné en avant). 2) Couper le contact et retirer la clé (et fermer le robinet de gaz si GPL). 3) Détacher la ceinture et descendre face au chariot avec 3 points d'appui. Puis un tour visuel et le signalement des anomalies."],
        ] },
      ],
    },
  ],
};
