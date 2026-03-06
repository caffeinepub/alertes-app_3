# Alertes.App

## Current State
Nouveau projet sans code existant.

## Requested Changes (Diff)

### Add
- Widget de sécurité personnelle embeddable avec géolocalisation en temps réel
- Écran de permission géolocalisation obligatoire avec explication
- Écran de configuration du contact d'urgence (nom + numéro WhatsApp)
- Page d'accueil principale avec bouton d'alerte rouge pulsant
- Modal paramètres pour modifier le contact d'urgence
- Système d'alerte WhatsApp avec message pré-rempli (horodatage, coordonnées GPS, lien carte)
- Page "À propos" avec guide d'utilisation
- Basculement thème jour/nuit
- Interface entièrement en français, responsive (mobile, tablette, desktop)
- Backend stockant : contacts d'urgence par utilisateur, paramètres de thème, messages prédéfinis, contenu À propos, config d'intégration

### Modify
- Rien (nouveau projet)

### Remove
- Rien (nouveau projet)

## Implementation Plan

### Backend (Motoko)
1. Type `UserConfig` : userId (Text), contactName (Text), contactPhone (Text), theme (Text)
2. Type `AlertMessage` : timestamp (Int), latitude (Float), longitude (Float), userId (Text)
3. Fonction `saveUserConfig(userId, contactName, contactPhone, theme)` -> async Bool
4. Fonction `getUserConfig(userId)` -> async ?UserConfig
5. Fonction `getAboutContent()` -> async Text (contenu statique en français)
6. Fonction `logAlert(userId, latitude, longitude)` -> async Bool
7. Stable storage pour les configs utilisateurs

### Frontend (React + TypeScript)
1. **App.tsx** : Router principal gérant les vues (permission, setup, home, about)
2. **GeoPermissionScreen** : Écran de demande de permission géolocalisation avec message explicatif
3. **SetupScreen** : Formulaire de configuration contact d'urgence (nom + numéro WhatsApp)
4. **HomeScreen** : Affichage principal avec :
   - En-tête : boutons "À propos", "Paramètres" (⚙️), bascule jour/nuit
   - Affichage coordonnées GPS en temps réel
   - Grand bouton circulaire rouge pulsant centré
5. **SettingsModal** : Modal compact pour modifier le contact d'urgence
6. **AboutPage** : Page informative sur le fonctionnement
7. **useGeolocation hook** : Suivi position GPS en continu avec `watchPosition`
8. **useTheme hook** : Gestion thème jour/nuit avec localStorage
9. **WhatsApp alert** : Construction URL `wa.me/` avec message encodé (timestamp, coordonnées, lien Google Maps)
10. Persistance localStorage pour config contact + thème
11. Synchronisation avec backend via les API générées
