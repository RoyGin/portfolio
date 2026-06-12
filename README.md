# /assets — arborescence

Images intégrées au portfolio, extraites du CV de Jean Murat.

```
assets/
├── favicon/
│   └── favicon.svg              → favicon du site (initiales JM)
└── img/
    ├── portrait.jpg             → photo "À propos" (recadrée carrée, rendu rond)
    ├── certification-psm1.png   → badge Professional Scrum Master I (Scrum.org)
    ├── facilitation.jpg         → carte service « Scrum Master & facilitation »
    ├── retrospective.jpg        → carte service « Pilotage & PMO »
    └── collaboration.jpg        → carte service « Coaching & formation agile »
```

## Remplacer une image
Garde le même nom de fichier (ou mets à jour le `src` correspondant dans
`index.html`). Ratios conseillés : **carré** pour `portrait.jpg`, **large**
(bandeau) pour les visuels de cartes — `object-fit: cover` recadre proprement.

## À personnaliser dans index.html / footer
- **E-mail** : `contact@jmteam-conseil.fr` est un espace réservé — à remplacer.
- **Liens réseaux** : LinkedIn et Malt pointent vers les pages d'accueil ;
  remplace-les par tes URL de profil.
- **Téléphone** : non présent dans le CV, donc non affiché — à ajouter au besoin.
