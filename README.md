# Site vitrine — Jean Elie Yvan Koffi

Site vitrine statique responsive pour présenter les services de :
- Graphic Design
- UI / UX Design
- Office Software Assistant
- Visuels & intégration Front-end

## 1. Contenu du dossier

```text
portfolio-jean-elie/
├── index.html
├── formulaire.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── logo-jean-elie.jpg
    ├── office-suite.jpg
    ├── ui-ux-design.webp
    ├── graphic-design.jpg
    ├── frontend-development.jpg\n    ├── wave-logo.png\n    └── whatsapp.svg
```

## 2. Technologies

- HTML5 : structure et contenu des pages.
- CSS3 : couleurs, mise en page et responsive design.
- JavaScript : menu mobile, préselection du service, formulaire et copie du numéro Wave.
- Google Fonts : polices Manrope et DM Sans (connexion Internet requise pour les charger).

Aucune base de données ni aucun serveur n'est requis pour cette version statique.

## 3. Lancer le site sur un ordinateur

1. Décompresser `portfolio-jean-elie.zip`.
2. Ouvrir le dossier dans Visual Studio Code.
3. Ouvrir `index.html` dans un navigateur. L'extension Live Server de VS Code peut aussi être utilisée.
4. Tester les liens, le menu mobile, les formulaires et les boutons de contact.

Les fichiers HTML utilisent exactement les noms `style.css` et `script.js`. Les images sont chargées depuis le dossier `assets`.

## 4. Contacts configurés

- WhatsApp : `+255 0172258803` — lien `https://wa.me/255172258803`
- E-mail : `jeanelieyvankoffi@gmail.com`
- Numéro Wave communiqué : `+225 0172258803`

**À vérifier avant publication :** le numéro WhatsApp commence par +255 (indicatif de la Tanzanie), alors que le numéro Wave commence par +225 (indicatif de la Côte d'Ivoire). Vérifier que ce sont bien les deux numéros voulus et qu'ils sont actifs.

### Limite du formulaire

Le formulaire ne sauvegarde pas les données dans une base. Il prépare un e-mail via `mailto:` ou un message WhatsApp via `wa.me`. Le visiteur doit confirmer l'envoi dans son application.

### Limite Wave

Le bouton « Ouvrir Wave » ouvre le site Wave. Le numéro est copiable pour que le visiteur puisse le saisir dans l'application. Le pictogramme Wave utilisé est l’image fournie dans la conversation. Un vrai lien de paiement Wave prérempli nécessite un lien de paiement marchand généré par Wave Business ou une intégration de paiement sécurisée côté serveur. Ne jamais placer une clé API secrète dans `script.js`.

## 5. Tarifs

Les prix affichés sont des tarifs de départ provisoires :
- Graphic Design : 5 000 FCFA
- UI / UX Design : 15 000 FCFA
- Office Software Assistant : 2 000 FCFA
- Visuels & Front-end : 20 000 FCFA

Les modifier dans `index.html` avant publication si nécessaire.

## 6. Vérifications avant mise en ligne

- [ ] Confirmer les deux numéros de téléphone.
- [ ] Confirmer les tarifs.
- [ ] Vérifier les liens WhatsApp et e-mail sur téléphone.
- [ ] Vérifier que les images sont bien visibles.
- [ ] Tester le formulaire avec un e-mail configuré et WhatsApp installé.
- [ ] Tester l'affichage sur mobile et ordinateur.
- [ ] Obtenir un vrai lien Wave Business si un paiement direct en ligne est souhaité.

## 7. Publication

Le dossier peut être publié sur un hébergeur statique tel que GitHub Pages ou Netlify. Déposer le contenu du dossier (et conserver le dossier `assets`) dans le dépôt ou le site publié.
