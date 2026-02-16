# 🎭 Simulateur de Social Engineering

## Vue d'ensemble

Plateforme éducative interactive qui teste la vulnérabilité des utilisateurs aux techniques de manipulation psychologique utilisées en cybersécurité. Contrairement aux simulateurs techniques classiques, ce projet se concentre sur l'analyse psychologique approfondie des comportements et biais cognitifs.

## 🎯 Objectifs pédagogiques

- Sensibiliser aux techniques de social engineering (pretexting, phishing, tailgating)
- Identifier les biais cognitifs personnels qui rendent vulnérable aux attaques
- Fournir des recommandations personnalisées basées sur les neurosciences comportementales
- Développer des réflexes de sécurité via l'entraînement immersif

## ✨ Caractéristiques principales

### 8 scénarios immersifs couvrant toutes les techniques majeures
- **Pretexting** : Appel du support IT, technicien informatique
- **Phishing** : Email du CEO (CEO Fraud), appel bancaire frauduleux (vishing)
- **Tailgating** : Le livreur pressé
- **Baiting** : Clé USB trouvée, WiFi public piégé
- **Quid Pro Quo** : Enquête de satisfaction avec récompense

### Analyse psychologique approfondie
- Identification des biais cognitifs (autorité, urgence, empathie, réciprocité, etc.)
- Explications neuro-comportementales des réactions
- Références scientifiques (Kahneman, Milgram, Cialdini)

### Profil de vulnérabilité personnalisé
- Score global de résilience (0-100)
- Graphique radar des sensibilités par type de biais
- Top 3 des vulnérabilités principales

### Recommandations actionnables
- Plan d'action personnalisé par vulnérabilité
- Techniques concrètes de contre-mesure
- Pratiques de sécurité universelles

### Design immersif
- Interface moderne et engageante
- Animations et feedback visuels
- Expérience utilisateur soignée

## 📁 Structure du projet

```
social-engineering-simulator/
├── index.html          # Page principale
├── styles.css          # Styles et design
├── scenarios.js        # Base de données des scénarios
├── analysis.js         # Moteur d'analyse psychologique
├── app.js             # Logique principale de l'application
└── README.md          # Documentation
```

## 🚀 Installation et utilisation

### Utilisation locale simple

1. Télécharger tous les fichiers dans un même dossier
2. Ouvrir `index.html` dans un navigateur moderne (Chrome, Firefox, Safari, Edge)
3. Aucun serveur web nécessaire pour la version actuelle

### Déploiement en ligne

**Option 1 : GitHub Pages**
```bash
# Créer un repo GitHub
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/votre-username/social-engineering-sim.git
git push -u origin main

# Activer GitHub Pages dans Settings > Pages > Source: main branch
# URL : https://votre-username.github.io/social-engineering-sim/
```

**Option 2 : Netlify**
1. Créer un compte sur netlify.com
2. Glisser-déposer le dossier du projet
3. Site déployé en quelques secondes

**Option 3 : Vercel**
```bash
npm install -g vercel
vercel deploy
```

## 🎨 Personnalisation

### Ajouter de nouveaux scénarios

Éditer `scenarios.js` et ajouter un objet dans le tableau `SCENARIOS` :

```javascript
{
    id: "nouveau_scenario",
    titre: "Titre du scénario",
    categorie: "Pretexting", // ou Phishing, Tailgating, etc.
    difficulte: "débutant",
    contexte: {
        description: "Description immersive du scénario...",
        image: "📱", // Emoji ou chemin d'image
        indices_subtils: [
            "Indice 1",
            "Indice 2"
        ]
    },
    choix: [
        {
            id: "A",
            lettre: "A",
            texte: "Option A",
            consequence: "echec_critique", // ou succes_parfait, succes_partiel, etc.
            analyse: {
                biais: ["autorité", "urgence"],
                explication: "Analyse psychologique détaillée...",
                gravite: 10, // 0-10
                conseil: "Conseil de sécurité..."
            }
        }
        // ... autres choix
    ],
    debriefing: {
        statistiques_reelles: "Sources et stats...",
        technique_attaquant: "Explication de la technique...",
        contre_mesures: ["Mesure 1", "Mesure 2"]
    }
}
```

### Modifier les couleurs

Dans `styles.css`, éditer les variables CSS :

```css
:root {
    --primary-color: #2563eb;     /* Couleur principale */
    --secondary-color: #7c3aed;   /* Couleur secondaire */
    --success-color: #10b981;     /* Succès */
    --warning-color: #f59e0b;     /* Avertissement */
    --danger-color: #ef4444;      /* Danger */
    --bg-color: #0f172a;         /* Fond */
}
```

### Ajouter de nouveaux biais cognitifs

Dans `scenarios.js`, compléter l'objet `BIAIS_COGNITIFS` :

```javascript
const BIAIS_COGNITIFS = {
    "nouveau_biais": {
        nom: "Nom du biais",
        description: "Description...",
        reference: "Référence scientifique",
        icone: "🧠"
    }
};
```

## 🔮 Évolutions futures

### Court terme (Phase 2)
- [ ] Ajouter 3 scénarios supplémentaires (baiting, quid pro quo, etc.)
- [ ] Mode "rejouable" avec randomisation des scénarios
- [ ] Amélioration du graphique radar (couleurs par niveau de risque)
- [ ] Export PDF du rapport final
- [ ] Système de badges/achievements

### Moyen terme (Phase 3)
- [ ] Backend Firebase pour sauvegarde des profils
- [ ] Historique des tentatives et progression dans le temps
- [ ] Mode "défi" : comparaison avec d'autres utilisateurs
- [ ] Bibliothèque de ressources (articles, vidéos, formations)
- [ ] Quiz rapide de révision (flashcards)

### Long terme (Phase 4)
- [ ] Version entreprise avec scénarios personnalisables
- [ ] Dashboard administrateur pour suivre les équipes
- [ ] Intégration avec LMS (Learning Management Systems)
- [ ] API pour intégration dans d'autres outils de formation
- [ ] Certification "Résilient au Social Engineering"
- [ ] Version mobile native (React Native ou Flutter)
- [ ] Gamification avancée (niveaux, classements, récompenses)

## 📊 Utilisation en entreprise

### Cas d'usage professionnels

**1. Formation de sensibilisation**
- Session d'onboarding pour nouveaux employés
- Formation annuelle obligatoire de cybersécurité
- Exercice pratique après formation théorique

**2. Évaluation des risques humains**
- Identifier les profils les plus vulnérables dans l'équipe
- Adapter les formations selon les biais dominants
- Mesurer l'amélioration après formation

**3. Culture de sécurité**
- Exercice ludique lors de la semaine de la sécurité
- Compétition inter-équipes
- Support pour discussions sur les best practices

### Métriques d'impact

Le simulateur permet de mesurer :
- Taux de réussite global par équipe/département
- Biais cognitifs les plus répandus dans l'organisation
- Évolution des scores après formation
- ROI de la sensibilisation (réduction des incidents réels)

## 🎓 Références scientifiques

### Psychologie sociale
- **Stanley Milgram** (1963) - Expérience sur la soumission à l'autorité
- **Solomon Asch** (1951) - Expérience sur la conformité sociale
- **Robert Cialdini** - *Influence: Science and Practice* (principes de persuasion)

### Neurosciences comportementales
- **Daniel Kahneman** - *Thinking, Fast and Slow* (Système 1 vs Système 2)
- **Roy Baumeister** - Théorie de la fatigue décisionnelle (ego depletion)
- **Antonio Damasio** - Rôle des émotions dans la prise de décision

### Cybersécurité
- **Verizon Data Breach Investigations Report** (2024)
- **FBI IC3 Report** - Statistiques sur le Business Email Compromise
- **SANS Security Awareness Report**

## 💡 Valeur ajoutée pour ton portfolio

### Différenciation professionnelle
- **Position unique** : Neuropsychologue → Cybersécurité
- Démontre la compréhension du "human factor" (95% des incidents)
- Expertise en analyse comportementale appliquée à la sécurité

### Compétences techniques démontrées
- Développement web frontend (HTML/CSS/JavaScript)
- UX/UI design avec focus accessibilité
- Architecture logicielle (MVC pattern)
- Data visualization (graphiques radar)

### Storytelling en entretien
*"En tant que neuropsychologue, j'ai compris que la cybersécurité est avant tout un problème humain. J'ai créé ce simulateur pour transformer ma connaissance des biais cognitifs en outil concret de formation. Il ne teste pas la technique, mais la psychologie - ce qui fait la vraie différence en social engineering."*

## 📞 Contact et contribution

Ce projet est open source et les contributions sont bienvenues !

**Domaines de contribution possibles :**
- Nouveaux scénarios basés sur des cas réels
- Amélioration des analyses psychologiques
- Traductions (actuellement en français)
- Accessibilité (WCAG compliance)
- Intégration d'APIs tierces (Have I Been Pwned, etc.)

## 📜 Licence

MIT License - Libre d'utilisation, modification et distribution.

---

**Créé par Anna** - Neuropsychologue en transition vers la cybersécurité  
*"La meilleure défense contre le social engineering, c'est comprendre notre propre psychologie."*
