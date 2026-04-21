# Synapse — Gestion intelligente des déchets urbains

> **S**ystème **YN**novant d'**A**nalyse et de **P**révention pour la **S**alubrité **E**nvironnementale.

Synapse est une application full-stack pour la ville de Douala qui coordonne le
ramassage des déchets urbains. Elle offre deux modules dans une seule base de
code React Native (Expo) :

- **Module mobile (citoyen / agent / chef d'équipe)** — signalement des dépôts
  sauvages avec photo, géolocalisation et commentaire ; astuces et campagnes de
  sensibilisation ; alertes et statuts.
- **Module web (superviseur)** — tableau de bord cartographique, zones de
  concentration, missions en cours et en attente, affectation d'équipes,
  prédictions IA d'accumulation.

## Palette de couleurs

| Rôle | Couleur |
|---|---|
| Primaire — orange vif | `#EF7822` |
| Secondaire — vert nature | `#2E7D32` |
| Accent — jaune | `#F5C518` |

Pas de dégradés. Surfaces blanches avec bordures subtiles.

## Rôles utilisateurs

| Rôle | Module | Capacités |
|---|---|---|
| Citoyen | Mobile | Signaler, consulter les alertes, sensibilisation |
| Ramasseur (agent) | Mobile | Suivre les missions, cocher les étapes |
| Chef d'équipe | Mobile | Coordonner l'équipe sur le terrain |
| Superviseur | Web | Tableau de bord ville, affectations, prédictions |

## Lancement

```bash
npm install
npx expo start --web     # module superviseur
npx expo start --ios     # module citoyen iOS
npx expo start --android # module citoyen Android
```

Sur l'écran de connexion, choisir le rôle — l'interface s'adapte
automatiquement (navigation et écrans différents pour citoyen vs superviseur).

## Structure

```
src/
├── components/          Logo, Screen, Button, MapView, MissionCard, ReportCard, StatCard, ZoneCard
├── data/                zones (quartiers Douala), mockData (missions, équipes), tips
├── navigation/          AppNavigator — routage basé sur le rôle
├── screens/
│   ├── citizen/         Home, NewReport, ReportSuccess, Alerts, Tips, TipDetail, Profile
│   ├── common/          Splash, Login
│   └── supervisor/      Dashboard, Missions, Teams, Predictions
├── services/
│   └── aiPredictionService.ts  Prédictions + optimisation d'itinéraires
├── store/               useUserStore, useReportsStore, useMissionsStore (Zustand)
├── theme/colors.ts      Design system
└── types.ts             Types partagés
```

## Optimisation d'itinéraires

`optimizeRoute(startZoneId, zones, maxStops)` applique un algorithme glouton
de plus court chemin (distance euclidienne) et renvoie jusqu'à 4 points
d'arrêt — conforme à la spécification produit (3–4 arrêts maximum par tournée).

## Prédictions IA

`predictAccumulation(alertsByZone)` produit pour chaque zone :

- `expectedAlerts24h` — volume d'alertes attendu sur 24 h
- `confidence` — 0..1
- `recommendation` — action suggérée (ramassage prioritaire, sous 24 h, etc.)

L'implémentation actuelle est un stub déterministe, conçu pour être remplacé
par un appel Claude API côté serveur :

```ts
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const msg = await client.messages.create({
  model: 'claude-sonnet-4-6',
  max_tokens: 1024,
  messages: [{
    role: 'user',
    content: `Historique alertes par zone: ${JSON.stringify(history)}.
      Signalements 24h: ${JSON.stringify(recent)}.
      Pour chaque zone, prédis expectedAlerts24h, confidence, recommendation.
      Réponds en JSON.`,
  }],
});
```

## Sévérité des zones

La sévérité d'une zone est calculée sur le nombre d'alertes accumulées. Plus
les photos sont répertoriées dans la zone, plus la valeur critique est
importante et plus l'alerte est prioritaire :

- 0–7 alertes → Faible (vert)
- 8–19 alertes → Moyen (jaune)
- 20–49 alertes → Élevé (orange)
- 50+ alertes → Critique (rouge)

## Prochaines étapes (prod)

- Remplacer la carte schématique par `react-native-maps` (mobile) et
  `react-leaflet` ou Mapbox GL (web)
- Ajouter `expo-image-picker` + `expo-location` pour la capture photo réelle
  et la géolocalisation GPS
- Backend : Supabase / Firebase pour la persistance multi-utilisateur et les
  webhooks d'alerte
- Intégrer Claude API pour les prédictions en production
- Notifications push (Expo Notifications) pour les alertes critiques
