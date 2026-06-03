# Kim - Application de Gestion des Réclamations

Une application mobile complète pour le suivi des réclamations, convocations et accompagnement pédagogique.

## 🎯 Caractéristiques

- ✅ **3 types de demandes**: Réclamation, Convocation, Accompagnement
- ✅ **Formulaire complet**: Informations étudiant, problématique, date de résolution
- ✅ **Persistance des données**: Sauvegarde locale avec AsyncStorage
- ✅ **Consultation des dossiers**: Visualiser tous les enregistrements
- ✅ **Design moderne**: Interface intuitive et responsive
- ✅ **Statistiques**: Vue d'ensemble des dossiers

## 📱 Écrans

### Écran 1 - Menu Principal
- Trois boutons d'action pour choisir le type de demande
- Accès rapide aux enregistrements précédents

### Écran 2 - Informations Étudiant
- Saisie du nom de l'étudiant
- Promotion
- École

### Écran 3 - Problématique
- Zone de texte pour décrire le problème
- Compteur de caractères

### Écran 4 - Date de Résolution
- Sélection de la date de résolution
- Résumé complet du dossier
- Sauvegarde

### Écran 5 - Mes Enregistrements
- Liste complète des dossiers
- Statistiques globales
- Détails de chaque enregistrement

## 🚀 Installation

### Prérequis
- Node.js (v14+)
- npm ou yarn
- Expo CLI

### Étapes

1. **Cloner le repository**
```bash
git clone https://github.com/mariannepastureau-afk/kim-app.git
cd kim-app
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Démarrer l'application**
```bash
npm start
```

4. **Lancer sur Android ou iOS**
```bash
# Pour Android
npm run android

# Pour iOS
npm run ios

# Pour le web
npm run web
```

## 📦 Dépendances principales

- **React Native**: Framework mobile
- **Expo**: Plateforme de développement
- **React Navigation**: Navigation entre écrans
- **AsyncStorage**: Stockage local des données
- **React Native Paper**: Composants UI

## 🗂️ Structure du projet

```
kim-app/
├── screens/
│   ├── HomeScreen.js              # Menu principal
│   ├── StudentInfoScreen.js       # Formulaire étudiant
│   ├── ProblematicScreen.js       # Description du problème
│   ├── ResolutionDateScreen.js    # Date de résolution
│   └── RecordsScreen.js           # Liste des enregistrements
├── App.js                         # Configuration principale
├── app.json                       # Configuration Expo
└── package.json                   # Dépendances
```

## 🎨 Thème de couleurs

- **Primaire**: #6200ee (Violet)
- **Succès**: #4CAF50 (Vert)
- **Alerte**: #FF6B6B (Rouge)
- **Info**: #4ECDC4 (Turquoise)
- **Arrière-plan**: #f5f5f5 (Gris clair)

## 💾 Stockage des données

Les enregistrements sont sauvegardés au format JSON dans AsyncStorage avec la structure:

```json
{
  "id": "timestamp",
  "type": "complaint|summons|mentoring",
  "studentName": "Nom de l'étudiant",
  "promotion": "Promotion",
  "school": "École",
  "problematic": "Description du problème",
  "resolutionDate": "YYYY-MM-DD",
  "createdAt": "ISO timestamp"
}
```

## 🔧 Développement

### Ajouter une nouvelle fonctionnalité

1. Créer un nouveau fichier dans `screens/`
2. Importer dans `App.js`
3. Ajouter la route de navigation
4. Styliser avec StyleSheet

## 📝 Licence

MIT - Libre d'utilisation

## 👨‍💻 Auteur

Marianne Pastureau
mariannepastureau-afk

---

**Version**: 1.0.0  
**Dernière mise à jour**: Juin 2026
