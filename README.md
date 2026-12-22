# DAUST Messenger — Lab 5 (Favourites Across the Application)

Inclut les **Parts A, B et C** (`useReducer` + `clear`), le **Stretch** (étoile dans `headerRight`) et l'**Extension** (Theme Switcher Light / Dark via `ThemeContext`).

## Structure

```text
app/
├── _layout.tsx                 ← Root Stack (ThemeProvider ici pour inclure la modale)
├── new-message.tsx             ← Modale "New message"
└── (tabs)/
    ├── _layout.tsx             ← Tabs (FavouritesProvider ici : périmètre le plus étroit)
    ├── index.tsx               ← Home (compteur favoris + bouton Light / Dark mode)
    ├── favourites.tsx          ← Onglet Favourites (liste + Clear all + état vide)
    └── contacts/
        ├── _layout.tsx         ← Stack interne + unstable_settings.initialRouteName = "index"
        ├── index.tsx           ← Liste des contacts + recherche + étoile via prop
        ├── [id].tsx            ← Fiche dynamique (étoile dans le header ET bouton)
        └── chat.tsx            ← Conversation avec son propre header
components/
├── ContactRow.tsx              ← Reçoit `favourite` en prop (ne connaît pas le context)
└── Bubble.tsx
context/
├── FavouritesContext.tsx       ← Action + favouritesReducer + FavouritesProvider + useFavourites
└── ThemeContext.tsx            ← Extension : ThemeProvider + useTheme (Light / Dark)
data/
└── contacts.ts
```

## Installation et lancement

`react` et `react-dom` sont déjà alignés sur `19.3.0`.

```powershell
npm install
npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar expo-image
npx expo start
```

*(Si ton Expo Go utilise une autre version de SDK que SDK 58, lance `npx expo install --fix` après `npm install`.)*

## Pourquoi les deux Providers sont à des endroits différents

- `FavouritesProvider` est dans `app/(tabs)/_layout.tsx` : le layout **le plus étroit** couvrant `contacts/index.tsx`, `contacts/[id].tsx` et `favourites.tsx`.
- `ThemeProvider` est dans `app/_layout.tsx` : nécessaire aussi pour la modale `new-message.tsx` qui se trouve hors de `(tabs)`.
