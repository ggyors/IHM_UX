# Solid'Alim - Application de Distribution Alimentaire Solidaire

## 📝 Description

Solid'Alim est une application web développée avec Vue.js qui facilite la distribution de produits alimentaires et sanitaires aux étudiants en situation de précarité. L'application permet aux bénéficiaires de consulter les produits disponibles et de réserver des créneaux de distribution, tout en offrant aux administrateurs une interface de gestion efficace.

## ✨ Fonctionnalités principales

- 🛒 Catalogue des produits disponibles
- 📅 Système de réservation de créneaux
- 👤 Gestion des comptes utilisateurs
- 🔐 Interface d'administration sécurisée
- 📱 Design responsive adapté à tous les appareils (Ou presque ...)

## 🔧 Prérequis techniques

- Node.js (v20.x ou supérieur)
- npm (v10.x ou supérieur)
- Un navigateur web moderne

## 🚀 Installation

1. Clonez le dépôt :
```bash
git clone [URL_DU_REPO]
cd solid-alim
```

2. Installez les dépendances :
```bash
npm install
```

3. Créez un fichier `.env` à la racine du projet (si nécessaire) :
```env
VITE_APP_TITLE=Solid'Alim
VITE_POSTHOG_KEY=votre_clé_posthog
VITE_POSTHOG_HOST=https://eu.i.posthog.com
```

## 💻 Développement

Lancez le serveur de développement :
```bash
npm run dev
```
L'application sera accessible à l'adresse `http://localhost:5173`

## 📁 Structure du projet

```
solid-alim/
├── src/
│   ├── assets/          # Images, icônes et styles
│   ├── components/      # Composants Vue réutilisables
│   ├── router/          # Configuration des routes
│   ├── stores/          # Stores Pinia (gestion d'état)
│   ├── utils/           # Fonctions utilitaires
│   └── views/           # Pages de l'application
├── public/              # Fichiers statiques
└── package.json         # Dépendances et scripts
```

## 🔍 Principales fonctionnalités

### Système d'authentification
- Inscription avec validation des champs
- Connexion sécurisée
- Gestion des sessions utilisateur

### Catalogue des produits
- Affichage des produits disponibles
- Filtrage par catégorie
- Interface d'administration pour la gestion des produits

### Système de réservation
- Sélection de créneaux de distribution
- Gestion des rendez-vous
- Confirmation automatique